import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { image } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('API_KEY');
    
    if (!LOVABLE_API_KEY) {
      throw new Error('API_KEY is not configured');
    }

    console.log('Analyzing crop disease with AI...');

    const response = await fetch('https://ai.gateway.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          {
            role: 'system',
            content: 'You are an expert agricultural pathologist. Analyze crop images and provide detailed disease diagnosis with treatment recommendations. Return responses in JSON format with fields: disease, confidence, description, treatment, and prevention.'
          },
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'Analyze this crop image and identify any diseases. Provide the disease name, confidence level, detailed description, treatment recommendations, and prevention tips.'
              },
              {
                type: 'image_url',
                image_url: {
                  url: image
                }
              }
            ]
          }
        ]
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI gateway error:', response.status, errorText);
      throw new Error(`AI analysis failed: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;
    
    console.log('AI Response:', aiResponse);

    // Try to parse JSON response, fallback to text parsing
    let result;
    try {
      result = JSON.parse(aiResponse);
    } catch {
      // If not JSON, create structured response from text
      result = {
        disease: "Analysis Complete",
        confidence: "High",
        description: aiResponse,
        treatment: "Please consult the detailed analysis above",
        prevention: "Follow recommended agricultural practices"
      };
    }

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in analyze-crop-disease:', error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Unknown error occurred',
        disease: 'Analysis Error',
        description: 'Unable to analyze the image. Please try again with a clearer photo.'
      }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});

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
    const formData = await req.json();
    const API_KEY = Deno.env.get('API_KEY');
    
    if (!LOVABLE_API_KEY) {
      throw new Error('API_KEY is not configured');
    }

    console.log('Getting crop recommendations for:', formData);

    const prompt = `Based on the following agricultural conditions, recommend the top 3-5 most suitable crops:

Region: ${formData.region}
Soil Type: ${formData.soilType}
Climate: ${formData.climate}
Season: ${formData.season}
Average Annual Rainfall: ${formData.rainfall}mm
Average Temperature: ${formData.temperature}°C

Provide recommendations in JSON format with this structure:
{
  "crops": [
    {
      "name": "Crop name",
      "description": "Brief description and suitability",
      "yield": "Expected yield",
      "growingPeriod": "Time to harvest"
    }
  ],
  "tips": "Additional farming tips for these conditions"
}`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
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
            content: 'You are an expert agricultural advisor specializing in crop selection based on regional conditions, soil types, and climate. Provide practical, region-specific recommendations.'
          },
          {
            role: 'user',
            content: prompt
          }
        ]
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI gateway error:', response.status, errorText);
      throw new Error(`AI recommendation failed: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;
    
    console.log('AI Response:', aiResponse);

    // Try to parse JSON response, fallback to structured format
    let result;
    try {
      result = JSON.parse(aiResponse);
    } catch {
      // If not JSON, create a simple structured response
      result = {
        crops: [
          {
            name: "Recommended Crop",
            description: aiResponse.substring(0, 200),
            yield: "See full analysis",
            growingPeriod: "Varies"
          }
        ],
        tips: aiResponse
      };
    }

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in recommend-crops:', error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Unknown error occurred',
        crops: [],
        tips: 'Unable to generate recommendations. Please try again.'
      }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});

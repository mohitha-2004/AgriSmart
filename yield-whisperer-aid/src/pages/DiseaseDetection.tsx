import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import { Upload, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const DiseaseDetection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { toast } = useToast();

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please upload an image smaller than 10MB",
          variant: "destructive",
        });
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    try {
      const { data, error } = await supabase.functions.invoke('analyze-crop-disease', {
        body: { image: selectedImage }
      });

      if (error) throw error;

      setResult(data);
      toast({
        title: "Analysis Complete",
        description: "Your crop has been analyzed successfully",
      });
    } catch (error: any) {
      console.error('Error analyzing image:', error);
      toast({
        title: "Analysis Failed",
        description: error.message || "Failed to analyze the image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Crop Disease Detection
            </h1>
            <p className="text-xl text-muted-foreground">
              Upload an image of your crop to detect diseases and get treatment recommendations
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Upload Section */}
            <Card className="shadow-soft border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Upload Crop Image</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Take a clear photo of the affected plant
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label htmlFor="image-upload" className="cursor-pointer">
                      {selectedImage ? (
                        <img
                          src={selectedImage}
                          alt="Selected crop"
                          className="max-w-full h-64 object-contain mx-auto rounded-lg"
                        />
                      ) : (
                        <div className="space-y-3">
                          <Upload className="w-12 h-12 mx-auto text-muted-foreground" />
                          <div className="text-muted-foreground">
                            <p className="font-medium">Click to upload</p>
                            <p className="text-sm">PNG, JPG up to 10MB</p>
                          </div>
                        </div>
                      )}
                    </label>
                  </div>

                  <Button
                    onClick={analyzeImage}
                    disabled={!selectedImage || isAnalyzing}
                    className="w-full"
                    variant="hero"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      "Analyze Image"
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Results Section */}
            <Card className="shadow-soft border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Analysis Results</CardTitle>
                <CardDescription className="text-muted-foreground">
                  AI-powered disease detection and recommendations
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!result && !isAnalyzing && (
                  <div className="text-center py-12 text-muted-foreground">
                    <AlertCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>Upload an image to see results</p>
                  </div>
                )}

                {isAnalyzing && (
                  <div className="text-center py-12">
                    <Loader2 className="w-12 h-12 animate-spin mx-auto mb-3 text-primary" />
                    <p className="text-muted-foreground">Analyzing your crop...</p>
                  </div>
                )}

                {result && (
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 p-4 bg-primary/10 rounded-lg">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">
                          {result.disease || "Disease Identified"}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Confidence: {result.confidence || "95%"}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-semibold text-foreground">Description:</h4>
                      <p className="text-sm text-muted-foreground">
                        {result.description || "Detailed analysis of the detected disease"}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-semibold text-foreground">Treatment:</h4>
                      <p className="text-sm text-muted-foreground">
                        {result.treatment || "Recommended treatment steps"}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-semibold text-foreground">Prevention:</h4>
                      <p className="text-sm text-muted-foreground">
                        {result.prevention || "Tips to prevent future occurrences"}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiseaseDetection;

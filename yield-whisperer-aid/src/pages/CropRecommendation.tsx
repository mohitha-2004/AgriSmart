import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navbar from "@/components/Navbar";
import { Loader2, Sprout } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const CropRecommendation = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<any>(null);
  const [formData, setFormData] = useState({
    region: "",
    soilType: "",
    climate: "",
    season: "",
    rainfall: "",
    temperature: ""
  });
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('recommend-crops', {
        body: formData
      });

      if (error) throw error;

      setRecommendations(data);
      toast({
        title: "Recommendations Ready",
        description: "We've analyzed your conditions and found the best crops for you",
      });
    } catch (error: any) {
      console.error('Error getting recommendations:', error);
      toast({
        title: "Failed to Get Recommendations",
        description: error.message || "Please try again later",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Crop Recommendation System
            </h1>
            <p className="text-xl text-muted-foreground">
              Get personalized crop suggestions based on your region and soil conditions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Input Form */}
            <Card className="shadow-soft border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Your Farm Details</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Tell us about your location and soil conditions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="region">Region/Location</Label>
                    <Input
                      id="region"
                      placeholder="e.g., Punjab, Maharashtra"
                      value={formData.region}
                      onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="soilType">Soil Type</Label>
                    <Select
                      value={formData.soilType}
                      onValueChange={(value) => setFormData({ ...formData, soilType: value })}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select soil type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="clay">Clay</SelectItem>
                        <SelectItem value="sandy">Sandy</SelectItem>
                        <SelectItem value="loamy">Loamy</SelectItem>
                        <SelectItem value="silt">Silt</SelectItem>
                        <SelectItem value="peat">Peat</SelectItem>
                        <SelectItem value="chalk">Chalk</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="climate">Climate</Label>
                    <Select
                      value={formData.climate}
                      onValueChange={(value) => setFormData({ ...formData, climate: value })}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select climate" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tropical">Tropical</SelectItem>
                        <SelectItem value="subtropical">Subtropical</SelectItem>
                        <SelectItem value="temperate">Temperate</SelectItem>
                        <SelectItem value="arid">Arid/Semi-arid</SelectItem>
                        <SelectItem value="mediterranean">Mediterranean</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="season">Current Season</Label>
                    <Select
                      value={formData.season}
                      onValueChange={(value) => setFormData({ ...formData, season: value })}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select season" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="spring">Spring</SelectItem>
                        <SelectItem value="summer">Summer</SelectItem>
                        <SelectItem value="monsoon">Monsoon</SelectItem>
                        <SelectItem value="autumn">Autumn</SelectItem>
                        <SelectItem value="winter">Winter</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="rainfall">Average Annual Rainfall (mm)</Label>
                    <Input
                      id="rainfall"
                      type="number"
                      placeholder="e.g., 1200"
                      value={formData.rainfall}
                      onChange={(e) => setFormData({ ...formData, rainfall: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="temperature">Average Temperature (°C)</Label>
                    <Input
                      id="temperature"
                      type="number"
                      placeholder="e.g., 28"
                      value={formData.temperature}
                      onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full"
                    variant="hero"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      "Get Recommendations"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card className="shadow-soft border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Recommended Crops</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Best suited crops for your conditions
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!recommendations && !isLoading && (
                  <div className="text-center py-12 text-muted-foreground">
                    <Sprout className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>Fill in your details to get recommendations</p>
                  </div>
                )}

                {isLoading && (
                  <div className="text-center py-12">
                    <Loader2 className="w-12 h-12 animate-spin mx-auto mb-3 text-primary" />
                    <p className="text-muted-foreground">Analyzing conditions...</p>
                  </div>
                )}

                {recommendations && (
                  <div className="space-y-4">
                    {recommendations.crops?.map((crop: any, index: number) => (
                      <div
                        key={index}
                        className="p-4 bg-primary/5 rounded-lg border border-border hover:border-primary transition-colors"
                      >
                        <h3 className="font-semibold text-lg text-foreground mb-2">
                          {crop.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {crop.description}
                        </p>
                        <div className="flex items-center gap-2 text-sm">
                          <span className="px-2 py-1 bg-primary/20 text-primary rounded">
                            Yield: {crop.yield}
                          </span>
                          <span className="px-2 py-1 bg-secondary/20 text-secondary rounded">
                            Growing Period: {crop.growingPeriod}
                          </span>
                        </div>
                      </div>
                    ))}

                    {recommendations.tips && (
                      <div className="p-4 bg-accent/10 rounded-lg border border-border mt-6">
                        <h4 className="font-semibold text-foreground mb-2">Additional Tips</h4>
                        <p className="text-sm text-muted-foreground">{recommendations.tips}</p>
                      </div>
                    )}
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

export default CropRecommendation;

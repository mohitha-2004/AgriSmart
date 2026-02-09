import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import { Camera, MessageSquare, Sprout, TrendingUp, Shield, Zap } from "lucide-react";
import heroImage from "@/assets/hero-farm.jpg";

const Index = () => {
  const features = [
    {
      icon: Camera,
      title: "Disease Detection",
      description: "Upload crop images to identify diseases instantly using AI-powered analysis",
      link: "/disease-detection",
      color: "text-primary"
    },
    {
      icon: Sprout,
      title: "Crop Recommendations",
      description: "Get personalized crop suggestions based on your soil type, region, and climate",
      link: "/crop-recommendation",
      color: "text-secondary"
    },
    {
      icon: MessageSquare,
      title: "AI Farm Assistant",
      description: "Chat with our AI to get instant answers to all your farming questions",
      link: "/chat",
      color: "text-accent"
    }
  ];

  const benefits = [
    { icon: TrendingUp, text: "Increase crop yields by up to 30%" },
    { icon: Shield, text: "Early disease detection saves harvests" },
    { icon: Zap, text: "Instant AI-powered recommendations" }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 gradient-hero overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src={heroImage} 
            alt="Agricultural fields" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
              Smart Farming with AI Technology
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Empower your farm with cutting-edge AI tools for disease detection, 
              crop recommendations, and expert farming guidance
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" asChild>
                <Link to="/disease-detection">Start Detection</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/chat">Talk to AI Assistant</Link>
              </Button>
            </div>
          </div>
          
          {/* Benefits */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3 bg-card/50 backdrop-blur-sm rounded-lg p-4 shadow-soft">
                <benefit.icon className="w-8 h-8 text-primary flex-shrink-0" />
                <span className="text-sm font-medium text-foreground">{benefit.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Our Smart Farming Tools</h2>
            <p className="text-xl text-muted-foreground">
              Everything you need to make data-driven farming decisions
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="hover:shadow-glow transition-all duration-300 hover:-translate-y-2 border-border bg-card"
              >
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4`}>
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-card-foreground">{feature.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="secondary" className="w-full" asChild>
                    <Link to={feature.link}>Try Now</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 gradient-primary">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6 text-primary-foreground">
            Ready to Transform Your Farm?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Join thousands of farmers using AI to increase yields and protect their crops
          </p>
          <Button variant="secondary" size="lg" asChild>
            <Link to="/disease-detection">Get Started Free</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;

import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Sprout, BarChart3, Droplets, Shield, TrendingUp, Users } from "lucide-react";

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const features = [
    {
      icon: <Sprout className="h-8 w-8 text-green-600" />,
      title: "Farm Management",
      description: "Track your crops, soil conditions, and weather patterns in one place."
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-green-600" />,
      title: "Activity Tracking",
      description: "Monitor sowing, watering, fertilizer application, and pesticide usage."
    },
    {
      icon: <Droplets className="h-8 w-8 text-green-600" />,
      title: "Resource Management",
      description: "Optimize water, fertilizer, and pesticide usage for better yields."
    },
    {
      icon: <Shield className="h-8 w-8 text-green-600" />,
      title: "Crop Health Monitoring",
      description: "Real-time monitoring of crop health with manual and IoT integration."
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-green-600" />,
      title: "Smart Analytics",
      description: "Get actionable insights and recommendations to improve farming."
    },
    {
      icon: <Users className="h-8 w-8 text-green-600" />,
      title: "Easy Collaboration",
      description: "Share data with team members and agricultural consultants."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 to-blue-50 py-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6 text-foreground">
                Smart Agriculture Management
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Track, monitor, and optimize your farming operations with AgroTracker. 
                From crop planning to harvest analysis, manage every aspect of your farm digitally.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={onGetStarted}
                  className="bg-green-600 hover:bg-green-700 text-lg px-8 py-3"
                >
                  Start Tracking Now
                </Button>
                <Button variant="outline" className="text-lg px-8 py-3">
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1630600967074-3095a8865ca3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMGZhcm1pbmclMjBjcm9wcyUyMGdyZWVuJTIwZmllbGR8ZW58MXx8fHwxNzU5NDgxNTMxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Agricultural field with crops"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-6 -right-6 bg-white rounded-xl shadow-lg p-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm">Live Monitoring</span>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  <span className="text-sm">+23% Yield</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4 text-foreground">
              Everything You Need for Smart Farming
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools to track, analyze, and optimize your agricultural operations
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="mb-4">{feature.icon}</div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
               </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl mb-6 text-white">
            Ready to Transform Your Farm?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join thousands of farmers who are already using AgroTracker to increase yields and reduce costs.
          </p>
          <Button 
            onClick={onGetStarted}
            className="bg-white text-green-600 hover:bg-green-50 text-lg px-8 py-3"
          >
            Get Started Free
          </Button>
        </div>
      </section>
    </div>
  );
}
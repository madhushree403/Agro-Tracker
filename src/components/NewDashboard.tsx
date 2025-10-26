import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import agroLogo from "figma:asset/0173d026294c8c99bf47c001ba1aab44708a122a.png";
import { Sprout, BarChart3, Users, Shield, TrendingUp, ArrowRight } from "lucide-react";

interface NewDashboardProps {
  onLogin: () => void;
}

export function NewDashboard({ onLogin }: NewDashboardProps) {
  const features = [
    {
      icon: <Users className="h-8 w-8 text-green-600" />,
      title: "Farmer Management",
      description: "Track farmer details and personal information"
    },
    {
      icon: <Sprout className="h-8 w-8 text-green-600" />,
      title: "Farm Management",
      description: "Manage farm details, crops, and soil information"
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-green-600" />,
      title: "Activity Tracking",
      description: "Monitor farming activities and operations"
    },
    {
      icon: <Shield className="h-8 w-8 text-green-600" />,
      title: "Resource Management",
      description: "Track fertilizers, pesticides, and resource usage"
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-green-600" />,
      title: "Smart Reports",
      description: "Generate comprehensive farming reports"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <img 
              src={agroLogo} 
              alt="Agro Tracker Logo" 
              className="h-32 w-32 rounded-full shadow-lg"
            />
          </div>
          <h1 className="text-4xl md:text-5xl mb-6 text-green-800">
            Welcome to Agro-Tracker
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Your comprehensive agricultural management system. Track your farming operations, 
            manage resources, monitor activities, and generate detailed reports to optimize 
            your agricultural productivity.
          </p>
          <Button 
            onClick={onLogin}
            className="bg-green-600 hover:bg-green-700 text-lg px-8 py-4 rounded-lg shadow-lg"
          >
            Start Tracking Your Farm
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        {/* Project Information */}
        <Card className="mb-12 shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-green-800">
              About Agro-Tracker Project
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Agro-Tracker is a comprehensive digital solution designed to help farmers manage 
              their agricultural operations efficiently. Our system provides tools for tracking 
              farmer information, farm details, daily activities, resource management, and 
              generates detailed reports for better decision-making.
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-600">
              <div>
                <h4 className="font-medium text-green-700 mb-2">Data Management</h4>
                <p>Centralized storage of all farm-related information</p>
              </div>
              <div>
                <h4 className="font-medium text-green-700 mb-2">Activity Monitoring</h4>
                <p>Track daily farming operations and activities</p>
              </div>
              <div>
                <h4 className="font-medium text-green-700 mb-2">Resource Optimization</h4>
                <p>Manage fertilizers, pesticides, and other resources</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300 bg-white">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <Card className="bg-green-600 text-white shadow-lg">
          <CardContent className="text-center py-12">
            <h2 className="text-3xl mb-4">Ready to Optimize Your Farm?</h2>
            <p className="text-xl mb-6 text-green-100">
              Join thousands of farmers who are using Agro-Tracker to improve their agricultural productivity.
            </p>
            <Button 
              onClick={onLogin}
              className="bg-white text-green-600 hover:bg-green-50 text-lg px-8 py-3"
            >
              Get Started Now
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
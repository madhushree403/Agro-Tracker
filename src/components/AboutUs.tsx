import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  Target, 
  Eye, 
  Users, 
  Award,
  Sprout,
  BarChart3,
  Shield,
  Globe
} from "lucide-react";
import agroLogo from "figma:asset/0173d026294c8c99bf47c001ba1aab44708a122a.png";

export function AboutUs() {
  const features = [
    {
      icon: <Sprout className="h-8 w-8 text-green-600" />,
      title: "Farm Management",
      description: "Comprehensive tools to manage all aspects of your farming operations"
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-blue-600" />,
      title: "Analytics & Reports",
      description: "Detailed insights and reports to optimize your agricultural productivity"
    },
    {
      icon: <Shield className="h-8 w-8 text-purple-600" />,
      title: "Resource Tracking",
      description: "Monitor and manage fertilizers, pesticides, and other farming resources"
    },
    {
      icon: <Globe className="h-8 w-8 text-orange-600" />,
      title: "Pest Management Guide",
      description: "Expert recommendations for pesticides and herbicides based on crop types"
    }
  ];

  const teamMembers = [
    {
      name: "Mrs. Diksha Chopade",
      role: "Team Member"
    },
    {
      name: "Mrs. Madhushree Koshti",
      role: "Team Member"
    },
    {
      name: "Mrs. Bhakti Kadam",
      role: "Team Member"
    },
    {
      name: "Mrs. Anjali Mulik",
      role: "Team Member"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <img 
              src={agroLogo} 
              alt="Agro Tracker Logo" 
              className="h-24 w-24 rounded-full shadow-lg"
            />
          </div>
          <h1 className="text-4xl md:text-5xl mb-6 text-green-800">
            About AgroTracker
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Empowering farmers with intelligent agricultural management solutions 
            for sustainable and productive farming practices.
          </p>
        </div>

        {/* Mission and Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-green-800">
                <Target className="h-6 w-6" />
                <span>Our Mission</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                To revolutionize agriculture by providing farmers with comprehensive 
                digital tools that enhance productivity, optimize resource utilization, 
                and promote sustainable farming practices. We aim to bridge the gap 
                between traditional farming and modern technology.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-blue-800">
                <Eye className="h-6 w-6" />
                <span>Our Vision</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                To create a world where every farmer has access to smart agricultural 
                solutions that enable data-driven decisions, improve crop yields, 
                and ensure sustainable food production for future generations.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Key Features */}
        <div className="mb-12">
          <h2 className="text-3xl text-center mb-8 text-green-800">Key Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-4">{feature.icon}</div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-center text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* What We Offer */}
        <Card className="shadow-lg mb-12">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-green-800">
              What We Offer
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-medium mb-4 text-green-700">For Farmers</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start space-x-2">
                    <Badge className="bg-green-100 text-green-700 mt-1">✓</Badge>
                    <span>Complete farm management system</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Badge className="bg-green-100 text-green-700 mt-1">✓</Badge>
                    <span>Activity and resource tracking</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Badge className="bg-green-100 text-green-700 mt-1">✓</Badge>
                    <span>Detailed reports and analytics</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Badge className="bg-green-100 text-green-700 mt-1">✓</Badge>
                    <span>Personalized farming suggestions</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-medium mb-4 text-blue-700">Technology Benefits</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start space-x-2">
                    <Badge className="bg-blue-100 text-blue-700 mt-1">✓</Badge>
                    <span>User-friendly interface design</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Badge className="bg-blue-100 text-blue-700 mt-1">✓</Badge>
                    <span>Expert pest control guidance</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Badge className="bg-blue-100 text-blue-700 mt-1">✓</Badge>
                    <span>Data security and privacy</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Badge className="bg-blue-100 text-blue-700 mt-1">✓</Badge>
                    <span>Mobile-responsive design</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Our Team */}
        <div className="mb-12">
          <h2 className="text-3xl text-center mb-8 text-green-800">Our Team</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <Card key={index} className="shadow-lg text-center">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                      <Users className="h-8 w-8 text-green-600" />
                    </div>
                  </div>
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  <Badge className="bg-blue-100 text-blue-700 mx-auto">{member.role}</Badge>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>


      </div>
    </div>
  );
}
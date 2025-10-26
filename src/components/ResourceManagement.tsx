import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { 
  Droplets, 
  Zap, 
  Shield, 
  TrendingUp, 
  TrendingDown, 
  Calendar,
  AlertCircle,
  CheckCircle
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

interface ResourceManagementProps {
  onNext: () => void;
}

export function ResourceManagement({ onNext }: ResourceManagementProps) {
  const [selectedPeriod, setSelectedPeriod] = useState("week");

  const waterUsageData = [
    { day: "Mon", usage: 1200, target: 1000 },
    { day: "Tue", usage: 950, target: 1000 },
    { day: "Wed", usage: 1100, target: 1000 },
    { day: "Thu", usage: 800, target: 1000 },
    { day: "Fri", usage: 1300, target: 1000 },
    { day: "Sat", usage: 1050, target: 1000 },
    { day: "Sun", usage: 900, target: 1000 }
  ];

  const fertilizerData = [
    { month: "Jan", nitrogen: 120, phosphorus: 80, potassium: 100 },
    { month: "Feb", nitrogen: 150, phosphorus: 90, potassium: 110 },
    { month: "Mar", nitrogen: 180, phosphorus: 120, potassium: 140 },
    { month: "Apr", nitrogen: 200, phosphorus: 130, potassium: 160 },
    { month: "May", nitrogen: 170, phosphorus: 110, potassium: 130 },
    { month: "Jun", nitrogen: 140, phosphorus: 95, potassium: 115 }
  ];

  const resources = [
    {
      id: 1,
      name: "Water",
      icon: <Droplets className="h-6 w-6 text-blue-600" />,
      currentUsage: 7350,
      weeklyTarget: 7000,
      unit: "L",
      status: "over",
      efficiency: 92,
      cost: 245,
      trend: "up"
    },
    {
      id: 2,
      name: "Fertilizer (NPK)",
      icon: <Zap className="h-6 w-6 text-yellow-600" />,
      currentUsage: 125,
      weeklyTarget: 150,
      unit: "kg",
      status: "good",
      efficiency: 88,
      cost: 420,
      trend: "down"
    },
    {
      id: 3,
      name: "Pesticides",
      icon: <Shield className="h-6 w-6 text-red-600" />,
      currentUsage: 15,
      weeklyTarget: 20,
      unit: "L",
      status: "good",
      efficiency: 95,
      cost: 180,
      trend: "down"
    }
  ];

  const recommendations = [
    {
      id: 1,
      type: "water",
      priority: "high",
      title: "Optimize Irrigation Schedule",
      description: "Adjust watering times to early morning (5-7 AM) to reduce evaporation by 15%",
      savings: "Save ~300L daily"
    },
    {
      id: 2,
      type: "fertilizer",
      priority: "medium",
      title: "Soil Test Recommended",
      description: "Recent usage patterns suggest soil nutrient testing for Field C",
      savings: "Optimize nutrient application"
    },
    {
      id: 3,
      type: "pesticide",
      priority: "low",
      title: "Consider Organic Alternatives",
      description: "Beneficial insects detected - consider reducing chemical pesticide use",
      savings: "Reduce costs by 20%"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "good":
        return "text-green-600 bg-green-100";
      case "over":
        return "text-red-600 bg-red-100";
      case "under":
        return "text-yellow-600 bg-yellow-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600 bg-red-100";
      case "medium":
        return "text-yellow-600 bg-yellow-100";
      case "low":
        return "text-green-600 bg-green-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Resource Management</h1>
          <p className="text-muted-foreground">
            Monitor and optimize water, fertilizer, and pesticide usage for maximum efficiency
          </p>
        </div>

        {/* Resource Overview Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {resources.map((resource) => (
            <Card key={resource.id}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{resource.name}</CardTitle>
                {resource.icon}
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-2xl font-bold">
                        {resource.currentUsage.toLocaleString()}
                      </span>
                      <Badge className={getStatusColor(resource.status)}>
                        {resource.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {resource.unit} used this week (Target: {resource.weeklyTarget.toLocaleString()} {resource.unit})
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-muted-foreground">Usage vs Target</span>
                      <span className="text-sm">
                        {Math.round((resource.currentUsage / resource.weeklyTarget) * 100)}%
                      </span>
                    </div>
                    <Progress 
                      value={(resource.currentUsage / resource.weeklyTarget) * 100} 
                      className="h-2"
                    />
                  </div>

                  <div className="flex justify-between text-sm">
                    <div>
                      <p className="text-muted-foreground">Efficiency</p>
                      <p className="font-medium">{resource.efficiency}%</p>
                    </div>
                    <div className="text-right">
                      <p className="text-muted-foreground">Cost</p>
                      <div className="flex items-center">
                        <p className="font-medium">${resource.cost}</p>
                        {resource.trend === "up" ? (
                          <TrendingUp className="h-3 w-3 text-red-500 ml-1" />
                        ) : (
                          <TrendingDown className="h-3 w-3 text-green-500 ml-1" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Water Usage Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Daily Water Usage</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={waterUsageData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="usage" fill="#3b82f6" name="Actual Usage (L)" />
                  <Bar dataKey="target" fill="#e5e7eb" name="Target (L)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Fertilizer Trends */}
          <Card>
            <CardHeader>
              <CardTitle>Fertilizer Usage Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={fertilizerData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="nitrogen" stroke="#22c55e" name="Nitrogen (kg)" />
                  <Line type="monotone" dataKey="phosphorus" stroke="#f59e0b" name="Phosphorus (kg)" />
                  <Line type="monotone" dataKey="potassium" stroke="#8b5cf6" name="Potassium (kg)" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recommendations */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5" />
              <span>AI Recommendations</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recommendations.map((rec) => (
                <div key={rec.id} className="border rounded-lg p-4 bg-white">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <Badge className={getPriorityColor(rec.priority)}>
                        {rec.priority} priority
                      </Badge>
                      <h3 className="font-medium">{rec.title}</h3>
                    </div>
                    <Button size="sm" variant="outline">
                      Implement
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {rec.description}
                  </p>
                  <p className="text-sm text-green-600 font-medium">
                    💡 {rec.savings}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Resource Inventory */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Current Inventory</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">Water Tank</p>
                    <p className="text-sm text-muted-foreground">Main storage</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">15,000L</p>
                    <p className="text-sm text-green-600">85% full</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">NPK Fertilizer</p>
                    <p className="text-sm text-muted-foreground">10-10-10 blend</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">450kg</p>
                    <p className="text-sm text-yellow-600">Low stock</p>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">Organic Pesticide</p>
                    <p className="text-sm text-muted-foreground">Bio-control solution</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">85L</p>
                    <p className="text-sm text-green-600">Well stocked</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Upcoming Needs</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-sm">Fertilizer Restock</p>
                    <p className="text-xs text-muted-foreground">Order 500kg NPK by next week</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                  <AlertCircle className="h-5 w-5 text-yellow-600" />
                  <div>
                    <p className="font-medium text-sm">Water Tank Maintenance</p>
                    <p className="text-xs text-muted-foreground">Scheduled cleaning in 2 weeks</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="font-medium text-sm">Irrigation System Check</p>
                    <p className="text-xs text-muted-foreground">Monthly inspection due</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-center">
          <Button onClick={onNext} className="bg-green-600 hover:bg-green-700">
            Continue to Reports & Analytics
          </Button>
        </div>
      </div>
    </div>
  );
}
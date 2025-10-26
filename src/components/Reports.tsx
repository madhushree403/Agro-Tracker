import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { 
  TrendingUp, 
  Download, 
  Calendar, 
  BarChart3, 
  PieChart,
  FileText,
  Target,
  DollarSign,
  Leaf,
  Droplets
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart
} from "recharts";

interface ReportsProps {
  onComplete: () => void;
}

export function Reports({ onComplete }: ReportsProps) {
  const [selectedPeriod, setSelectedPeriod] = useState("monthly");
  const [selectedReport, setSelectedReport] = useState("overview");

  const yieldData = [
    { month: "Jan", wheat: 2400, corn: 2800, soybeans: 2200 },
    { month: "Feb", wheat: 2100, corn: 2600, soybeans: 2100 },
    { month: "Mar", wheat: 2800, corn: 3200, soybeans: 2600 },
    { month: "Apr", wheat: 3200, corn: 3800, soybeans: 3000 },
    { month: "May", wheat: 3600, corn: 4200, soybeans: 3400 },
    { month: "Jun", wheat: 4100, corn: 4800, soybeans: 3900 }
  ];

  const costData = [
    { category: "Water", cost: 2450, percentage: 35 },
    { category: "Fertilizer", cost: 3200, percentage: 45 },
    { category: "Pesticides", cost: 800, percentage: 12 },
    { category: "Seeds", cost: 560, percentage: 8 }
  ];

  const performanceMetrics = [
    {
      title: "Total Yield",
      value: "24,500 kg",
      change: "+12%",
      trend: "up",
      icon: <Leaf className="h-6 w-6 text-green-600" />
    },
    {
      title: "Revenue",
      value: "$47,250",
      change: "+8%",
      trend: "up",
      icon: <DollarSign className="h-6 w-6 text-blue-600" />
    },
    {
      title: "Water Efficiency",
      value: "92%",
      change: "+5%",
      trend: "up",
      icon: <Droplets className="h-6 w-6 text-blue-400" />
    },
    {
      title: "Target Achievement",
      value: "96%",
      change: "+3%",
      trend: "up",
      icon: <Target className="h-6 w-6 text-purple-600" />
    }
  ];

  const suggestions = [
    {
      id: 1,
      type: "yield",
      priority: "high",
      title: "Increase Corn Production",
      description: "Field B shows 15% higher yield potential. Consider expanding corn cultivation.",
      impact: "Potential +2,400kg yield increase",
      roi: "ROI: 180%"
    },
    {
      id: 2,
      type: "cost",
      priority: "medium",
      title: "Optimize Fertilizer Usage",
      description: "Switch to precision application to reduce fertilizer costs by 20%.",
      impact: "Save $640 monthly",
      roi: "ROI: 145%"
    },
    {
      id: 3,
      type: "efficiency",
      priority: "medium",
      title: "Implement Smart Irrigation",
      description: "Automated irrigation system can improve water efficiency by 18%.",
      impact: "Save 2,800L daily",
      roi: "ROI: 125%"
    },
    {
      id: 4,
      type: "planning",
      priority: "low",
      title: "Crop Rotation Benefits",
      description: "Introducing legumes in rotation can improve soil nitrogen naturally.",
      impact: "Reduce fertilizer needs",
      roi: "ROI: 110%"
    }
  ];

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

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
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl mb-2">Reports & Analytics</h1>
              <p className="text-muted-foreground">
                Comprehensive insights and recommendations for your farm performance
              </p>
            </div>
            <div className="flex space-x-3">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {performanceMetrics.map((metric, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
                {metric.icon}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
                <div className="flex items-center text-sm text-green-600">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {metric.change} from last period
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Yield Trends */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5" />
                <span>Yield Trends by Crop</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={yieldData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="wheat" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="corn" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="soybeans" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Cost Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <PieChart className="h-5 w-5" />
                <span>Cost Breakdown</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsPieChart>
                  <Pie
                    data={costData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="cost"
                    label={({category, percentage}) => `${category} ${percentage}%`}
                  >
                    {costData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `$${value}`} />
                </RechartsPieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* AI Suggestions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>AI-Powered Recommendations</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {suggestions.map((suggestion) => (
                <div key={suggestion.id} className="border rounded-lg p-4 bg-white">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <Badge className={getPriorityColor(suggestion.priority)}>
                        {suggestion.priority} impact
                      </Badge>
                      <h3 className="font-medium">{suggestion.title}</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-green-600 font-medium">{suggestion.roi}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    {suggestion.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <p className="text-sm text-blue-600 font-medium">
                      💡 {suggestion.impact}
                    </p>
                    <Button size="sm" variant="outline">
                      Learn More
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Summary Report */}
        <Card>
          <CardHeader>
            <CardTitle>Farm Performance Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-medium mb-4">Key Achievements</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Exceeded yield target by 12% this season</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Improved water efficiency by 8%</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Reduced pesticide usage by 15%</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Maintained 96% crop health score</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-medium mb-4">Areas for Improvement</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Optimize fertilizer application timing</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Implement precision irrigation in Field C</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Consider crop rotation in underperforming areas</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t text-center">
              <p className="text-muted-foreground mb-4">
                You've completed the AgroTracker setup! Your farm data is now being tracked and analyzed.
              </p>
              <Button onClick={onComplete} className="bg-green-600 hover:bg-green-700">
                <Calendar className="h-4 w-4 mr-2" />
                Go to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
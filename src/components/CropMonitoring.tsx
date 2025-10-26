import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { 
  Eye, 
  AlertTriangle, 
  CheckCircle, 
  Thermometer, 
  Droplets, 
  Sun, 
  Activity,
  Camera,
  Wifi,
  WifiOff
} from "lucide-react";

interface CropMonitoringProps {
  onNext: () => void;
}

export function CropMonitoring({ onNext }: CropMonitoringProps) {
  const [selectedField, setSelectedField] = useState("field-a");
  const [iotConnected] = useState(true);

  const fields = [
    {
      id: "field-a",
      name: "Field A",
      crop: "Wheat",
      area: "50 acres",
      health: "good",
      healthScore: 85,
      lastInspection: "2 hours ago",
      temperature: "24°C",
      soilMoisture: "68%",
      sunlight: "Good",
      growthStage: "Flowering"
    },
    {
      id: "field-b",
      name: "Field B", 
      crop: "Corn",
      area: "75 acres",
      health: "excellent",
      healthScore: 92,
      lastInspection: "1 hour ago",
      temperature: "26°C",
      soilMoisture: "72%",
      sunlight: "Excellent",
      growthStage: "Vegetative"
    },
    {
      id: "field-c",
      name: "Field C",
      crop: "Soybeans", 
      area: "60 acres",
      health: "warning",
      healthScore: 65,
      lastInspection: "4 hours ago",
      temperature: "28°C",
      soilMoisture: "45%",
      sunlight: "Fair",
      growthStage: "Pod Formation"
    }
  ];

  const alerts = [
    {
      id: 1,
      type: "warning",
      field: "Field C",
      message: "Low soil moisture detected",
      severity: "medium",
      time: "30 minutes ago"
    },
    {
      id: 2,
      type: "info",
      field: "Field B",
      message: "Optimal growth conditions",
      severity: "low",
      time: "1 hour ago"
    },
    {
      id: 3,
      type: "alert",
      field: "Field A",
      message: "Pest activity detected in sector 3",
      severity: "high",
      time: "2 hours ago"
    }
  ];

  const currentField = fields.find(f => f.id === selectedField) || fields[0];

  const getHealthColor = (health: string) => {
    switch (health) {
      case "excellent":
        return "text-green-600 bg-green-100";
      case "good":
        return "text-blue-600 bg-blue-100";
      case "warning":
        return "text-yellow-600 bg-yellow-100";
      case "critical":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "alert":
        return <AlertTriangle className="h-4 w-4" />;
      case "warning":
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <CheckCircle className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Crop Health Monitoring</h1>
          <p className="text-muted-foreground">
            Real-time monitoring of crop health with manual inspections and IoT sensor data
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Field Selection */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Fields</span>
                  <div className="flex items-center space-x-1">
                    {iotConnected ? (
                      <Wifi className="h-4 w-4 text-green-600" />
                    ) : (
                      <WifiOff className="h-4 w-4 text-red-600" />
                    )}
                    <span className="text-xs text-muted-foreground">
                      {iotConnected ? "IoT Connected" : "Offline"}
                    </span>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {fields.map((field) => (
                  <button
                    key={field.id}
                    onClick={() => setSelectedField(field.id)}
                    className={`w-full text-left p-3 rounded-lg border transition-colors ${
                      selectedField === field.id 
                        ? "bg-green-50 border-green-200" 
                        : "bg-white hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium">{field.name}</h3>
                      <Badge className={getHealthColor(field.health)}>
                        {field.health}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{field.crop}</p>
                    <p className="text-xs text-muted-foreground">{field.area}</p>
                  </button>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start">
                  <Camera className="h-4 w-4 mr-2" />
                  Take Photo
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Eye className="h-4 w-4 mr-2" />
                  Manual Inspection
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Activity className="h-4 w-4 mr-2" />
                  View Sensors
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Monitoring Area */}
          <div className="lg:col-span-3">
            {/* Field Overview */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{currentField.name} - {currentField.crop}</span>
                  <Badge className={getHealthColor(currentField.health)}>
                    Health Score: {currentField.healthScore}%
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-6 mb-6">
                  <div className="text-center">
                    <div className="bg-orange-100 rounded-full p-3 w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                      <Thermometer className="h-6 w-6 text-orange-600" />
                    </div>
                    <p className="text-sm text-muted-foreground">Temperature</p>
                    <p className="font-semibold">{currentField.temperature}</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-blue-100 rounded-full p-3 w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                      <Droplets className="h-6 w-6 text-blue-600" />
                    </div>
                    <p className="text-sm text-muted-foreground">Soil Moisture</p>
                    <p className="font-semibold">{currentField.soilMoisture}</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-yellow-100 rounded-full p-3 w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                      <Sun className="h-6 w-6 text-yellow-600" />
                    </div>
                    <p className="text-sm text-muted-foreground">Sunlight</p>
                    <p className="font-semibold">{currentField.sunlight}</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-green-100 rounded-full p-3 w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                      <Activity className="h-6 w-6 text-green-600" />
                    </div>
                    <p className="text-sm text-muted-foreground">Growth Stage</p>
                    <p className="font-semibold">{currentField.growthStage}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">Overall Health</span>
                    <span className="text-sm">{currentField.healthScore}%</span>
                  </div>
                  <Progress value={currentField.healthScore} className="h-2" />
                </div>

                <p className="text-sm text-muted-foreground">
                  Last inspection: {currentField.lastInspection}
                </p>
              </CardContent>
            </Card>

            {/* Alerts and Issues */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Alerts & Issues</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alerts.map((alert) => (
                    <Alert 
                      key={alert.id} 
                      className={
                        alert.severity === "high" 
                          ? "border-red-200 bg-red-50" 
                          : alert.severity === "medium"
                          ? "border-yellow-200 bg-yellow-50"
                          : "border-blue-200 bg-blue-50"
                      }
                    >
                      {getAlertIcon(alert.type)}
                      <AlertTitle className="flex items-center justify-between">
                        <span>{alert.field}</span>
                        <span className="text-xs text-muted-foreground">{alert.time}</span>
                      </AlertTitle>
                      <AlertDescription>
                        {alert.message}
                      </AlertDescription>
                    </Alert>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Historical Data */}
            <Card>
              <CardHeader>
                <CardTitle>Growth Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Germination</span>
                    <Badge variant="outline" className="text-green-600">Complete</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Vegetative Growth</span>
                    <Badge variant="outline" className="text-green-600">Complete</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Flowering</span>
                    <Badge variant="outline" className="text-blue-600">In Progress</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Fruit Development</span>
                    <Badge variant="outline" className="text-gray-600">Pending</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Maturity</span>
                    <Badge variant="outline" className="text-gray-600">Pending</Badge>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t">
                  <Button onClick={onNext} className="bg-green-600 hover:bg-green-700">
                    Continue to Resource Management
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
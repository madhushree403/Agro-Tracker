import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Sprout, Droplets, Zap, Shield, Plus, Calendar, Clock } from "lucide-react";

interface ActivityTrackingProps {
  onNext: () => void;
}

export function ActivityTracking({ onNext }: ActivityTrackingProps) {
  const [activities] = useState([
    {
      id: 1,
      type: "sowing",
      crop: "Wheat",
      field: "Field A",
      date: "2024-09-15",
      time: "08:30",
      quantity: "50 kg",
      notes: "Planted winter wheat variety"
    },
    {
      id: 2,
      type: "watering",
      field: "Field B",
      date: "2024-09-18",
      time: "06:00",
      quantity: "2000 L",
      notes: "Morning irrigation cycle"
    },
    {
      id: 3,
      type: "fertilizer",
      field: "Field A",
      date: "2024-09-20",
      time: "14:30",
      quantity: "25 kg",
      fertilizer: "NPK 10-10-10",
      notes: "Applied nitrogen fertilizer"
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newActivity, setNewActivity] = useState({
    type: "",
    field: "",
    date: new Date().toISOString().split('T')[0],
    time: "",
    quantity: "",
    notes: "",
    crop: "",
    fertilizer: "",
    pesticide: ""
  });

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "sowing":
        return <Sprout className="h-4 w-4" />;
      case "watering":
        return <Droplets className="h-4 w-4" />;
      case "fertilizer":
        return <Zap className="h-4 w-4" />;
      case "pesticide":
        return <Shield className="h-4 w-4" />;
      default:
        return <Sprout className="h-4 w-4" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case "sowing":
        return "bg-green-100 text-green-700";
      case "watering":
        return "bg-blue-100 text-blue-700";
      case "fertilizer":
        return "bg-yellow-100 text-yellow-700";
      case "pesticide":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const handleAddActivity = () => {
    // In a real app, this would save to a database
    setShowAddForm(false);
    setNewActivity({
      type: "",
      field: "",
      date: new Date().toISOString().split('T')[0],
      time: "",
      quantity: "",
      notes: "",
      crop: "",
      fertilizer: "",
      pesticide: ""
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Activity Tracking</h1>
          <p className="text-muted-foreground">
            Monitor and record all farming activities including sowing, watering, fertilizing, and pest control
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Activity List */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Activities</CardTitle>
                <Button 
                  onClick={() => setShowAddForm(true)}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Activity
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activities.map((activity) => (
                    <div key={activity.id} className="border rounded-lg p-4 bg-white">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${getActivityColor(activity.type)}`}>
                            {getActivityIcon(activity.type)}
                          </div>
                          <div>
                            <h3 className="font-medium capitalize">{activity.type}</h3>
                            <p className="text-sm text-muted-foreground">{activity.field}</p>
                          </div>
                        </div>
                        <Badge variant="outline">
                          {activity.date}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Time:</span>
                          <span className="ml-2">{activity.time}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Quantity:</span>
                          <span className="ml-2">{activity.quantity}</span>
                        </div>
                        {activity.crop && (
                          <div>
                            <span className="text-muted-foreground">Crop:</span>
                            <span className="ml-2">{activity.crop}</span>
                          </div>
                        )}
                        {activity.fertilizer && (
                          <div>
                            <span className="text-muted-foreground">Fertilizer:</span>
                            <span className="ml-2">{activity.fertilizer}</span>
                          </div>
                        )}
                      </div>
                      
                      {activity.notes && (
                        <p className="text-sm text-muted-foreground mt-3 italic">
                          {activity.notes}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Add Activity Form */}
            {showAddForm && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Add New Activity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Activity Type</Label>
                      <Select onValueChange={(value) => setNewActivity(prev => ({...prev, type: value}))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select activity type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sowing">Sowing</SelectItem>
                          <SelectItem value="watering">Watering</SelectItem>
                          <SelectItem value="fertilizer">Fertilizer Application</SelectItem>
                          <SelectItem value="pesticide">Pesticide Application</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Field</Label>
                      <Select onValueChange={(value) => setNewActivity(prev => ({...prev, field: value}))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select field" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="field-a">Field A</SelectItem>
                          <SelectItem value="field-b">Field B</SelectItem>
                          <SelectItem value="field-c">Field C</SelectItem>
                          <SelectItem value="field-d">Field D</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Date</Label>
                      <Input
                        type="date"
                        value={newActivity.date}
                        onChange={(e) => setNewActivity(prev => ({...prev, date: e.target.value}))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Time</Label>
                      <Input
                        type="time"
                        value={newActivity.time}
                        onChange={(e) => setNewActivity(prev => ({...prev, time: e.target.value}))}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Quantity</Label>
                    <Input
                      placeholder="e.g., 50 kg, 2000 L"
                      value={newActivity.quantity}
                      onChange={(e) => setNewActivity(prev => ({...prev, quantity: e.target.value}))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Notes</Label>
                    <Textarea
                      placeholder="Additional details about this activity..."
                      value={newActivity.notes}
                      onChange={(e) => setNewActivity(prev => ({...prev, notes: e.target.value}))}
                      rows={3}
                    />
                  </div>

                  <div className="flex space-x-3">
                    <Button onClick={handleAddActivity} className="bg-green-600 hover:bg-green-700">
                      Save Activity
                    </Button>
                    <Button variant="outline" onClick={() => setShowAddForm(false)}>
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Quick Actions & Summary */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start bg-green-100 text-green-700 hover:bg-green-200">
                  <Sprout className="h-4 w-4 mr-2" />
                  Log Sowing
                </Button>
                <Button className="w-full justify-start bg-blue-100 text-blue-700 hover:bg-blue-200">
                  <Droplets className="h-4 w-4 mr-2" />
                  Record Watering
                </Button>
                <Button className="w-full justify-start bg-yellow-100 text-yellow-700 hover:bg-yellow-200">
                  <Zap className="h-4 w-4 mr-2" />
                  Apply Fertilizer
                </Button>
                <Button className="w-full justify-start bg-red-100 text-red-700 hover:bg-red-200">
                  <Shield className="h-4 w-4 mr-2" />
                  Pesticide Treatment
                </Button>
              </CardContent>
            </Card>

            {/* Today's Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5" />
                  <span>Today's Summary</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Activities logged</span>
                    <span>3</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Water used</span>
                    <span>2,000 L</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Fertilizer applied</span>
                    <span>25 kg</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Time spent</span>
                    <span>4.5 hours</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Tasks */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5" />
                  <span>Upcoming Tasks</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="border-l-4 border-blue-400 pl-3">
                    <p className="font-medium text-sm">Irrigation Schedule</p>
                    <p className="text-xs text-muted-foreground">Tomorrow 6:00 AM</p>
                  </div>
                  <div className="border-l-4 border-yellow-400 pl-3">
                    <p className="font-medium text-sm">Fertilizer Application</p>
                    <p className="text-xs text-muted-foreground">In 3 days</p>
                  </div>
                  <div className="border-l-4 border-green-400 pl-3">
                    <p className="font-medium text-sm">Crop Health Check</p>
                    <p className="text-xs text-muted-foreground">Weekly inspection</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button onClick={onNext} className="w-full bg-green-600 hover:bg-green-700">
              Continue to Monitoring
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { 
  Activity, 
  ArrowRight, 
  ArrowLeft, 
  Plus, 
  Trash2,
  Sprout,
  Droplets,
  Zap,
  Shield,
  Package,
  LogOut
} from "lucide-react";

export interface ActivityRecord {
  id: string;
  type: string;
  date: string;
  description: string;
  quantity?: string;
  notes?: string;
}

interface FarmActivityTrackingProps {
  onNext: (activities: ActivityRecord[]) => void;
  onBack: () => void;
  onLogout: () => void;
  initialData?: ActivityRecord[];
}

export function FarmActivityTracking({ onNext, onBack, onLogout, initialData }: FarmActivityTrackingProps) {
  const [activities, setActivities] = useState<ActivityRecord[]>(
    initialData || []
  );
  
  const [newActivity, setNewActivity] = useState({
    type: "",
    date: "",
    description: "",
    quantity: "",
    notes: ""
  });

  const [showAddForm, setShowAddForm] = useState(false);
  const [errors, setErrors] = useState<any>({});

  const activityTypes = [
    { value: "sowing", label: "Sowing", icon: <Sprout className="h-4 w-4" />, color: "bg-green-100 text-green-700" },
    { value: "watering", label: "Watering", icon: <Droplets className="h-4 w-4" />, color: "bg-blue-100 text-blue-700" },
    { value: "fertilizer", label: "Fertilizer Application", icon: <Zap className="h-4 w-4" />, color: "bg-yellow-100 text-yellow-700" },
    { value: "pesticide", label: "Pesticide Application", icon: <Shield className="h-4 w-4" />, color: "bg-red-100 text-red-700" },
    { value: "harvest", label: "Harvest", icon: <Package className="h-4 w-4" />, color: "bg-purple-100 text-purple-700" }
  ];

  const getActivityTypeInfo = (type: string) => {
    return activityTypes.find(at => at.value === type) || activityTypes[0];
  };

  const validateNewActivity = () => {
    const newErrors: any = {};
    if (!newActivity.type) newErrors.type = "Activity type is required";
    if (!newActivity.date) newErrors.date = "Date is required";
    if (!newActivity.description.trim()) newErrors.description = "Description is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddActivity = () => {
    if (validateNewActivity()) {
      const activity: ActivityRecord = {
        id: Date.now().toString(),
        type: newActivity.type,
        date: newActivity.date,
        description: newActivity.description,
        quantity: newActivity.quantity || undefined,
        notes: newActivity.notes || undefined
      };
      
      setActivities([...activities, activity]);
      setNewActivity({
        type: "",
        date: "",
        description: "",
        quantity: "",
        notes: ""
      });
      setShowAddForm(false);
      setErrors({});
    }
  };

  const handleRemoveActivity = (id: string) => {
    setActivities(activities.filter(activity => activity.id !== id));
  };

  const handleNext = () => {
    if (activities.length === 0) {
      alert("Please add at least one activity before proceeding.");
      return;
    }
    onNext(activities);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 rounded-full p-3">
              <Activity className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex-1"></div>
            <div className="flex-1 text-center">
              <h1 className="text-3xl text-green-800 mb-2">Farm Activity Tracking</h1>
              <p className="text-gray-600">
                Record all farming activities for better management and analysis
              </p>
            </div>
            <div className="flex-1 flex justify-end">
              <Button
                onClick={onLogout}
                variant="outline"
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
          <div className="flex justify-center mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-600 rounded-full"></div>
              <div className="w-3 h-3 bg-green-600 rounded-full"></div>
              <div className="w-3 h-3 bg-green-600 rounded-full"></div>
              <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
              <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Activity List */}
        <Card className="shadow-lg mb-6">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5 text-green-600" />
              <span>Recorded Activities ({activities.length})</span>
            </CardTitle>
            <Button 
              onClick={() => setShowAddForm(true)}
              className="bg-green-600 hover:bg-green-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Activity
            </Button>
          </CardHeader>
          <CardContent>
            {activities.length === 0 ? (
              <div className="text-center py-8">
                <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No activities recorded yet</p>
                <p className="text-sm text-gray-400">Click "Add Activity" to get started</p>
              </div>
            ) : (
              <div className="space-y-4">
                {activities.map((activity) => {
                  const typeInfo = getActivityTypeInfo(activity.type);
                  return (
                    <div key={activity.id} className="border rounded-lg p-4 bg-white">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${typeInfo.color}`}>
                            {typeInfo.icon}
                          </div>
                          <div>
                            <h3 className="font-medium">{typeInfo.label}</h3>
                            <p className="text-sm text-gray-600">{activity.date}</p>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleRemoveActivity(activity.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <p className="text-gray-700 mb-2">{activity.description}</p>
                      {activity.quantity && (
                        <p className="text-sm text-gray-600">
                          <strong>Quantity:</strong> {activity.quantity}
                        </p>
                      )}
                      {activity.notes && (
                        <p className="text-sm text-gray-600">
                          <strong>Notes:</strong> {activity.notes}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Add Activity Form */}
        {showAddForm && (
          <Card className="shadow-lg mb-6">
            <CardHeader>
              <CardTitle>Add New Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Activity Type *</Label>
                    <Select onValueChange={(value) => setNewActivity(prev => ({...prev, type: value}))}>
                      <SelectTrigger className={errors.type ? "border-red-500" : ""}>
                        <SelectValue placeholder="Select activity type" />
                      </SelectTrigger>
                      <SelectContent>
                        {activityTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            <div className="flex items-center space-x-2">
                              {type.icon}
                              <span>{type.label}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.type && <p className="text-red-500 text-sm">{errors.type}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label>Date *</Label>
                    <Input
                      type="date"
                      value={newActivity.date}
                      onChange={(e) => setNewActivity(prev => ({...prev, date: e.target.value}))}
                      className={errors.date ? "border-red-500" : ""}
                    />
                    {errors.date && <p className="text-red-500 text-sm">{errors.date}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Description *</Label>
                  <Input
                    value={newActivity.description}
                    onChange={(e) => setNewActivity(prev => ({...prev, description: e.target.value}))}
                    placeholder="Describe the activity performed"
                    className={errors.description ? "border-red-500" : ""}
                  />
                  {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}
                </div>

                <div className="space-y-2">
                  <Label>Quantity (optional)</Label>
                  <Input
                    value={newActivity.quantity}
                    onChange={(e) => setNewActivity(prev => ({...prev, quantity: e.target.value}))}
                    placeholder="e.g., 5 kg seeds, 100 liters water"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Additional Notes (optional)</Label>
                  <Textarea
                    value={newActivity.notes}
                    onChange={(e) => setNewActivity(prev => ({...prev, notes: e.target.value}))}
                    placeholder="Any additional information about this activity"
                    rows={3}
                  />
                </div>

                <div className="flex space-x-3">
                  <Button onClick={handleAddActivity} className="bg-green-600 hover:bg-green-700">
                    Add Activity
                  </Button>
                  <Button variant="outline" onClick={() => {
                    setShowAddForm(false);
                    setErrors({});
                    setNewActivity({
                      type: "",
                      date: "",
                      description: "",
                      quantity: "",
                      notes: ""
                    });
                  }}>
                    Cancel
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Navigation */}
        <div className="flex justify-between">
          <Button 
            onClick={onBack}
            variant="outline"
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </Button>
          <Button 
            onClick={handleNext}
            className="bg-green-600 hover:bg-green-700 flex items-center space-x-2"
          >
            <span>Next: Resource Management</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { FileText, Download, ArrowLeft, CheckCircle, User, MapPin, Calendar, Sprout, Activity, Package } from "lucide-react";
import { FarmerData } from "./FarmerDetails";
import { FarmData } from "./FarmDetails";
import { ActivityRecord } from "./FarmActivityTracking";
import { ResourceRecord } from "./FarmResourceManagement";
import agroLogo from "figma:asset/0173d026294c8c99bf47c001ba1aab44708a122a.png";

interface FarmReportProps {
  farmerData: FarmerData;
  farmData: FarmData;
  activities: ActivityRecord[];
  resources: ResourceRecord[];
  onBack: () => void;
  onRestart: () => void;
}

export function FarmReport({ farmerData, farmData, activities, resources, onBack, onRestart }: FarmReportProps) {
  const handleComplete = () => {
    // Show confirmation that data will be saved
    const confirmed = confirm(
      "✅ Your farm data will be saved to the system!\n\n" +
      "This includes:\n" +
      "• Farmer details\n" +
      "• Farm information\n" +
      "• Activity records\n" +
      "• Resource management data\n\n" +
      "Admins will be able to view your data in the Admin Panel.\n\n" +
      "Click OK to save and return to dashboard."
    );
    
    if (confirmed) {
      onRestart();
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getActivityTypeLabel = (type: string) => {
    const labels: { [key: string]: string } = {
      sowing: "Sowing",
      watering: "Watering", 
      fertilizer: "Fertilizer Application",
      pesticide: "Pesticide Application",
      harvest: "Harvest"
    };
    return labels[type] || type;
  };

  const fertilizers = resources.filter(r => r.type === "fertilizer");
  const pesticides = resources.filter(r => r.type === "pesticide");

  const generateSuggestions = () => {
    const suggestions = [];
    
    // Based on soil type
    if (farmData.soilType === "sandy") {
      suggestions.push("Sandy soil requires frequent watering and organic matter addition to improve water retention.");
    } else if (farmData.soilType === "clay") {
      suggestions.push("Clay soil benefits from proper drainage and organic compost to improve aeration.");
    } else if (farmData.soilType === "loamy") {
      suggestions.push("Loamy soil is ideal for most crops. Continue regular organic matter addition.");
    }

    // Based on irrigation type
    if (farmData.irrigationType === "drip") {
      suggestions.push("Drip irrigation is efficient. Monitor soil moisture regularly for optimal results.");
    } else if (farmData.irrigationType === "flood") {
      suggestions.push("Consider upgrading to drip irrigation to reduce water consumption by 30-40%.");
    }

    // Based on farming method
    if (farmData.farmingMethod === "organic") {
      suggestions.push("Organic farming reduces chemical dependency. Focus on natural pest control methods.");
    }

    // Based on activities
    const hasHarvest = activities.some(a => a.type === "harvest");
    if (!hasHarvest && farmData.expectedHarvestDate) {
      const harvestDate = new Date(farmData.expectedHarvestDate);
      const today = new Date();
      if (harvestDate <= today) {
        suggestions.push("Expected harvest date has passed. Consider checking crop maturity for harvest.");
      }
    }

    return suggestions;
  };

  const suggestions = generateSuggestions();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8 text-center">
          <div className="flex justify-center mb-4">
            <img 
              src={agroLogo} 
              alt="Agro Tracker Logo" 
              className="h-16 w-16 rounded-full"
            />
          </div>
          <h1 className="text-3xl text-green-800 mb-2">Farm Report</h1>
          <p className="text-gray-600">
            Comprehensive summary of your farming operations
          </p>
          <div className="flex justify-center mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-600 rounded-full"></div>
              <div className="w-3 h-3 bg-green-600 rounded-full"></div>
              <div className="w-3 h-3 bg-green-600 rounded-full"></div>
              <div className="w-3 h-3 bg-green-600 rounded-full"></div>
              <div className="w-3 h-3 bg-green-600 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Report Card */}
        <Card className="shadow-lg print:shadow-none">
          <CardHeader className="bg-green-600 text-white rounded-t-lg">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <FileText className="h-6 w-6" />
                <span>Agro-Tracker Farm Report</span>
              </div>
              <div className="text-sm">
                Generated: {new Date().toLocaleDateString()}
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-8 p-8">
            
            {/* Farmer Details Section */}
            <div>
              <h2 className="text-xl mb-4 text-green-800 border-b-2 border-green-200 pb-2">
                <User className="h-5 w-5 inline mr-2" />
                Farmer Details
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p><strong>Name:</strong> {farmerData.name}</p>
                  <p><strong>Age:</strong> {farmerData.age} years</p>
                  <p><strong>Gender:</strong> {farmerData.gender}</p>
                </div>
                <div>
                  <p><strong>Phone:</strong> {farmerData.phone}</p>
                  <p><strong>Address:</strong> {farmerData.address}</p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Farm Details Section */}
            <div>
              <h2 className="text-xl mb-4 text-green-800 border-b-2 border-green-200 pb-2">
                <Sprout className="h-5 w-5 inline mr-2" />
                Farm Details
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p><strong>Crop Name:</strong> {farmData.cropName}</p>
                  <p><strong>Farm Location:</strong> {farmData.farmLocation}</p>
                  <p><strong>Soil Type:</strong> {farmData.soilType}</p>
                  <p><strong>Farm Area:</strong> {farmData.farmArea} acres</p>
                </div>
                <div>
                  <p><strong>Date of Sowing:</strong> {formatDate(farmData.dateOfSowing)}</p>
                  <p><strong>Expected Harvest:</strong> {formatDate(farmData.expectedHarvestDate)}</p>
                  <p><strong>Irrigation Type:</strong> {farmData.irrigationType}</p>
                  <p><strong>Farming Method:</strong> {farmData.farmingMethod}</p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Activities Done Section */}
            <div>
              <h2 className="text-xl mb-4 text-green-800 border-b-2 border-green-200 pb-2">
                <Activity className="h-5 w-5 inline mr-2" />
                Activities Done
              </h2>
              {activities.length > 0 ? (
                <div className="space-y-3">
                  {activities.map((activity) => (
                    <div key={activity.id} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                      <span>
                        <strong>{getActivityTypeLabel(activity.type)}</strong> on {formatDate(activity.date)}
                        {activity.description && ` - ${activity.description}`}
                        {activity.quantity && ` (${activity.quantity})`}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No activities recorded</p>
              )}
            </div>

            <Separator />

            {/* Resources Section */}
            <div>
              <h2 className="text-xl mb-4 text-green-800 border-b-2 border-green-200 pb-2">
                <Package className="h-5 w-5 inline mr-2" />
                Resources Used
              </h2>
              
              {resources.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Fertilizers */}
                  <div>
                    <h3 className="font-medium text-yellow-700 mb-3">
                      Fertilizers ({fertilizers.length})
                    </h3>
                    {fertilizers.length > 0 ? (
                      <div className="space-y-2">
                        {fertilizers.map((fertilizer) => (
                          <div key={fertilizer.id} className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-yellow-600 flex-shrink-0" />
                            <span>
                              <strong>{fertilizer.name}</strong> - {fertilizer.quantity} on {formatDate(fertilizer.date)}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 text-sm">No fertilizers recorded</p>
                    )}
                  </div>

                  {/* Pesticides */}
                  <div>
                    <h3 className="font-medium text-red-700 mb-3">
                      Pesticides ({pesticides.length})
                    </h3>
                    {pesticides.length > 0 ? (
                      <div className="space-y-2">
                        {pesticides.map((pesticide) => (
                          <div key={pesticide.id} className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-red-600 flex-shrink-0" />
                            <span>
                              <strong>{pesticide.name}</strong> - {pesticide.quantity} on {formatDate(pesticide.date)}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 text-sm">No pesticides recorded</p>
                    )}
                  </div>
                </div>
              ) : (
                <p className="text-gray-500">No resources recorded</p>
              )}
            </div>

            <Separator />

            {/* Suggestions Section */}
            <div>
              <h2 className="text-xl mb-4 text-green-800 border-b-2 border-green-200 pb-2">
                Suggestions for Better Yield
              </h2>
              {suggestions.length > 0 ? (
                <div className="space-y-3">
                  {suggestions.map((suggestion, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <p className="text-gray-700">{suggestion}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No specific suggestions at this time</p>
              )}
            </div>

            {/* Summary Stats */}
            <div className="bg-green-50 rounded-lg p-6">
              <h3 className="font-medium mb-4 text-green-800">Farm Summary Statistics</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-green-600">{farmData.farmArea}</p>
                  <p className="text-sm text-gray-600">Acres</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-600">{activities.length}</p>
                  <p className="text-sm text-gray-600">Activities</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-yellow-600">{fertilizers.length}</p>
                  <p className="text-sm text-gray-600">Fertilizers</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-red-600">{pesticides.length}</p>
                  <p className="text-sm text-gray-600">Pesticides</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between mt-8 print:hidden">
          <Button 
            onClick={onBack}
            variant="outline"
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </Button>
          
          <div className="flex space-x-3">
            <Button 
              onClick={handlePrint}
              variant="outline"
              className="flex items-center space-x-2"
            >
              <Download className="h-4 w-4" />
              <span>Print/Save</span>
            </Button>
            <Button 
              onClick={handleComplete}
              className="bg-green-600 hover:bg-green-700 flex items-center space-x-2"
            >
              <CheckCircle className="h-4 w-4" />
              <span>Save & Complete</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
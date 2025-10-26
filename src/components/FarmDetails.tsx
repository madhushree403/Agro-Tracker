import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Sprout, ArrowRight, ArrowLeft, LogOut } from "lucide-react";

export interface FarmData {
  cropName: string;
  farmLocation: string;
  soilType: string;
  farmArea: string;
  dateOfSowing: string;
  expectedHarvestDate: string;
  irrigationType: string;
  farmingMethod: string;
}

interface FarmDetailsProps {
  onNext: (data: FarmData) => void;
  onBack: () => void;
  onLogout: () => void;
  initialData?: FarmData;
}

export function FarmDetails({ onNext, onBack, onLogout, initialData }: FarmDetailsProps) {
  const [formData, setFormData] = useState<FarmData>({
    cropName: initialData?.cropName || "",
    farmLocation: initialData?.farmLocation || "",
    soilType: initialData?.soilType || "",
    farmArea: initialData?.farmArea || "",
    dateOfSowing: initialData?.dateOfSowing || "",
    expectedHarvestDate: initialData?.expectedHarvestDate || "",
    irrigationType: initialData?.irrigationType || "",
    farmingMethod: initialData?.farmingMethod || ""
  });

  const [errors, setErrors] = useState<Partial<FarmData>>({});

  const handleInputChange = (field: keyof FarmData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Partial<FarmData> = {};

    if (!formData.cropName.trim()) newErrors.cropName = "Crop name is required";
    if (!formData.farmLocation.trim()) newErrors.farmLocation = "Farm location is required";
    if (!formData.soilType) newErrors.soilType = "Soil type is required";
    if (!formData.farmArea.trim()) newErrors.farmArea = "Farm area is required";
    if (!formData.dateOfSowing) newErrors.dateOfSowing = "Date of sowing is required";
    if (!formData.expectedHarvestDate) newErrors.expectedHarvestDate = "Expected harvest date is required";
    if (!formData.irrigationType) newErrors.irrigationType = "Irrigation type is required";
    if (!formData.farmingMethod) newErrors.farmingMethod = "Farming method is required";

    // Validate farm area is a positive number
    if (formData.farmArea && (isNaN(Number(formData.farmArea)) || Number(formData.farmArea) <= 0)) {
      newErrors.farmArea = "Please enter a valid area in acres";
    }

    // Validate dates
    if (formData.dateOfSowing && formData.expectedHarvestDate) {
      const sowingDate = new Date(formData.dateOfSowing);
      const harvestDate = new Date(formData.expectedHarvestDate);
      if (harvestDate <= sowingDate) {
        newErrors.expectedHarvestDate = "Harvest date must be after sowing date";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onNext(formData);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 rounded-full p-3">
              <Sprout className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex-1"></div>
            <div className="flex-1 text-center">
              <h1 className="text-3xl text-green-800 mb-2">Farm Details</h1>
              <p className="text-gray-600">
                Provide information about your farm and cultivation details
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
              <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
              <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
              <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            </div>
          </div>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Sprout className="h-5 w-5 text-green-600" />
              <span>Farm Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="cropName">Crop Name *</Label>
                  <Select onValueChange={(value) => handleInputChange("cropName", value)} value={formData.cropName}>
                    <SelectTrigger className={errors.cropName ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select crop type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="wheat">Wheat</SelectItem>
                      <SelectItem value="rice">Rice</SelectItem>
                      <SelectItem value="corn">Corn</SelectItem>
                      <SelectItem value="soybeans">Soybeans</SelectItem>
                      <SelectItem value="cotton">Cotton</SelectItem>
                      <SelectItem value="sugarcane">Sugarcane</SelectItem>
                      <SelectItem value="potatoes">Potatoes</SelectItem>
                      <SelectItem value="tomatoes">Tomatoes</SelectItem>
                      <SelectItem value="onions">Onions</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.cropName && <p className="text-red-500 text-sm">{errors.cropName}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="farmLocation">Farm Location *</Label>
                  <Input
                    id="farmLocation"
                    value={formData.farmLocation}
                    onChange={(e) => handleInputChange("farmLocation", e.target.value)}
                    placeholder="Enter farm location (city, state)"
                    className={errors.farmLocation ? "border-red-500" : ""}
                  />
                  {errors.farmLocation && <p className="text-red-500 text-sm">{errors.farmLocation}</p>}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="soilType">Soil Type *</Label>
                  <Select onValueChange={(value) => handleInputChange("soilType", value)} value={formData.soilType}>
                    <SelectTrigger className={errors.soilType ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select soil type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="clay">Clay</SelectItem>
                      <SelectItem value="sandy">Sandy</SelectItem>
                      <SelectItem value="loamy">Loamy</SelectItem>
                      <SelectItem value="silt">Silt</SelectItem>
                      <SelectItem value="peaty">Peaty</SelectItem>
                      <SelectItem value="chalky">Chalky</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.soilType && <p className="text-red-500 text-sm">{errors.soilType}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="farmArea">Farm Area (acres) *</Label>
                  <Input
                    id="farmArea"
                    type="number"
                    value={formData.farmArea}
                    onChange={(e) => handleInputChange("farmArea", e.target.value)}
                    placeholder="Enter area in acres"
                    min="0.1"
                    step="0.1"
                    className={errors.farmArea ? "border-red-500" : ""}
                  />
                  {errors.farmArea && <p className="text-red-500 text-sm">{errors.farmArea}</p>}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="dateOfSowing">Date of Sowing *</Label>
                  <Input
                    id="dateOfSowing"
                    type="date"
                    value={formData.dateOfSowing}
                    onChange={(e) => handleInputChange("dateOfSowing", e.target.value)}
                    className={errors.dateOfSowing ? "border-red-500" : ""}
                  />
                  {errors.dateOfSowing && <p className="text-red-500 text-sm">{errors.dateOfSowing}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="expectedHarvestDate">Expected Harvest Date *</Label>
                  <Input
                    id="expectedHarvestDate"
                    type="date"
                    value={formData.expectedHarvestDate}
                    onChange={(e) => handleInputChange("expectedHarvestDate", e.target.value)}
                    className={errors.expectedHarvestDate ? "border-red-500" : ""}
                  />
                  {errors.expectedHarvestDate && <p className="text-red-500 text-sm">{errors.expectedHarvestDate}</p>}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="irrigationType">Irrigation Type *</Label>
                  <Select onValueChange={(value) => handleInputChange("irrigationType", value)} value={formData.irrigationType}>
                    <SelectTrigger className={errors.irrigationType ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select irrigation type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="drip">Drip Irrigation</SelectItem>
                      <SelectItem value="sprinkler">Sprinkler Irrigation</SelectItem>
                      <SelectItem value="flood">Flood Irrigation</SelectItem>
                      <SelectItem value="furrow">Furrow Irrigation</SelectItem>
                      <SelectItem value="center-pivot">Center Pivot Irrigation</SelectItem>
                      <SelectItem value="rain-fed">Rain-fed</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.irrigationType && <p className="text-red-500 text-sm">{errors.irrigationType}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="farmingMethod">Farming Method *</Label>
                  <Select onValueChange={(value) => handleInputChange("farmingMethod", value)} value={formData.farmingMethod}>
                    <SelectTrigger className={errors.farmingMethod ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select farming method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="organic">Organic Farming</SelectItem>
                      <SelectItem value="conventional">Conventional Farming</SelectItem>
                      <SelectItem value="sustainable">Sustainable Farming</SelectItem>
                      <SelectItem value="precision">Precision Farming</SelectItem>
                      <SelectItem value="mixed">Mixed Farming</SelectItem>
                      <SelectItem value="intensive">Intensive Farming</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.farmingMethod && <p className="text-red-500 text-sm">{errors.farmingMethod}</p>}
                </div>
              </div>

              <div className="flex justify-between pt-6">
                <Button 
                  type="button"
                  onClick={onBack}
                  variant="outline"
                  className="flex items-center space-x-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back</span>
                </Button>
                <Button 
                  type="submit"
                  className="bg-green-600 hover:bg-green-700 flex items-center space-x-2"
                >
                  <span>Next: Activity Tracking</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
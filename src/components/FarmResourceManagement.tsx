import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { 
  Package, 
  ArrowRight, 
  ArrowLeft, 
  Plus, 
  Trash2,
  Zap,
  Shield,
  LogOut
} from "lucide-react";

export interface ResourceRecord {
  id: string;
  type: "fertilizer" | "pesticide";
  name: string;
  quantity: string;
  date: string;
}

interface FarmResourceManagementProps {
  onNext: (resources: ResourceRecord[]) => void;
  onBack: () => void;
  onLogout: () => void;
  initialData?: ResourceRecord[];
}

export function FarmResourceManagement({ onNext, onBack, onLogout, initialData }: FarmResourceManagementProps) {
  const [resources, setResources] = useState<ResourceRecord[]>(
    initialData || []
  );
  
  const [newResource, setNewResource] = useState({
    type: "" as "fertilizer" | "pesticide" | "",
    name: "",
    quantity: "",
    date: ""
  });

  const [showAddForm, setShowAddForm] = useState(false);
  const [errors, setErrors] = useState<any>({});

  const validateNewResource = () => {
    const newErrors: any = {};
    if (!newResource.type) newErrors.type = "Resource type is required";
    if (!newResource.name.trim()) newErrors.name = "Resource name is required";
    if (!newResource.quantity.trim()) newErrors.quantity = "Quantity is required";
    if (!newResource.date) newErrors.date = "Date is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddResource = () => {
    if (validateNewResource()) {
      const resource: ResourceRecord = {
        id: Date.now().toString(),
        type: newResource.type as "fertilizer" | "pesticide",
        name: newResource.name,
        quantity: newResource.quantity,
        date: newResource.date
      };
      
      setResources([...resources, resource]);
      setNewResource({
        type: "",
        name: "",
        quantity: "",
        date: ""
      });
      setShowAddForm(false);
      setErrors({});
    }
  };

  const handleRemoveResource = (id: string) => {
    setResources(resources.filter(resource => resource.id !== id));
  };

  const handleNext = () => {
    if (resources.length === 0) {
      alert("Please add at least one resource before proceeding.");
      return;
    }
    onNext(resources);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "fertilizer":
        return <Zap className="h-4 w-4 text-yellow-600" />;
      case "pesticide":
        return <Shield className="h-4 w-4 text-red-600" />;
      default:
        return <Package className="h-4 w-4 text-gray-600" />;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "fertilizer":
        return <Badge className="bg-yellow-100 text-yellow-700">Fertilizer</Badge>;
      case "pesticide":
        return <Badge className="bg-red-100 text-red-700">Pesticide</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-700">{type}</Badge>;
    }
  };

  const totalFertilizers = resources.filter(r => r.type === "fertilizer").length;
  const totalPesticides = resources.filter(r => r.type === "pesticide").length;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 rounded-full p-3">
              <Package className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex-1"></div>
            <div className="flex-1 text-center">
              <h1 className="text-3xl text-green-800 mb-2">Resource Management</h1>
              <p className="text-gray-600">
                Track fertilizers and pesticides used in your farming operations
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
              <div className="w-3 h-3 bg-green-600 rounded-full"></div>
              <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="bg-yellow-100 rounded-full p-3">
                  <Zap className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Fertilizers</p>
                  <p className="text-2xl font-bold text-yellow-600">{totalFertilizers}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="bg-red-100 rounded-full p-3">
                  <Shield className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Pesticides</p>
                  <p className="text-2xl font-bold text-red-600">{totalPesticides}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="bg-green-100 rounded-full p-3">
                  <Package className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Resources</p>
                  <p className="text-2xl font-bold text-green-600">{resources.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Add Resource Form */}
        {showAddForm && (
          <Card className="shadow-lg mb-6">
            <CardHeader>
              <CardTitle>Add New Resource</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Resource Type *</Label>
                  <Select onValueChange={(value) => setNewResource(prev => ({...prev, type: value as "fertilizer" | "pesticide"}))}>
                    <SelectTrigger className={errors.type ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select resource type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fertilizer">
                        <div className="flex items-center space-x-2">
                          <Zap className="h-4 w-4 text-yellow-600" />
                          <span>Fertilizer</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="pesticide">
                        <div className="flex items-center space-x-2">
                          <Shield className="h-4 w-4 text-red-600" />
                          <span>Pesticide</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.type && <p className="text-red-500 text-sm">{errors.type}</p>}
                </div>

                <div className="space-y-2">
                  <Label>Resource Name *</Label>
                  <Input
                    value={newResource.name}
                    onChange={(e) => setNewResource(prev => ({...prev, name: e.target.value}))}
                    placeholder="e.g., NPK 10-26-26, Chlorpyrifos"
                    className={errors.name ? "border-red-500" : ""}
                  />
                  {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                  <Label>Quantity *</Label>
                  <Input
                    value={newResource.quantity}
                    onChange={(e) => setNewResource(prev => ({...prev, quantity: e.target.value}))}
                    placeholder="e.g., 50 kg, 10 liters"
                    className={errors.quantity ? "border-red-500" : ""}
                  />
                  {errors.quantity && <p className="text-red-500 text-sm">{errors.quantity}</p>}
                </div>

                <div className="space-y-2">
                  <Label>Date Used *</Label>
                  <Input
                    type="date"
                    value={newResource.date}
                    onChange={(e) => setNewResource(prev => ({...prev, date: e.target.value}))}
                    className={errors.date ? "border-red-500" : ""}
                  />
                  {errors.date && <p className="text-red-500 text-sm">{errors.date}</p>}
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <Button onClick={handleAddResource} className="bg-green-600 hover:bg-green-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Resource
                </Button>
                <Button variant="outline" onClick={() => {
                  setShowAddForm(false);
                  setErrors({});
                  setNewResource({
                    type: "",
                    name: "",
                    quantity: "",
                    date: ""
                  });
                }}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Resource Table */}
        <Card className="shadow-lg mb-6">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Package className="h-5 w-5 text-green-600" />
              <span>Resource Usage Table</span>
            </CardTitle>
            <Button 
              onClick={() => setShowAddForm(true)}
              className="bg-green-600 hover:bg-green-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Resource
            </Button>
          </CardHeader>
          <CardContent>
            {resources.length === 0 ? (
              <div className="text-center py-8">
                <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No resources recorded yet</p>
                <p className="text-sm text-gray-400">Click "Add Resource" to get started</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Type</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {resources.map((resource) => (
                      <TableRow key={resource.id}>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getTypeIcon(resource.type)}
                            {getTypeBadge(resource.type)}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{resource.name}</TableCell>
                        <TableCell>{resource.quantity}</TableCell>
                        <TableCell>{formatDate(resource.date)}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleRemoveResource(resource.id)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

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
            <span>Generate Report</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
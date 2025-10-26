import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { ScrollArea } from "./ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { 
  Users, 
  Sprout, 
  Search,
  Download,
  Eye,
  Trash2,
  BarChart3,
  RefreshCw,
  TrendingUp,
  MapPin,
  Calendar,
  Filter,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import agroLogo from "figma:asset/0173d026294c8c99bf47c001ba1aab44708a122a.png";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ef4444'];

export function LocalStorageAdminPanel() {
  const [searchTerm, setSearchTerm] = useState("");
  const [farmers, setFarmers] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({
    totalFarmers: 0,
    totalLandArea: 0,
    activeCrops: 0,
    locations: 0,
    recentRegistrations: 0,
    cropDistribution: {}
  });
  const [selectedFarmer, setSelectedFarmer] = useState<any>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);
  const [filterCrop, setFilterCrop] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Load farmers from localStorage
  const loadFarmers = () => {
    try {
      const storedFarmers = localStorage.getItem('adminFarmers');
      if (storedFarmers) {
        const parsedFarmers = JSON.parse(storedFarmers);
        console.log(`📊 Loaded ${parsedFarmers.length} farmers from localStorage`);
        setFarmers(parsedFarmers);
      } else {
        console.log('ℹ️ No farmers data found in localStorage');
        setFarmers([]);
      }
    } catch (error) {
      console.error('Error loading farmers:', error);
      setFarmers([]);
    }
  };

  // Calculate statistics
  const calculateStats = () => {
    const totalFarmers = farmers.length;
    const totalLandArea = farmers.reduce((sum, f) => sum + (parseFloat(f.landArea) || 0), 0);
    const uniqueCrops = new Set(farmers.map(f => f.crop).filter(Boolean));
    const uniqueLocations = new Set(farmers.map(f => f.location).filter(Boolean));
    
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const recentRegistrations = farmers.filter(f => 
      new Date(f.createdAt || f.registrationDate) > oneWeekAgo
    ).length;

    const cropDistribution: any = {};
    farmers.forEach(f => {
      if (f.crop) {
        cropDistribution[f.crop] = (cropDistribution[f.crop] || 0) + 1;
      }
    });

    setStats({
      totalFarmers,
      totalLandArea: totalLandArea.toFixed(2),
      activeCrops: uniqueCrops.size,
      locations: uniqueLocations.size,
      recentRegistrations,
      cropDistribution
    });
  };

  // Delete farmer
  const deleteFarmer = (farmerId: string) => {
    if (confirm('Are you sure you want to delete this farmer?')) {
      const updatedFarmers = farmers.filter(f => f.id !== farmerId);
      setFarmers(updatedFarmers);
      localStorage.setItem('adminFarmers', JSON.stringify(updatedFarmers));
      console.log(`🗑️ Deleted farmer ID: ${farmerId}`);
    }
  };

  // Export to CSV
  const exportDataCSV = () => {
    const headers = ['Name', 'Email', 'Phone', 'Crop', 'Location', 'Land Area', 'Soil Type', 'Registration Date'];
    const csvData = farmers.map(f => [
      f.name || '',
      f.email || '',
      f.phone || '',
      f.crop || '',
      f.location || '',
      f.landArea || '',
      f.soilType || '',
      new Date(f.createdAt || f.registrationDate).toLocaleDateString()
    ]);

    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `agro-tracker-farmers-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    console.log('📥 CSV exported successfully');
  };

  // Export to JSON
  const exportDataJSON = () => {
    const jsonContent = JSON.stringify(farmers, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `agro-tracker-farmers-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    console.log('📥 JSON exported successfully');
  };

  // View farmer details
  const viewFarmerDetails = (farmer: any) => {
    setSelectedFarmer(farmer);
    setShowDetailDialog(true);
  };

  // Load data on mount and recalculate stats when farmers change
  useEffect(() => {
    loadFarmers();
  }, []);

  useEffect(() => {
    calculateStats();
  }, [farmers]);

  // Auto-refresh from localStorage every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      loadFarmers();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Filter and sort farmers
  const getFilteredAndSortedFarmers = () => {
    let filtered = farmers.filter(farmer =>
      (farmer.name && farmer.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (farmer.phone && farmer.phone.includes(searchTerm)) ||
      (farmer.location && farmer.location.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (farmer.crop && farmer.crop.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    if (filterCrop !== "all") {
      filtered = filtered.filter(f => f.crop === filterCrop);
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return (a.name || "").localeCompare(b.name || "");
        case "landArea":
          return parseFloat(b.landArea || 0) - parseFloat(a.landArea || 0);
        case "date":
        default:
          return new Date(b.createdAt || b.registrationDate).getTime() - 
                 new Date(a.createdAt || a.registrationDate).getTime();
      }
    });

    return filtered;
  };

  const filteredFarmers = getFilteredAndSortedFarmers();
  const totalPages = Math.ceil(filteredFarmers.length / itemsPerPage);
  const paginatedFarmers = filteredFarmers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const uniqueCrops = Array.from(new Set(farmers.map(f => f.crop).filter(Boolean)));

  // Prepare chart data
  const cropChartData = Object.entries(stats.cropDistribution)
    .sort(([, a]: any, [, b]: any) => b - a)
    .slice(0, 5)
    .map(([crop, count]) => ({ name: crop, value: count }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <div className="flex items-center space-x-4">
              <img 
                src={agroLogo} 
                alt="Agro Tracker Logo" 
                className="h-16 w-16 rounded-full shadow-lg"
              />
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h1 className="text-4xl text-green-800">Admin Dashboard</h1>
                  <Badge className="bg-green-600">
                    🟢 Active
                  </Badge>
                </div>
                <p className="text-gray-600">Comprehensive farmer data management and analytics</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button 
                onClick={loadFarmers} 
                variant="outline" 
                className="hover:bg-green-50"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh Data
              </Button>
              <Button onClick={exportDataCSV} variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
              <Button onClick={exportDataJSON} className="bg-green-600 hover:bg-green-700">
                <Download className="h-4 w-4 mr-2" />
                Export JSON
              </Button>
            </div>
          </div>

          {/* Info Card */}
          {farmers.length === 0 && (
            <Card className="bg-blue-50 border-blue-200 mb-6">
              <CardContent className="p-4">
                <div className="flex items-start">
                  <Users className="h-5 w-5 mr-3 flex-shrink-0 mt-0.5 text-blue-600" />
                  <div>
                    <p className="text-sm text-blue-800">
                      <span className="font-medium">No farmers registered yet.</span> Farmer data will appear here once they complete their registration through the system.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center justify-between">
                  Total Farmers
                  <Users className="h-5 w-5" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.totalFarmers}</div>
                <p className="text-xs text-green-100 mt-1">Registered users</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center justify-between">
                  Total Land Area
                  <MapPin className="h-5 w-5" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.totalLandArea}</div>
                <p className="text-xs text-blue-100 mt-1">Acres managed</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-amber-500 to-amber-600 text-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center justify-between">
                  Active Crops
                  <Sprout className="h-5 w-5" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.activeCrops}</div>
                <p className="text-xs text-amber-100 mt-1">Different varieties</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center justify-between">
                  Locations
                  <MapPin className="h-5 w-5" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.locations}</div>
                <p className="text-xs text-purple-100 mt-1">Unique areas</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-rose-500 to-rose-600 text-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center justify-between">
                  Recent (7d)
                  <TrendingUp className="h-5 w-5" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.recentRegistrations}</div>
                <p className="text-xs text-rose-100 mt-1">New registrations</p>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filter Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by name, phone, location, or crop..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterCrop} onValueChange={setFilterCrop}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by crop" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Crops</SelectItem>
                {uniqueCrops.map(crop => (
                  <SelectItem key={crop} value={crop}>{crop}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date">Recent First</SelectItem>
                <SelectItem value="name">Name (A-Z)</SelectItem>
                <SelectItem value="landArea">Land Area (High-Low)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Charts */}
          {farmers.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <Card>
                <CardHeader>
                  <CardTitle>Top 5 Crops Distribution</CardTitle>
                  <CardDescription>Number of farmers growing each crop</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={cropChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#10b981" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Crop Distribution</CardTitle>
                  <CardDescription>Percentage breakdown by crop type</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={cropChartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {cropChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Farmers Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Registered Farmers ({filteredFarmers.length})</span>
                <Badge variant="outline">{filteredFarmers.length} records</Badge>
              </CardTitle>
              <CardDescription>View and manage all registered farmers</CardDescription>
            </CardHeader>
            <CardContent>
              {filteredFarmers.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="h-16 w-16 mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500 text-lg">No farmers found</p>
                  <p className="text-gray-400 text-sm mt-2">
                    {searchTerm || filterCrop !== "all" 
                      ? "Try adjusting your search or filter criteria"
                      : "Farmers will appear here after registration"}
                  </p>
                </div>
              ) : (
                <>
                  <ScrollArea className="h-[500px]">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Contact</TableHead>
                          <TableHead>Crop</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Land Area</TableHead>
                          <TableHead>Registration</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {paginatedFarmers.map((farmer) => (
                          <TableRow key={farmer.id}>
                            <TableCell className="font-medium">{farmer.name}</TableCell>
                            <TableCell>
                              <div className="text-sm">
                                <div>{farmer.phone}</div>
                                <div className="text-gray-500 text-xs">{farmer.email}</div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className="bg-green-50">
                                {farmer.crop}
                              </Badge>
                            </TableCell>
                            <TableCell>{farmer.location}</TableCell>
                            <TableCell>{farmer.landArea} acres</TableCell>
                            <TableCell className="text-sm text-gray-500">
                              {new Date(farmer.createdAt || farmer.registrationDate).toLocaleDateString()}
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                <Button 
                                  variant="ghost" 
                                  size="sm"
                                  onClick={() => viewFarmerDetails(farmer)}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="sm"
                                  onClick={() => deleteFarmer(farmer.id)}
                                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </ScrollArea>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex items-center justify-between mt-4">
                      <p className="text-sm text-gray-600">
                        Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredFarmers.length)} of {filteredFarmers.length} farmers
                      </p>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                          disabled={currentPage === 1}
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                            <Button
                              key={page}
                              variant={currentPage === page ? "default" : "outline"}
                              size="sm"
                              onClick={() => setCurrentPage(page)}
                              className={currentPage === page ? "bg-green-600" : ""}
                            >
                              {page}
                            </Button>
                          ))}
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                          disabled={currentPage === totalPages}
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Farmer Details Dialog */}
        <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
          <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Farmer Details</DialogTitle>
              <DialogDescription>Complete information about the farmer and their farm</DialogDescription>
            </DialogHeader>
            {selectedFarmer && (
              <div className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Name</p>
                      <p className="font-medium">{selectedFarmer.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-medium">{selectedFarmer.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="font-medium">{selectedFarmer.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Address</p>
                      <p className="font-medium">{selectedFarmer.address}</p>
                    </div>
                  </div>
                </div>

                {/* Farm Information */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <Sprout className="h-5 w-5" />
                    Farm Information
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Crop</p>
                      <p className="font-medium">{selectedFarmer.crop}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="font-medium">{selectedFarmer.location}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Land Area</p>
                      <p className="font-medium">{selectedFarmer.landArea} acres</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Soil Type</p>
                      <p className="font-medium">{selectedFarmer.soilType}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Irrigation Type</p>
                      <p className="font-medium">{selectedFarmer.irrigationType}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Farming Method</p>
                      <p className="font-medium">{selectedFarmer.farmingMethod}</p>
                    </div>
                  </div>
                </div>

                {/* Activities */}
                {selectedFarmer.activities && selectedFarmer.activities.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Activities ({selectedFarmer.activities.length})
                    </h3>
                    <div className="space-y-2">
                      {selectedFarmer.activities.map((activity: any, index: number) => (
                        <div key={index} className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-start">
                            <div>
                              <Badge className="mb-1">{activity.type}</Badge>
                              <p className="text-sm">{activity.description}</p>
                            </div>
                            <p className="text-xs text-gray-500">{new Date(activity.date).toLocaleDateString()}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Resources */}
                {selectedFarmer.resources && selectedFarmer.resources.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      Resources ({selectedFarmer.resources.length})
                    </h3>
                    <div className="space-y-2">
                      {selectedFarmer.resources.map((resource: any, index: number) => (
                        <div key={index} className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-start">
                            <div>
                              <Badge variant="outline" className="mb-1">{resource.type}</Badge>
                              <p className="font-medium">{resource.name}</p>
                              <p className="text-sm text-gray-600">Quantity: {resource.quantity}</p>
                            </div>
                            <p className="text-xs text-gray-500">{new Date(resource.date).toLocaleDateString()}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-500">
                    Registered on: {new Date(selectedFarmer.createdAt || selectedFarmer.registrationDate).toLocaleString()}
                  </p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

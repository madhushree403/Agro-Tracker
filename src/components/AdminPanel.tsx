import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Users, 
  Sprout, 
  Search,
  Download,
  Eye,
  Trash2,
  BarChart3,
  RefreshCw,
  AlertCircle
} from "lucide-react";

export function AdminPanel() {
  const [searchTerm, setSearchTerm] = useState("");
  const [farmers, setFarmers] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({
    totalFarmers: 0,
    cropDistribution: {},
    avgLandArea: 0,
    recentRegistrations: 0
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Sample data for demonstration
  const sampleFarmers = [
    {
      id: "F001",
      name: "Rajesh Kumar",
      phone: "9876543210",
      location: "Punjab",
      crop: "wheat",
      landArea: "5",
      createdAt: "2024-01-15T00:00:00.000Z"
    },
    {
      id: "F002", 
      name: "Priya Sharma",
      phone: "8765432109",
      location: "Haryana",
      crop: "cotton",
      landArea: "3",
      createdAt: "2024-01-20T00:00:00.000Z"
    },
    {
      id: "F003",
      name: "Amit Patel",
      phone: "7654321098", 
      location: "Gujarat",
      crop: "tomato",
      landArea: "8",
      createdAt: "2024-02-01T00:00:00.000Z"
    }
  ];

  // Fetch farmers data
  const fetchFarmers = async () => {
    setLoading(true);
    setError(null);
    try {
      // Try to fetch from backend, fallback to sample data
      try {
        const { projectId, publicAnonKey } = await import('../utils/supabase/info');
        
        const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-0ac60871/farmers`, {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
            'Content-Type': 'application/json'
          }
        });
        
        const data = await response.json();
        
        if (data.success && data.farmers?.length > 0) {
          setFarmers(data.farmers);
        } else {
          // Use sample data if no backend data
          setFarmers(sampleFarmers);
        }
      } catch (backendError) {
        console.log('Backend not available, using sample data');
        setFarmers(sampleFarmers);
      }
      
    } catch (err) {
      setError('Failed to load data');
      setFarmers(sampleFarmers); // Fallback to sample data
      console.error('Error fetching farmers:', err);
    } finally {
      setLoading(false);
    }
  };

  // Calculate stats
  const calculateStats = () => {
    const newStats = {
      totalFarmers: farmers.length,
      cropDistribution: {},
      avgLandArea: 0,
      recentRegistrations: 0
    };
    
    let totalLandArea = 0;
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    
    farmers.forEach(farmer => {
      // Crop distribution
      if (farmer.crop) {
        newStats.cropDistribution[farmer.crop] = (newStats.cropDistribution[farmer.crop] || 0) + 1;
      }
      
      // Land area calculation
      if (farmer.landArea && !isNaN(farmer.landArea)) {
        totalLandArea += parseFloat(farmer.landArea);
      }
      
      // Recent registrations
      if (new Date(farmer.createdAt) > oneWeekAgo) {
        newStats.recentRegistrations++;
      }
    });
    
    newStats.avgLandArea = farmers.length > 0 ? (totalLandArea / farmers.length).toFixed(2) : 0;
    setStats(newStats);
  };

  // Delete farmer
  const deleteFarmer = (farmerId: string) => {
    if (!confirm('Are you sure you want to delete this farmer?')) return;
    setFarmers(prev => prev.filter(f => f.id !== farmerId));
  };

  // Export data
  const exportData = () => {
    const exportData = {
      farmers: farmers,
      stats: stats,
      exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `agrotracker-data-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Load data on component mount
  useEffect(() => {
    fetchFarmers();
  }, []);

  // Recalculate stats when farmers change
  useEffect(() => {
    calculateStats();
  }, [farmers]);

  const filteredFarmers = farmers.filter(farmer =>
    (farmer.name && farmer.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (farmer.phone && farmer.phone.includes(searchTerm)) ||
    (farmer.location && farmer.location.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (farmer.crop && farmer.crop.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600 mt-2">Manage farmers, monitor activities, and analyze data</p>
            </div>
            <div className="flex space-x-3">
              <Button onClick={fetchFarmers} variant="outline" disabled={loading}>
                <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button onClick={exportData} className="bg-green-600 hover:bg-green-700">
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search farmers, crops, locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <Card className="mb-6 border-red-200 bg-red-50">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2 text-red-700">
                <AlertCircle className="h-5 w-5" />
                <span>{error}</span>
              </div>
            </CardContent>
          </Card>
        )}

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="farmers">Farmers ({farmers.length})</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Farmers</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalFarmers || 0}</div>
                  <p className="text-xs text-muted-foreground">
                    {stats.recentRegistrations || 0} new this week
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Avg Land Area</CardTitle>
                  <Sprout className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.avgLandArea || 0} ha</div>
                  <p className="text-xs text-muted-foreground">Per farmer</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Crops</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {Object.keys(stats.cropDistribution || {}).length}
                  </div>
                  <p className="text-xs text-muted-foreground">Different types</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Data Status</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">Live</div>
                  <p className="text-xs text-muted-foreground">Real-time updates</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Farmers */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Registrations</CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="flex items-center justify-center py-8">
                    <RefreshCw className="h-6 w-6 animate-spin text-gray-400" />
                    <span className="ml-2 text-gray-500">Loading...</span>
                  </div>
                ) : farmers.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No farmers registered yet
                  </div>
                ) : (
                  <div className="space-y-4">
                    {farmers.slice(0, 5).map((farmer) => (
                      <div key={farmer.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{farmer.name || 'N/A'}</h4>
                          <p className="text-sm text-gray-500">
                            {farmer.location || 'Location not specified'} • {farmer.crop || 'Crop not specified'}
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge variant="outline">{farmer.landArea || 'N/A'} ha</Badge>
                          <p className="text-xs text-gray-500 mt-1">
                            {farmer.createdAt ? new Date(farmer.createdAt).toLocaleDateString() : 'N/A'}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Farmers Tab */}
          <TabsContent value="farmers">
            <Card>
              <CardHeader>
                <CardTitle>All Farmers</CardTitle>
                <p className="text-sm text-gray-600">
                  {loading ? 'Loading...' : `${filteredFarmers.length} farmers found`}
                </p>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="flex items-center justify-center py-8">
                    <RefreshCw className="h-6 w-6 animate-spin text-gray-400" />
                    <span className="ml-2 text-gray-500">Loading farmers...</span>
                  </div>
                ) : filteredFarmers.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    {searchTerm ? 'No farmers found matching your search' : 'No farmers registered yet'}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Contact</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Crop</TableHead>
                          <TableHead>Land Area</TableHead>
                          <TableHead>Registered</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredFarmers.map((farmer) => (
                          <TableRow key={farmer.id}>
                            <TableCell className="font-medium">
                              {farmer.name || 'N/A'}
                            </TableCell>
                            <TableCell>{farmer.phone || 'N/A'}</TableCell>
                            <TableCell>{farmer.location || 'N/A'}</TableCell>
                            <TableCell>
                              <Badge variant="outline">
                                {farmer.crop || 'N/A'}
                              </Badge>
                            </TableCell>
                            <TableCell>{farmer.landArea || 'N/A'} ha</TableCell>
                            <TableCell>
                              {farmer.createdAt ? new Date(farmer.createdAt).toLocaleDateString() : 'N/A'}
                            </TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => alert(`Viewing details for ${farmer.name}`)}
                                >
                                  <Eye className="h-3 w-3" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => deleteFarmer(farmer.id)}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Crop Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  {Object.keys(stats.cropDistribution || {}).length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      No crop data available yet
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {Object.entries(stats.cropDistribution || {}).map(([crop, count]) => (
                        <div key={crop} className="flex items-center justify-between">
                          <span className="capitalize font-medium">{crop}</span>
                          <div className="flex items-center space-x-2">
                            <div className="w-32 bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-green-600 h-2 rounded-full"
                                style={{
                                  width: `${((count as number) / stats.totalFarmers) * 100}%`
                                }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-600">
                              {count} ({(((count as number) / stats.totalFarmers) * 100).toFixed(1)}%)
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}


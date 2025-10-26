import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { NewDashboard } from "./components/NewDashboard";
import { AboutUs } from "./components/AboutUs";
import { ContactUs } from "./components/ContactUs";
import { Feedback } from "./components/Feedback";
import { QnA } from "./components/QnA";
import { PesticideGuide } from "./components/PesticideGuide";
import { LocalStorageAdminPanel } from "./components/LocalStorageAdminPanel";
import { EnhancedFarmerLogin } from "./components/EnhancedFarmerLogin";
import { FarmerDetails, FarmerData } from "./components/FarmerDetails";
import { FarmDetails, FarmData } from "./components/FarmDetails";
import { FarmActivityTracking, ActivityRecord } from "./components/FarmActivityTracking";
import { FarmResourceManagement, ResourceRecord } from "./components/FarmResourceManagement";
import { FarmReport } from "./components/FarmReport";

type Page = "dashboard" | "about" | "contact" | "feedback" | "qna" | "pesticide-guide" | "admin" | "login" | "farmer" | "farm" | "activities" | "resources" | "report";

interface StoredFarmerData extends FarmerData {
  id: string;
  registrationDate: string;
}

interface StoredFarmData extends FarmData {
  farmerId: string;
  id: string;
}

interface StoredActivityRecord extends ActivityRecord {
  farmerId: string;
}

interface StoredResourceRecord extends ResourceRecord {
  farmerId: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");
  const [farmerData, setFarmerData] = useState<FarmerData | null>(null);
  const [farmData, setFarmData] = useState<FarmData | null>(null);
  const [activities, setActivities] = useState<ActivityRecord[]>([]);
  const [resources, setResources] = useState<ResourceRecord[]>([]);
  
  // Farmer login state
  const [isFarmerLoggedIn, setIsFarmerLoggedIn] = useState(false);
  
  // Admin state
  const [isAdmin, setIsAdmin] = useState(false);
  


  const handleLogin = () => {
    setCurrentPage("login");
  };

  const handleLoginSuccess = () => {
    setIsFarmerLoggedIn(true);
    setCurrentPage("farmer");
  };

  const handleFarmerLogout = () => {
    if (confirm("Are you sure you want to logout? Any unsaved data will be lost.")) {
      setIsFarmerLoggedIn(false);
      setFarmerData(null);
      setFarmData(null);
      setActivities([]);
      setResources([]);
      
      // Clear current user session
      localStorage.removeItem("currentFarmerEmail");
      localStorage.removeItem("currentFarmerName");
      
      setCurrentPage("dashboard");
    }
  };

  const handleFarmerDetailsNext = (data: FarmerData) => {
    setFarmerData(data);
    setCurrentPage("farm");
  };

  const handleFarmDetailsNext = (data: FarmData) => {
    setFarmData(data);
    setCurrentPage("activities");
  };

  const handleActivitiesNext = (data: ActivityRecord[]) => {
    setActivities(data);
    setCurrentPage("resources");
  };

  const handleResourcesNext = (data: ResourceRecord[]) => {
    setResources(data);
    setCurrentPage("report");
  };

  const handleRestart = () => {
    // Store completed data in admin database
    if (farmerData && farmData) {
      const farmerId = Date.now().toString();
      const farmId = Date.now().toString() + "_farm";
      
      // Get logged-in user info
      const currentEmail = localStorage.getItem("currentFarmerEmail") || "";
      const currentName = localStorage.getItem("currentFarmerName") || farmerData.name;
      
      const storedFarmer: StoredFarmerData = {
        ...farmerData,
        id: farmerId,
        registrationDate: new Date().toISOString()
      };
      
      const storedFarm: StoredFarmData = {
        ...farmData,
        farmerId: farmerId,
        id: farmId
      };
      
      const storedActivities: StoredActivityRecord[] = activities.map(activity => ({
        ...activity,
        farmerId: farmerId
      }));
      
      const storedResources: StoredResourceRecord[] = resources.map(resource => ({
        ...resource,
        farmerId: farmerId
      }));

      // Combine all farmer data for storage
      const farmerPayload = {
        id: farmerId,
        // Personal information
        name: storedFarmer.name,
        age: storedFarmer.age,
        gender: storedFarmer.gender,
        phone: storedFarmer.phone,
        address: storedFarmer.address,
        email: currentEmail,
        
        // Farm information
        crop: storedFarm.cropName,
        location: storedFarm.farmLocation,
        farmLocation: storedFarm.farmLocation,
        soilType: storedFarm.soilType,
        landArea: storedFarm.farmArea,
        farmArea: storedFarm.farmArea,
        dateOfSowing: storedFarm.dateOfSowing,
        expectedHarvestDate: storedFarm.expectedHarvestDate,
        irrigationType: storedFarm.irrigationType,
        farmingMethod: storedFarm.farmingMethod,
        
        // Activity and Resource data
        activities: storedActivities,
        resources: storedResources,
        
        // Metadata
        createdAt: storedFarmer.registrationDate,
        registrationDate: storedFarmer.registrationDate
      };

      // Save to localStorage
      try {
        const existingFarmers = JSON.parse(localStorage.getItem('adminFarmers') || '[]');
        existingFarmers.push(farmerPayload);
        localStorage.setItem('adminFarmers', JSON.stringify(existingFarmers));
        console.log('✅ Farmer data saved successfully!');
        console.log('   Farmer ID:', farmerId);
        console.log('   Name:', farmerPayload.name);
        console.log('   Crop:', farmerPayload.crop);
        console.log('   Location:', farmerPayload.location);
        console.log('📊 Data is now available in Admin Panel');
      } catch (error) {
        console.error('❌ Error saving farmer data:', error);
      }
    }
    
    setCurrentPage("dashboard");
    setFarmerData(null);
    setFarmData(null);
    setActivities([]);
    setResources([]);
  };

  const handleBack = (page: Page) => {
    setCurrentPage(page);
  };

  const handlePageChange = (page: string) => {
    setCurrentPage(page as Page);
  };

  const handleAdminLogin = () => {
    setIsAdmin(true);
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    setCurrentPage("dashboard");
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <NewDashboard onLogin={handleLogin} />;
      
      case "about":
        return <AboutUs />;
      
      case "contact":
        return <ContactUs />;
      
      case "feedback":
        return <Feedback />;
      
      case "qna":
        return <QnA />;
      
      case "pesticide-guide":
        return <PesticideGuide />;
      
      case "admin":
        if (!isAdmin) {
          setCurrentPage("dashboard");
          return <NewDashboard onLogin={handleLogin} />;
        }
        return <LocalStorageAdminPanel />;
      
      case "login":
        return (
          <EnhancedFarmerLogin 
            onLoginSuccess={handleLoginSuccess}
            onBack={() => handleBack("dashboard")}
          />
        );
      
      case "farmer":
        return (
          <FarmerDetails 
            onNext={handleFarmerDetailsNext}
            onBack={() => handleBack("dashboard")}
            onLogout={handleFarmerLogout}
            initialData={farmerData || undefined}
          />
        );
      
      case "farm":
        return (
          <FarmDetails 
            onNext={handleFarmDetailsNext}
            onBack={() => handleBack("farmer")}
            onLogout={handleFarmerLogout}
            initialData={farmData || undefined}
          />
        );
      
      case "activities":
        return (
          <FarmActivityTracking 
            onNext={handleActivitiesNext}
            onBack={() => handleBack("farm")}
            onLogout={handleFarmerLogout}
            initialData={activities}
          />
        );
      
      case "resources":
        return (
          <FarmResourceManagement 
            onNext={handleResourcesNext}
            onBack={() => handleBack("activities")}
            onLogout={handleFarmerLogout}
            initialData={resources}
          />
        );
      
      case "report":
        return (
          <FarmReport 
            farmerData={farmerData!}
            farmData={farmData!}
            activities={activities}
            resources={resources}
            onBack={() => handleBack("resources")}
            onRestart={handleRestart}
          />
        );
      
      default:
        return <NewDashboard onLogin={handleLogin} />;
    }
  };

  const showNavbar = ["dashboard", "about", "contact", "feedback", "qna", "pesticide-guide", "admin"].includes(currentPage);

  return (
    <div className="min-h-screen bg-background">
      {showNavbar && (
        <Navbar
          currentPage={currentPage}
          onPageChange={handlePageChange}
          isAdmin={isAdmin}
          onAdminLogin={handleAdminLogin}
          onAdminLogout={handleAdminLogout}
        />
      )}
      {renderCurrentPage()}
    </div>
  );
}
import { useState } from "react";
import { Button } from "./ui/button";
import { 
  Home, 
  Info, 
  Phone, 
  Settings, 
  LogOut,
  MessageSquare,
  HelpCircle,
  Bug
} from "lucide-react";
import agroLogo from "figma:asset/0173d026294c8c99bf47c001ba1aab44708a122a.png";

interface NavbarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  isAdmin: boolean;
  onAdminLogin: () => void;
  onAdminLogout: () => void;
}

export function Navbar({ 
  currentPage, 
  onPageChange, 
  isAdmin, 
  onAdminLogin, 
  onAdminLogout
}: NavbarProps) {
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");

  const handleAdminLogin = () => {
    if (adminPassword === "admin123") {
      onAdminLogin();
      setShowAdminLogin(false);
      setAdminPassword("");
    } else {
      alert("Invalid admin password!");
    }
  };



  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img 
              src={agroLogo} 
              alt="Agro Tracker Logo" 
              className="h-10 w-10 rounded-full cursor-pointer"
              onClick={() => onPageChange("dashboard")}
            />
            <h1 
              className="text-xl font-semibold text-green-800 cursor-pointer"
              onClick={() => onPageChange("dashboard")}
            >
              AgroTracker
            </h1>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => onPageChange("dashboard")}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                currentPage === "dashboard" 
                  ? "bg-green-100 text-green-700" 
                  : "text-gray-600 hover:text-green-600"
              }`}
            >
              <Home className="h-4 w-4" />
              <span>Home</span>
            </button>
            
            <button
              onClick={() => onPageChange("about")}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                currentPage === "about" 
                  ? "bg-green-100 text-green-700" 
                  : "text-gray-600 hover:text-green-600"
              }`}
            >
              <Info className="h-4 w-4" />
              <span>About Us</span>
            </button>
            
            <button
              onClick={() => onPageChange("contact")}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                currentPage === "contact" 
                  ? "bg-green-100 text-green-700" 
                  : "text-gray-600 hover:text-green-600"
              }`}
            >
              <Phone className="h-4 w-4" />
              <span>Contact Us</span>
            </button>
            
            <button
              onClick={() => onPageChange("feedback")}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                currentPage === "feedback" 
                  ? "bg-green-100 text-green-700" 
                  : "text-gray-600 hover:text-green-600"
              }`}
            >
              <MessageSquare className="h-4 w-4" />
              <span>Feedback</span>
            </button>
            
            <button
              onClick={() => onPageChange("qna")}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                currentPage === "qna" 
                  ? "bg-green-100 text-green-700" 
                  : "text-gray-600 hover:text-green-600"
              }`}
            >
              <HelpCircle className="h-4 w-4" />
              <span>Q&A</span>
            </button>
            
            <button
              onClick={() => onPageChange("pesticide-guide")}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                currentPage === "pesticide-guide" 
                  ? "bg-green-100 text-green-700" 
                  : "text-gray-600 hover:text-green-600"
              }`}
            >
              <Bug className="h-4 w-4" />
              <span>Pesticide Guide</span>
            </button>
          </div>

          {/* Right Side - Admin */}
          <div className="flex items-center space-x-4">

            {/* Admin Section */}
            {isAdmin ? (
              <div className="flex items-center space-x-2">
                <Button
                  onClick={() => onPageChange("admin")}
                  className={`flex items-center space-x-2 ${
                    currentPage === "admin" 
                      ? "bg-blue-600 hover:bg-blue-700" 
                      : "bg-blue-500 hover:bg-blue-600"
                  }`}
                >
                  <Settings className="h-4 w-4" />
                  <span>Admin Panel</span>
                </Button>
                <Button
                  onClick={onAdminLogout}
                  variant="outline"
                  size="sm"
                  className="text-red-600 hover:text-red-700"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                {showAdminLogin ? (
                  <div className="flex items-center space-x-2">
                    <input
                      type="password"
                      placeholder="Admin password"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      className="px-3 py-1 border rounded text-sm"
                      onKeyPress={(e) => e.key === "Enter" && handleAdminLogin()}
                    />
                    <Button onClick={handleAdminLogin} size="sm">
                      Login
                    </Button>
                    <Button 
                      onClick={() => {
                        setShowAdminLogin(false);
                        setAdminPassword("");
                      }} 
                      variant="outline" 
                      size="sm"
                    >
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <Button
                    onClick={() => setShowAdminLogin(true)}
                    variant="outline"
                    size="sm"
                    className="text-blue-600 hover:text-blue-700"
                  >
                    <Settings className="h-4 w-4 mr-1" />
                    Admin
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden py-3 border-t">
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => onPageChange("dashboard")}
              className={`flex flex-col items-center space-y-1 px-2 py-2 rounded-md ${
                currentPage === "dashboard" ? "text-green-700" : "text-gray-600"
              }`}
            >
              <Home className="h-4 w-4" />
              <span className="text-xs">Home</span>
            </button>
            
            <button
              onClick={() => onPageChange("about")}
              className={`flex flex-col items-center space-y-1 px-2 py-2 rounded-md ${
                currentPage === "about" ? "text-green-700" : "text-gray-600"
              }`}
            >
              <Info className="h-4 w-4" />
              <span className="text-xs">About</span>
            </button>
            
            <button
              onClick={() => onPageChange("contact")}
              className={`flex flex-col items-center space-y-1 px-2 py-2 rounded-md ${
                currentPage === "contact" ? "text-green-700" : "text-gray-600"
              }`}
            >
              <Phone className="h-4 w-4" />
              <span className="text-xs">Contact</span>
            </button>
            
            <button
              onClick={() => onPageChange("feedback")}
              className={`flex flex-col items-center space-y-1 px-2 py-2 rounded-md ${
                currentPage === "feedback" ? "text-green-700" : "text-gray-600"
              }`}
            >
              <MessageSquare className="h-4 w-4" />
              <span className="text-xs">Feedback</span>
            </button>
            
            <button
              onClick={() => onPageChange("qna")}
              className={`flex flex-col items-center space-y-1 px-2 py-2 rounded-md ${
                currentPage === "qna" ? "text-green-700" : "text-gray-600"
              }`}
            >
              <HelpCircle className="h-4 w-4" />
              <span className="text-xs">Q&A</span>
            </button>
            
            <button
              onClick={() => onPageChange("pesticide-guide")}
              className={`flex flex-col items-center space-y-1 px-2 py-2 rounded-md ${
                currentPage === "pesticide-guide" ? "text-green-700" : "text-gray-600"
              }`}
            >
              <Bug className="h-4 w-4" />
              <span className="text-xs">Pesticide</span>
            </button>

            {isAdmin && (
              <button
                onClick={() => onPageChange("admin")}
                className={`flex flex-col items-center space-y-1 px-2 py-2 rounded-md ${
                  currentPage === "admin" ? "text-blue-700" : "text-blue-600"
                }`}
              >
                <Settings className="h-4 w-4" />
                <span className="text-xs">Admin</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
import { Button } from "./ui/button";
import { Menu, User } from "lucide-react";
import agroLogo from "figma:asset/0173d026294c8c99bf47c001ba1aab44708a122a.png";

interface HeaderProps {
  currentStep: string;
  onStepChange: (step: string) => void;
  isLoggedIn: boolean;
  onLogout: () => void;
}

export function Header({ currentStep, onStepChange, isLoggedIn, onLogout }: HeaderProps) {
  return (
    <header className="bg-white border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img 
            src={agroLogo} 
            alt="Agro Tracker Logo" 
            className="h-10 w-10 rounded-full"
          />
          <h1 className="text-xl font-semibold text-foreground">AgroTracker</h1>
        </div>

        {isLoggedIn && (
          <nav className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => onStepChange("dashboard")}
              className={`px-3 py-2 rounded-md transition-colors ${
                currentStep === "dashboard" 
                  ? "bg-green-100 text-green-700" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => onStepChange("activities")}
              className={`px-3 py-2 rounded-md transition-colors ${
                currentStep === "activities" 
                  ? "bg-green-100 text-green-700" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Activities
            </button>
            <button
              onClick={() => onStepChange("monitoring")}
              className={`px-3 py-2 rounded-md transition-colors ${
                currentStep === "monitoring" 
                  ? "bg-green-100 text-green-700" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monitoring
            </button>
            <button
              onClick={() => onStepChange("resources")}
              className={`px-3 py-2 rounded-md transition-colors ${
                currentStep === "resources" 
                  ? "bg-green-100 text-green-700" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Resources
            </button>
            <button
              onClick={() => onStepChange("reports")}
              className={`px-3 py-2 rounded-md transition-colors ${
                currentStep === "reports" 
                  ? "bg-green-100 text-green-700" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Reports
            </button>
          </nav>
        )}

        <div className="flex items-center space-x-3">
          {isLoggedIn ? (
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <div className="bg-green-100 rounded-full p-2">
                  <User className="h-4 w-4 text-green-600" />
                </div>
                <span className="hidden md:block text-sm text-muted-foreground">John Farmer</span>
              </div>
              <Button onClick={onLogout} variant="outline" size="sm">
                Logout
              </Button>
            </div>
          ) : (
            <Button onClick={() => onStepChange("login")} className="bg-green-600 hover:bg-green-700">
              Get Started
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
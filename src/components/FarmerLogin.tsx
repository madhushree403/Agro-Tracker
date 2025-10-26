import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Alert, AlertDescription } from "./ui/alert";
import { LogIn, UserPlus, ArrowLeft } from "lucide-react";
import agroLogo from "figma:asset/0173d026294c8c99bf47c001ba1aab44708a122a.png";

interface FarmerLoginProps {
  onLoginSuccess: () => void;
  onBack: () => void;
}

export function FarmerLogin({ onLoginSuccess, onBack }: FarmerLoginProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [errors, setErrors] = useState<any>({});
  const [successMessage, setSuccessMessage] = useState("");

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    if (errors[field]) {
      setErrors((prev: any) => ({
        ...prev,
        [field]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors: any = {};
    
    if (!isLogin && !formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = "Please enter a valid email address";
      }
    }
    
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    
    if (!isLogin) {
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = "Please confirm your password";
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      if (isLogin) {
        // For login, check if user exists (localStorage for quick validation)
        const users = JSON.parse(localStorage.getItem("farmerUsers") || "[]");
        const user = users.find(
          (u: any) => u.email === formData.email && u.password === formData.password
        );
        
        if (user) {
          // Store current logged-in user info
          localStorage.setItem("currentFarmerEmail", formData.email);
          localStorage.setItem("currentFarmerName", user.name);
          
          setSuccessMessage("Login successful! Redirecting...");
          setTimeout(() => {
            onLoginSuccess();
          }, 1000);
        } else {
          setErrors({ email: "Invalid email or password" });
        }
      } else {
        // For registration, save user
        const users = JSON.parse(localStorage.getItem("farmerUsers") || "[]");
        const existingUser = users.find((u: any) => u.email === formData.email);
        
        if (existingUser) {
          setErrors({ email: "Email already registered" });
        } else {
          const newUser = {
            name: formData.name,
            email: formData.email,
            password: formData.password,
            registeredAt: new Date().toISOString()
          };
          
          users.push(newUser);
          localStorage.setItem("farmerUsers", JSON.stringify(users));
          
          // Store current logged-in user info
          localStorage.setItem("currentFarmerEmail", formData.email);
          localStorage.setItem("currentFarmerName", formData.name);
          
          setSuccessMessage("Registration successful! Redirecting...");
          setTimeout(() => {
            onLoginSuccess();
          }, 1000);
        }
      }
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    });
    setErrors({});
    setSuccessMessage("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-4 hover:bg-green-200"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Button>

        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <img 
              src={agroLogo} 
              alt="Agro Tracker Logo" 
              className="h-24 w-24 rounded-full shadow-lg"
            />
          </div>
          <h1 className="text-3xl text-green-800 mb-2">
            Agro Tracker
          </h1>
          <p className="text-gray-600">
            {isLogin ? "Login to your account" : "Create a new account"}
          </p>
        </div>

        {/* Login/Register Card */}
        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center justify-center space-x-2 text-green-800">
              {isLogin ? (
                <>
                  <LogIn className="h-5 w-5" />
                  <span>Farmer Login</span>
                </>
              ) : (
                <>
                  <UserPlus className="h-5 w-5" />
                  <span>Farmer Registration</span>
                </>
              )}
            </CardTitle>
            <CardDescription className="text-center">
              {isLogin 
                ? "Enter your credentials to access your farm dashboard"
                : "Register to start tracking your farming activities"
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            {successMessage && (
              <Alert className="mb-4 bg-green-50 border-green-200">
                <AlertDescription className="text-green-800">
                  {successMessage}
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Enter your full name"
                    className={errors.name ? "border-red-500" : ""}
                  />
                  {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="Enter your email"
                  className={errors.email ? "border-red-500" : ""}
                />
                {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password *</Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  placeholder="Enter your password"
                  className={errors.password ? "border-red-500" : ""}
                />
                {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
              </div>

              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password *</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                    placeholder="Confirm your password"
                    className={errors.confirmPassword ? "border-red-500" : ""}
                  />
                  {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword}</p>}
                </div>
              )}

              <Button 
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700"
              >
                {isLogin ? "Login" : "Register"}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600 text-sm">
                {isLogin ? "Don't have an account?" : "Already have an account?"}
              </p>
              <Button
                type="button"
                variant="link"
                onClick={toggleMode}
                className="text-green-600 hover:text-green-700"
              >
                {isLogin ? "Create an account" : "Login here"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Helper Text */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Secure your farm data with Agro Tracker</p>
        </div>
      </div>
    </div>
  );
}

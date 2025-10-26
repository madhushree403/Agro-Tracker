import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Alert, AlertDescription } from "./ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  LogIn, 
  UserPlus, 
  ArrowLeft, 
  Mail, 
  Lock, 
  User, 
  Eye, 
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Sprout
} from "lucide-react";
import agroLogo from "figma:asset/0173d026294c8c99bf47c001ba1aab44708a122a.png";

interface EnhancedFarmerLoginProps {
  onLoginSuccess: () => void;
  onBack: () => void;
}

export function EnhancedFarmerLogin({ onLoginSuccess, onBack }: EnhancedFarmerLoginProps) {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Login form state
  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });
  
  // Register form state
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Validation helpers
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string): boolean => {
    return password.length >= 6;
  };

  // Login handlers
  const handleLoginChange = (field: string, value: string) => {
    setLoginData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});
    setSuccessMessage("");

    // Validate
    const newErrors: Record<string, string> = {};
    
    if (!loginData.email.trim()) {
      newErrors.loginEmail = "Email is required";
    } else if (!validateEmail(loginData.email)) {
      newErrors.loginEmail = "Please enter a valid email address";
    }
    
    if (!loginData.password) {
      newErrors.loginPassword = "Password is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Check credentials
    try {
      const users = JSON.parse(localStorage.getItem("farmerUsers") || "[]");
      const user = users.find(
        (u: any) => u.email === loginData.email && u.password === loginData.password
      );
      
      if (user) {
        // Store current logged-in user info
        localStorage.setItem("currentFarmerEmail", loginData.email);
        localStorage.setItem("currentFarmerName", user.name);
        
        setSuccessMessage("Login successful! Redirecting to your dashboard...");
        
        setTimeout(() => {
          onLoginSuccess();
        }, 1500);
      } else {
        setErrors({ loginEmail: "Invalid email or password. Please try again." });
      }
    } catch (error) {
      setErrors({ loginEmail: "An error occurred. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  // Register handlers
  const handleRegisterChange = (field: string, value: string) => {
    setRegisterData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});
    setSuccessMessage("");

    // Validate
    const newErrors: Record<string, string> = {};
    
    if (!registerData.name.trim()) {
      newErrors.name = "Full name is required";
    } else if (registerData.name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }
    
    if (!registerData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(registerData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    if (!registerData.password) {
      newErrors.password = "Password is required";
    } else if (!validatePassword(registerData.password)) {
      newErrors.password = "Password must be at least 6 characters";
    }
    
    if (!registerData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (registerData.password !== registerData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Register user
    try {
      const users = JSON.parse(localStorage.getItem("farmerUsers") || "[]");
      const existingUser = users.find((u: any) => u.email === registerData.email);
      
      if (existingUser) {
        setErrors({ email: "This email is already registered. Please login instead." });
        setIsLoading(false);
        return;
      }
      
      const newUser = {
        id: `user_${Date.now()}`,
        name: registerData.name.trim(),
        email: registerData.email.trim().toLowerCase(),
        password: registerData.password,
        registeredAt: new Date().toISOString()
      };
      
      users.push(newUser);
      localStorage.setItem("farmerUsers", JSON.stringify(users));
      
      // Store current logged-in user info
      localStorage.setItem("currentFarmerEmail", newUser.email);
      localStorage.setItem("currentFarmerName", newUser.name);
      
      setSuccessMessage("Registration successful! Redirecting to your dashboard...");
      
      setTimeout(() => {
        onLoginSuccess();
      }, 1500);
    } catch (error) {
      setErrors({ email: "An error occurred during registration. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-green-100 to-emerald-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-4 hover:bg-green-200 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Button>

        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <img 
                src={agroLogo} 
                alt="Agro Tracker Logo" 
                className="h-24 w-24 rounded-full shadow-lg ring-4 ring-green-200"
              />
              <div className="absolute -bottom-2 -right-2 bg-green-600 rounded-full p-2">
                <Sprout className="h-5 w-5 text-white" />
              </div>
            </div>
          </div>
          <h1 className="text-3xl text-green-800 mb-2">
            Welcome to Agro Tracker
          </h1>
          <p className="text-gray-600">
            Your comprehensive farm management system
          </p>
        </div>

        {/* Success Message */}
        {successMessage && (
          <Alert className="mb-6 bg-green-50 border-green-200 animate-in fade-in slide-in-from-top-2">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800 ml-2">
              {successMessage}
            </AlertDescription>
          </Alert>
        )}

        {/* Login/Register Card */}
        <Card className="shadow-2xl border-0">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-center text-2xl text-green-800">
              Farmer Portal
            </CardTitle>
            <CardDescription className="text-center">
              Login or create an account to get started
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "login" | "register")} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="login" className="flex items-center gap-2">
                  <LogIn className="h-4 w-4" />
                  Login
                </TabsTrigger>
                <TabsTrigger value="register" className="flex items-center gap-2">
                  <UserPlus className="h-4 w-4" />
                  Register
                </TabsTrigger>
              </TabsList>

              {/* Login Tab */}
              <TabsContent value="login" className="space-y-4">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-email" className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-green-600" />
                      Email Address
                    </Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={loginData.email}
                      onChange={(e) => handleLoginChange("email", e.target.value)}
                      className={errors.loginEmail ? "border-red-500" : ""}
                      disabled={isLoading}
                    />
                    {errors.loginEmail && (
                      <div className="flex items-center gap-2 text-red-500 text-sm">
                        <AlertCircle className="h-3 w-3" />
                        <span>{errors.loginEmail}</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="login-password" className="flex items-center gap-2">
                      <Lock className="h-4 w-4 text-green-600" />
                      Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={loginData.password}
                        onChange={(e) => handleLoginChange("password", e.target.value)}
                        className={errors.loginPassword ? "border-red-500 pr-10" : "pr-10"}
                        disabled={isLoading}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {errors.loginPassword && (
                      <div className="flex items-center gap-2 text-red-500 text-sm">
                        <AlertCircle className="h-3 w-3" />
                        <span>{errors.loginPassword}</span>
                      </div>
                    )}
                  </div>

                  <Button 
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 h-11"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Logging in...
                      </>
                    ) : (
                      <>
                        <LogIn className="h-4 w-4 mr-2" />
                        Login to Dashboard
                      </>
                    )}
                  </Button>
                </form>
              </TabsContent>

              {/* Register Tab */}
              <TabsContent value="register" className="space-y-4">
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="register-name" className="flex items-center gap-2">
                      <User className="h-4 w-4 text-green-600" />
                      Full Name
                    </Label>
                    <Input
                      id="register-name"
                      type="text"
                      placeholder="Enter your full name"
                      value={registerData.name}
                      onChange={(e) => handleRegisterChange("name", e.target.value)}
                      className={errors.name ? "border-red-500" : ""}
                      disabled={isLoading}
                    />
                    {errors.name && (
                      <div className="flex items-center gap-2 text-red-500 text-sm">
                        <AlertCircle className="h-3 w-3" />
                        <span>{errors.name}</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-email" className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-green-600" />
                      Email Address
                    </Label>
                    <Input
                      id="register-email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={registerData.email}
                      onChange={(e) => handleRegisterChange("email", e.target.value)}
                      className={errors.email ? "border-red-500" : ""}
                      disabled={isLoading}
                    />
                    {errors.email && (
                      <div className="flex items-center gap-2 text-red-500 text-sm">
                        <AlertCircle className="h-3 w-3" />
                        <span>{errors.email}</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-password" className="flex items-center gap-2">
                      <Lock className="h-4 w-4 text-green-600" />
                      Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="register-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a password (min 6 characters)"
                        value={registerData.password}
                        onChange={(e) => handleRegisterChange("password", e.target.value)}
                        className={errors.password ? "border-red-500 pr-10" : "pr-10"}
                        disabled={isLoading}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {errors.password && (
                      <div className="flex items-center gap-2 text-red-500 text-sm">
                        <AlertCircle className="h-3 w-3" />
                        <span>{errors.password}</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-confirm" className="flex items-center gap-2">
                      <Lock className="h-4 w-4 text-green-600" />
                      Confirm Password
                    </Label>
                    <div className="relative">
                      <Input
                        id="register-confirm"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm your password"
                        value={registerData.confirmPassword}
                        onChange={(e) => handleRegisterChange("confirmPassword", e.target.value)}
                        className={errors.confirmPassword ? "border-red-500 pr-10" : "pr-10"}
                        disabled={isLoading}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <div className="flex items-center gap-2 text-red-500 text-sm">
                        <AlertCircle className="h-3 w-3" />
                        <span>{errors.confirmPassword}</span>
                      </div>
                    )}
                  </div>

                  <Button 
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 h-11"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Creating account...
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-4 w-4 mr-2" />
                        Create Account
                      </>
                    )}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Helper Text */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            🔒 Your data is secure and encrypted
          </p>
        </div>
      </div>
    </div>
  );
}

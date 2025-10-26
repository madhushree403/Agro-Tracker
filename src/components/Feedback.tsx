import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { 
  MessageSquare, 
  Send, 
  CheckCircle, 
  Star,
  ThumbsUp,
  AlertCircle,
  Lightbulb
} from "lucide-react";
import agroLogo from "figma:asset/0173d026294c8c99bf47c001ba1aab44708a122a.png";

export function Feedback() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedbackType: "",
    rating: "",
    subject: "",
    message: "",
    suggestion: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<any>({});

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev: any) => ({
        ...prev,
        [field]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors: any = {};
    
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.feedbackType) newErrors.feedbackType = "Feedback type is required";
    if (!formData.rating) newErrors.rating = "Rating is required";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Simulate form submission
      setIsSubmitted(true);
      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: "",
          email: "",
          feedbackType: "",
          rating: "",
          subject: "",
          message: "",
          suggestion: ""
        });
      }, 3000);
    }
  };

  const feedbackTypes = [
    { value: "compliment", label: "Compliment", icon: <ThumbsUp className="h-4 w-4" />, color: "bg-green-100 text-green-700" },
    { value: "suggestion", label: "Suggestion", icon: <Lightbulb className="h-4 w-4" />, color: "bg-blue-100 text-blue-700" },
    { value: "complaint", label: "Complaint", icon: <AlertCircle className="h-4 w-4" />, color: "bg-red-100 text-red-700" },
    { value: "general", label: "General Feedback", icon: <MessageSquare className="h-4 w-4" />, color: "bg-gray-100 text-gray-700" }
  ];

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`h-5 w-5 ${
          index < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <img 
              src={agroLogo} 
              alt="Agro Tracker Logo" 
              className="h-20 w-20 rounded-full shadow-lg"
            />
          </div>
          <h1 className="text-4xl md:text-5xl mb-6 text-green-800">
            Your Feedback Matters
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Help us improve AgroTracker by sharing your experience, suggestions, 
            and feedback. Your input helps us serve farmers better.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Feedback Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageSquare className="h-6 w-6 text-green-600" />
                  <span>Share Your Feedback</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isSubmitted ? (
                  <div className="text-center py-8">
                    <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                    <h3 className="text-xl font-medium text-green-800 mb-2">
                      Thank You for Your Feedback!
                    </h3>
                    <p className="text-gray-600">
                      We appreciate your input and will use it to improve our services.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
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
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="feedbackType">Feedback Type *</Label>
                        <Select onValueChange={(value) => handleInputChange("feedbackType", value)} value={formData.feedbackType}>
                          <SelectTrigger className={errors.feedbackType ? "border-red-500" : ""}>
                            <SelectValue placeholder="Select feedback type" />
                          </SelectTrigger>
                          <SelectContent>
                            {feedbackTypes.map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                <div className="flex items-center space-x-2">
                                  {type.icon}
                                  <span>{type.label}</span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.feedbackType && <p className="text-red-500 text-sm">{errors.feedbackType}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="rating">Overall Rating *</Label>
                        <Select onValueChange={(value) => handleInputChange("rating", value)} value={formData.rating}>
                          <SelectTrigger className={errors.rating ? "border-red-500" : ""}>
                            <SelectValue placeholder="Rate your experience" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="5">
                              <div className="flex items-center space-x-2">
                                <div className="flex">{renderStars(5)}</div>
                                <span>Excellent</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="4">
                              <div className="flex items-center space-x-2">
                                <div className="flex">{renderStars(4)}</div>
                                <span>Good</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="3">
                              <div className="flex items-center space-x-2">
                                <div className="flex">{renderStars(3)}</div>
                                <span>Average</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="2">
                              <div className="flex items-center space-x-2">
                                <div className="flex">{renderStars(2)}</div>
                                <span>Poor</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="1">
                              <div className="flex items-center space-x-2">
                                <div className="flex">{renderStars(1)}</div>
                                <span>Very Poor</span>
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.rating && <p className="text-red-500 text-sm">{errors.rating}</p>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <Input
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => handleInputChange("subject", e.target.value)}
                        placeholder="Brief summary of your feedback"
                        className={errors.subject ? "border-red-500" : ""}
                      />
                      {errors.subject && <p className="text-red-500 text-sm">{errors.subject}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Detailed Feedback *</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        placeholder="Please share your detailed feedback..."
                        rows={4}
                        className={errors.message ? "border-red-500" : ""}
                      />
                      {errors.message && <p className="text-red-500 text-sm">{errors.message}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="suggestion">Suggestions for Improvement (Optional)</Label>
                      <Textarea
                        id="suggestion"
                        value={formData.suggestion}
                        onChange={(e) => handleInputChange("suggestion", e.target.value)}
                        placeholder="Any suggestions to make AgroTracker better?"
                        rows={3}
                      />
                    </div>

                    <Button 
                      type="submit"
                      className="w-full bg-green-600 hover:bg-green-700 flex items-center justify-center space-x-2"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit Feedback</span>
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-green-800">Why Your Feedback Matters</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="bg-green-100 rounded-full p-2 mt-1">
                      <Lightbulb className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">Improve Features</h4>
                      <p className="text-sm text-gray-600">Your input helps us enhance existing features and add new ones.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="bg-blue-100 rounded-full p-2 mt-1">
                      <ThumbsUp className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">Better User Experience</h4>
                      <p className="text-sm text-gray-600">We use your feedback to make the platform more user-friendly.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="bg-purple-100 rounded-full p-2 mt-1">
                      <MessageSquare className="h-4 w-4 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-medium">Community Building</h4>
                      <p className="text-sm text-gray-600">Your feedback helps build a better farming community.</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-blue-800">Feedback Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {feedbackTypes.map((type, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <Badge className={type.color}>
                        {type.icon}
                      </Badge>
                      <span className="text-sm">{type.label}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
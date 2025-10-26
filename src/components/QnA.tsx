import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { 
  HelpCircle, 
  Send, 
  Lightbulb,
  Sprout,
  Droplets,
  Bug,
  Zap,
  Cloud,
  CheckCircle
} from "lucide-react";
import agroLogo from "figma:asset/0173d026294c8c99bf47c001ba1aab44708a122a.png";

interface QnAItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  isUserSubmitted?: boolean;
}

export function QnA() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "",
    question: "",
    description: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<any>({});

  const categories = [
    { value: "crop-management", label: "Crop Management", icon: <Sprout className="h-4 w-4" />, color: "bg-green-100 text-green-700" },
    { value: "irrigation", label: "Irrigation", icon: <Droplets className="h-4 w-4" />, color: "bg-blue-100 text-blue-700" },
    { value: "pest-control", label: "Pest Control", icon: <Bug className="h-4 w-4" />, color: "bg-red-100 text-red-700" },
    { value: "fertilizers", label: "Fertilizers", icon: <Zap className="h-4 w-4" />, color: "bg-yellow-100 text-yellow-700" },
    { value: "weather", label: "Weather", icon: <Cloud className="h-4 w-4" />, color: "bg-purple-100 text-purple-700" },
    { value: "general", label: "General", icon: <HelpCircle className="h-4 w-4" />, color: "bg-gray-100 text-gray-700" }
  ];

  // Frequently Asked Questions - Static list
  const frequentlyAskedQuestions: QnAItem[] = [
    {
      id: "1",
      category: "crop-management",
      question: "What is the best time to plant wheat?",
      answer: "The best time to plant wheat is during the rabi season, typically from November to December. The ideal temperature for wheat germination is 10-15°C. Ensure proper soil preparation and adequate moisture before sowing."
    },
    {
      id: "2",
      category: "irrigation",
      question: "How often should I water my crops?",
      answer: "Watering frequency depends on crop type, soil condition, and weather. Generally, most crops need water when the top 2-3 inches of soil feel dry. Use the finger test or install soil moisture sensors for accurate monitoring."
    },
    {
      id: "3",
      category: "pest-control",
      question: "How can I identify pest attacks early?",
      answer: "Regular field inspection is key. Look for: yellowing leaves, holes in leaves, stunted growth, white/black spots, and presence of insects. Check plants early morning or evening when pests are most active."
    },
    {
      id: "4",
      category: "fertilizers",
      question: "What is NPK ratio and how to choose it?",
      answer: "NPK stands for Nitrogen (N), Phosphorus (P), and Potassium (K). The ratio depends on crop type and growth stage. For example, 10-26-26 is good for cereals, while 19-19-19 is suitable for vegetables. Soil testing helps determine exact requirements."
    },
    {
      id: "5",
      category: "weather",
      question: "How does weather affect crop yield?",
      answer: "Weather significantly impacts crop yield. Temperature affects growth rate, rainfall influences water availability, humidity affects disease development, and wind can cause physical damage. Monitor weather forecasts and adjust farming practices accordingly."
    },
    {
      id: "6",
      category: "crop-management",
      question: "What are the signs of nutrient deficiency?",
      answer: "Common signs include: Nitrogen deficiency - yellowing of older leaves, Phosphorus deficiency - purple/red coloring, Potassium deficiency - brown edges on leaves, Iron deficiency - yellowing between leaf veins. Conduct soil tests for accurate diagnosis."
    },
    {
      id: "7",
      category: "irrigation",
      question: "What is drip irrigation and its benefits?",
      answer: "Drip irrigation delivers water directly to plant roots through a network of tubes and emitters. Benefits include: 30-50% water savings, reduced weed growth, lower labor costs, uniform water distribution, and reduced disease risk."
    },
    {
      id: "8",
      category: "general",
      question: "How to improve soil health naturally?",
      answer: "Natural methods to improve soil health: Add organic compost, practice crop rotation, use cover crops, avoid over-tilling, maintain proper pH levels (6.0-7.5), and encourage beneficial microorganisms through organic matter addition."
    },
    {
      id: "9",
      category: "pest-control",
      question: "What is integrated pest management (IPM)?",
      answer: "IPM is a holistic approach to pest control that combines multiple strategies: biological control (using natural predators), cultural practices (crop rotation, resistant varieties), mechanical methods (traps, barriers), and judicious use of chemical pesticides only when necessary. This approach minimizes environmental impact while maintaining crop health."
    },
    {
      id: "10",
      category: "crop-management",
      question: "How to choose the right crop variety for my region?",
      answer: "Consider these factors: local climate conditions, soil type, water availability, market demand, and your farming experience. Consult with local agricultural extension offices, talk to experienced farmers in your area, and start with proven varieties before experimenting with new ones."
    },
    {
      id: "11",
      category: "fertilizers",
      question: "When is the best time to apply fertilizers?",
      answer: "Timing depends on crop growth stages. Generally, apply base fertilizers before planting, nitrogen during active growth phases, and phosphorus/potassium at specific growth stages. Avoid fertilizing during extreme weather or when soil is very dry or waterlogged. Split applications are often more effective than single large doses."
    },
    {
      id: "12",
      category: "general",
      question: "How can I keep accurate farm records?",
      answer: "Maintain records of: planting dates, crop varieties, fertilizer applications, pesticide usage, irrigation schedules, labor costs, harvest yields, and weather observations. Use digital tools like Agro Tracker or maintain a physical logbook. Good record-keeping helps in planning, analyzing profitability, and making informed decisions."
    }
  ];

  const [qnaData, setQnaData] = useState<QnAItem[]>(frequentlyAskedQuestions);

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
    
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.category) newErrors.category = "Category is required";
    if (!formData.question.trim()) newErrors.question = "Question is required";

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
      // Generate AI-like response based on category and question
      const aiAnswer = generateAIAnswer(formData.category, formData.question);
      
      const newQnA: QnAItem = {
        id: Date.now().toString(),
        category: formData.category,
        question: formData.question,
        answer: aiAnswer,
        isUserSubmitted: true
      };
      
      setQnaData(prev => [newQnA, ...prev]);
      setIsSubmitted(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: "",
          email: "",
          category: "",
          question: "",
          description: ""
        });
      }, 3000);
    }
  };

  const generateAIAnswer = (category: string, question: string) => {
    const responses: { [key: string]: string[] } = {
      "crop-management": [
        "For optimal crop management, consider factors like soil type, climate, and crop variety. Regular monitoring and timely interventions are crucial for healthy crop growth.",
        "Proper crop management involves selecting appropriate varieties, maintaining soil health, following proper spacing, and implementing integrated pest management practices.",
        "Focus on soil preparation, seed selection, proper planting techniques, and regular field monitoring for successful crop management."
      ],
      "irrigation": [
        "Efficient irrigation depends on crop water requirements, soil type, and weather conditions. Consider drip or sprinkler irrigation for water conservation.",
        "Monitor soil moisture levels regularly and irrigate based on crop needs rather than fixed schedules. Early morning irrigation is generally most effective.",
        "Use water-efficient irrigation methods and consider factors like evapotranspiration rates and soil water holding capacity."
      ],
      "pest-control": [
        "Implement integrated pest management (IPM) combining biological, cultural, and chemical controls. Regular scouting helps in early detection.",
        "Use beneficial insects, crop rotation, and resistant varieties as primary defenses. Apply pesticides only when threshold levels are exceeded.",
        "Identify the specific pest correctly before treatment. Consider biological controls and targeted pesticides for effective management."
      ],
      "fertilizers": [
        "Base fertilizer application on soil test results and crop requirements. Follow the 4R principle: Right source, Right rate, Right time, Right place.",
        "Consider both macro and micronutrients for balanced plant nutrition. Organic and inorganic fertilizers can be used in combination.",
        "Apply fertilizers based on crop growth stages and nutrient uptake patterns for maximum efficiency and minimal environmental impact."
      ],
      "weather": [
        "Monitor weather forecasts regularly and adjust farming activities accordingly. Weather significantly impacts crop growth and pest development.",
        "Use weather-based advisories for irrigation, spraying, and harvesting decisions. Consider climate-resilient varieties for your region.",
        "Protect crops from extreme weather events through appropriate measures like mulching, windbreaks, and protective structures."
      ],
      "general": [
        "Sustainable farming practices focus on long-term soil health, biodiversity, and environmental protection while maintaining productivity.",
        "Regular field monitoring, proper record keeping, and continuous learning are essential for successful farming operations.",
        "Consider local conditions, traditional knowledge, and modern scientific practices for optimal farming results in your specific area."
      ]
    };

    const categoryResponses = responses[category] || responses["general"];
    const randomResponse = categoryResponses[Math.floor(Math.random() * categoryResponses.length)];
    
    return `${randomResponse} For more specific guidance related to your question "${question}", consider consulting with local agricultural experts or extension services in your area.`;
  };

  const getCategoryInfo = (categoryValue: string) => {
    return categories.find(cat => cat.value === categoryValue) || categories[categories.length - 1];
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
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
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Browse through our most frequently asked questions to find quick answers 
            to common agricultural challenges, or submit your own question below.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Ask Question Form */}
          <div className="lg:col-span-1">
            <Card className="shadow-lg sticky top-8">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <HelpCircle className="h-6 w-6 text-green-600" />
                  <span>Ask a Question</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isSubmitted ? (
                  <div className="text-center py-6">
                    <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-3" />
                    <h3 className="text-lg font-medium text-green-800 mb-2">
                      Question Submitted!
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Your answer has been generated and added to the Q&A list.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder="Your name"
                        className={errors.name ? "border-red-500" : ""}
                      />
                      {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="Your email"
                        className={errors.email ? "border-red-500" : ""}
                      />
                      {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category">Category *</Label>
                      <Select onValueChange={(value) => handleInputChange("category", value)} value={formData.category}>
                        <SelectTrigger className={errors.category ? "border-red-500" : ""}>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category.value} value={category.value}>
                              <div className="flex items-center space-x-2">
                                {category.icon}
                                <span>{category.label}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.category && <p className="text-red-500 text-sm">{errors.category}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="question">Question *</Label>
                      <Textarea
                        id="question"
                        value={formData.question}
                        onChange={(e) => handleInputChange("question", e.target.value)}
                        placeholder="What's your farming question?"
                        rows={3}
                        className={errors.question ? "border-red-500" : ""}
                      />
                      {errors.question && <p className="text-red-500 text-sm">{errors.question}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Additional Details (Optional)</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => handleInputChange("description", e.target.value)}
                        placeholder="Provide more context about your question"
                        rows={2}
                      />
                    </div>

                    <Button 
                      type="submit"
                      className="w-full bg-green-600 hover:bg-green-700 flex items-center justify-center space-x-2"
                    >
                      <Send className="h-4 w-4" />
                      <span>Get Answer</span>
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* FAQ List */}
          <div className="lg:col-span-2 space-y-4">
            {qnaData.map((item) => {
              const categoryInfo = getCategoryInfo(item.category);
              return (
                <Card key={item.id} className="shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge className={categoryInfo.color}>
                            {categoryInfo.icon}
                            <span className="ml-1">{categoryInfo.label}</span>
                          </Badge>
                          {item.isUserSubmitted && (
                            <Badge className="bg-blue-100 text-blue-700">
                              <Lightbulb className="h-3 w-3 mr-1" />
                              New
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-lg">{item.question}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 leading-relaxed">{item.answer}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
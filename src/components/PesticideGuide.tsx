import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { 
  Bug, 
  Shield,
  AlertTriangle,
  Leaf,
  Sprout,
  Search
} from "lucide-react";
import agroLogo from "figma:asset/0173d026294c8c99bf47c001ba1aab44708a122a.png";

export function PesticideGuide() {
  const [selectedCrop, setSelectedCrop] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [showResults, setShowResults] = useState(false);

  // Comprehensive crop-specific pest recommendations database
  const cropRecommendations = {
    // 🌾 CEREALS
    rice: [
      {
        pest: "Aphids",
        symptoms: ["Yellowing leaves", "Stunted growth", "Honeydew secretion"],
        treatment: "Imidacloprid 17.8% SL @ 0.5ml/L",
        organic: "Neem oil spray @ 3ml/L"
      },
      {
        pest: "Stem Borer", 
        symptoms: ["Dead hearts", "White ears", "Exit holes in stems"],
        treatment: "Chlorantraniliprole 18.5% SC @ 0.4ml/L",
        organic: "Bt spray (Bacillus thuringiensis)"
      },
      {
        pest: "Rust Diseases",
        symptoms: ["Orange-brown pustules", "Yellow spots on leaves"],
        treatment: "Propiconazole 25% EC @ 1ml/L",
        organic: "Sulfur dust application"
      }
    ],
    rice: [
      {
        pest: "Brown Plant Hopper",
        symptoms: ["Hopper burn", "Yellowing and drying", "Stunted growth"],
        treatment: "Buprofezin 25% SC @ 1.5ml/L",
        organic: "Neem cake application"
      },
      {
        pest: "Stem Borer",
        symptoms: ["Dead hearts", "White ear heads", "Damaged tillers"],
        treatment: "Cartap hydrochloride 50% SP @ 1g/L",
        organic: "Trichogramma release"
      },
      {
        pest: "Blast Disease",
        symptoms: ["Eye-shaped lesions", "Node infection", "Neck blast"],
        treatment: "Tricyclazole 75% WP @ 0.6g/L",
        organic: "Pseudomonas fluorescens"
      }
    ],
    cotton: [
      {
        pest: "Bollworm",
        symptoms: ["Holes in bolls", "Damaged squares", "Frass on flowers"],
        treatment: "Chlorantraniliprole 18.5% SC @ 0.4ml/L",
        organic: "Bt spray + NPV (Nuclear Polyhedrosis Virus)"
      },
      {
        pest: "Whitefly",
        symptoms: ["Yellowing leaves", "Sooty mold", "Leaf curling"],
        treatment: "Thiamethoxam 25% WG @ 0.3g/L",
        organic: "Yellow sticky traps + neem oil"
      },
      {
        pest: "Aphids",
        symptoms: ["Curled leaves", "Honeydew", "Sooty mold"],
        treatment: "Acetamiprid 20% SP @ 0.2g/L",
        organic: "Soap solution spray"
      }
    ],
    tomato: [
      {
        pest: "Late Blight",
        symptoms: ["Dark lesions", "White fuzzy growth", "Fruit rot"],
        treatment: "Metalaxyl 8% + Mancozeb 64% WP @ 2.5g/L",
        organic: "Copper fungicide @ 2g/L"
      },
      {
        pest: "Fruit Borer",
        symptoms: ["Holes in fruits", "Larval entry points", "Internal damage"],
        treatment: "Spinosad 45% SC @ 0.4ml/L",
        organic: "Pheromone traps + Bt spray"
      },
      {
        pest: "Leaf Curl Virus",
        symptoms: ["Upward curling", "Yellowing", "Stunted growth"],
        treatment: "Control whitefly vector with Imidacloprid",
        organic: "Remove infected plants, neem oil spray"
      }
    ],
    potato: [
      {
        pest: "Late Blight",
        symptoms: ["Brown lesions", "Tuber rot", "White fungal growth"],
        treatment: "Cymoxanil 8% + Mancozeb 64% WP @ 2g/L",
        organic: "Copper fungicide @ 2.5g/L"
      },
      {
        pest: "Aphids",
        symptoms: ["Leaf curling", "Virus transmission", "Stunted growth"],
        treatment: "Dimethoate 30% EC @ 2ml/L",
        organic: "Neem oil + garlic extract"
      }
    ],
    chili: [
      {
        pest: "Thrips",
        symptoms: ["Silver patches", "Leaf curling", "Distorted fruits"],
        treatment: "Imidacloprid 17.8% SL @ 0.5ml/L",
        organic: "Blue sticky traps + neem oil"
      },
      {
        pest: "Fruit Borer",
        symptoms: ["Fruit dropping", "Bore holes", "Larval infestation"],
        treatment: "Emamectin benzoate 5% SG @ 0.4g/L",
        organic: "Pheromone traps + handpicking"
      }
    ],
    corn: [
      {
        pest: "Fall Armyworm",
        symptoms: ["Holes in leaves", "Damaged whorls", "Frass in leaf whorl"],
        treatment: "Chlorantraniliprole 18.5% SC @ 0.4ml/L",
        organic: "Neem-based pesticides + sand in whorl"
      },
      {
        pest: "Stem Borer",
        symptoms: ["Dead heart", "Exit holes", "Broken stems"],
        treatment: "Carbofuran 3% CG @ 20kg/ha",
        organic: "Trichogramma release"
      }
    ],
    maize: [
      {
        pest: "Fall Armyworm",
        symptoms: ["Holes in leaves", "Damaged whorls", "Frass in leaf whorl"],
        treatment: "Chlorantraniliprole 18.5% SC @ 0.4ml/L",
        organic: "Neem-based pesticides + sand in whorl"
      },
      {
        pest: "Stem Borer",
        symptoms: ["Dead heart", "Exit holes", "Broken stems"],
        treatment: "Carbofuran 3% CG @ 20kg/ha",
        organic: "Trichogramma release"
      }
    ],
    barley: [
      {
        pest: "Aphids",
        symptoms: ["Yellowing leaves", "Stunted plants", "Sooty mold"],
        treatment: "Imidacloprid 17.8% SL @ 0.5ml/L",
        organic: "Neem oil spray @ 3ml/L"
      },
      {
        pest: "Rust Disease",
        symptoms: ["Brown pustules", "Leaf yellowing", "Reduced yield"],
        treatment: "Propiconazole 25% EC @ 1ml/L",
        organic: "Sulfur spray"
      }
    ],
    jowar: [
      {
        pest: "Shoot Fly",
        symptoms: ["Dead hearts", "Central leaf drying", "Stunted growth"],
        treatment: "Carbofuran 3G @ 10kg/ha at sowing",
        organic: "Seed treatment with neem oil"
      },
      {
        pest: "Stem Borer",
        symptoms: ["Exit holes", "Dead hearts", "Broken stems"],
        treatment: "Chlorantraniliprole 18.5% SC @ 0.4ml/L",
        organic: "Trichogramma release"
      }
    ],
    sorghum: [
      {
        pest: "Shoot Fly",
        symptoms: ["Dead hearts", "Central leaf drying", "Stunted growth"],
        treatment: "Carbofuran 3G @ 10kg/ha at sowing",
        organic: "Seed treatment with neem oil"
      },
      {
        pest: "Stem Borer",
        symptoms: ["Exit holes", "Dead hearts", "Broken stems"],
        treatment: "Chlorantraniliprole 18.5% SC @ 0.4ml/L",
        organic: "Trichogramma release"
      }
    ],
    bajra: [
      {
        pest: "Downy Mildew",
        symptoms: ["Leaf yellowing", "White downy growth", "Stunted plants"],
        treatment: "Metalaxyl 8% + Mancozeb 64% @ 2.5g/L",
        organic: "Remove infected plants + copper spray"
      },
      {
        pest: "Stem Borer",
        symptoms: ["Dead hearts", "Exit holes"],
        treatment: "Carbofuran 3G @ soil application",
        organic: "Trichogramma release"
      }
    ],
    ragi: [
      {
        pest: "Blast Disease",
        symptoms: ["Diamond-shaped lesions", "Neck rot", "Panicle infection"],
        treatment: "Tricyclazole 75% WP @ 0.6g/L",
        organic: "Pseudomonas fluorescens"
      },
      {
        pest: "Pink Stem Borer",
        symptoms: ["Dead hearts", "White ears", "Lodging"],
        treatment: "Chlorpyriphos 20% EC @ 2ml/L",
        organic: "Light traps + handpicking"
      }
    ],
    oats: [
      {
        pest: "Aphids",
        symptoms: ["Curled leaves", "Honeydew secretion", "Stunted growth"],
        treatment: "Imidacloprid 17.8% SL @ 0.5ml/L",
        organic: "Neem oil + soap spray"
      },
      {
        pest: "Rust",
        symptoms: ["Orange pustules", "Leaf yellowing"],
        treatment: "Propiconazole 25% EC @ 1ml/L",
        organic: "Sulfur dusting"
      }
    ],

    // 🌿 PULSES
    gram: [
      {
        pest: "Pod Borer",
        symptoms: ["Holes in pods", "Damaged seeds", "Yield loss"],
        treatment: "Indoxacarb 14.5% SC @ 0.5ml/L",
        organic: "Bt spray + NPV"
      },
      {
        pest: "Wilt Disease",
        symptoms: ["Wilting of plants", "Yellowing", "Root rot"],
        treatment: "Seed treatment with Carbendazim @ 2g/kg",
        organic: "Trichoderma viride seed treatment"
      }
    ],
    chickpea: [
      {
        pest: "Pod Borer",
        symptoms: ["Holes in pods", "Damaged seeds", "Yield loss"],
        treatment: "Indoxacarb 14.5% SC @ 0.5ml/L",
        organic: "Bt spray + NPV"
      },
      {
        pest: "Wilt Disease",
        symptoms: ["Wilting of plants", "Yellowing", "Root rot"],
        treatment: "Seed treatment with Carbendazim @ 2g/kg",
        organic: "Trichoderma viride seed treatment"
      }
    ],
    arhar: [
      {
        pest: "Pod Fly",
        symptoms: ["Maggots in pods", "Pod dropping", "Seed damage"],
        treatment: "Dimethoate 30% EC @ 2ml/L",
        organic: "Neem seed kernel extract"
      },
      {
        pest: "Wilt",
        symptoms: ["Plant wilting", "Yellowing leaves", "Death"],
        treatment: "Seed treatment with Carbendazim",
        organic: "Trichoderma treatment"
      }
    ],
    tur: [
      {
        pest: "Pod Fly",
        symptoms: ["Maggots in pods", "Pod dropping", "Seed damage"],
        treatment: "Dimethoate 30% EC @ 2ml/L",
        organic: "Neem seed kernel extract"
      },
      {
        pest: "Wilt",
        symptoms: ["Plant wilting", "Yellowing leaves", "Death"],
        treatment: "Seed treatment with Carbendazim",
        organic: "Trichoderma treatment"
      }
    ],
    moong: [
      {
        pest: "Yellow Mosaic Virus",
        symptoms: ["Yellow mottling", "Stunted growth", "Reduced pods"],
        treatment: "Control whitefly with Thiamethoxam @ 0.3g/L",
        organic: "Reflective mulch + neem oil"
      },
      {
        pest: "Pod Borer",
        symptoms: ["Holes in pods", "Larval damage"],
        treatment: "Quinalphos 25% EC @ 2ml/L",
        organic: "Bt spray"
      }
    ],
    urad: [
      {
        pest: "Yellow Mosaic Virus",
        symptoms: ["Yellow mottling", "Stunted growth", "Reduced pods"],
        treatment: "Control whitefly with Thiamethoxam @ 0.3g/L",
        organic: "Reflective mulch + neem oil"
      },
      {
        pest: "Pod Borer",
        symptoms: ["Holes in pods", "Larval damage"],
        treatment: "Quinalphos 25% EC @ 2ml/L",
        organic: "Bt spray"
      }
    ],
    masoor: [
      {
        pest: "Aphids",
        symptoms: ["Leaf curling", "Sooty mold", "Stunted growth"],
        treatment: "Imidacloprid 17.8% SL @ 0.5ml/L",
        organic: "Neem oil spray"
      },
      {
        pest: "Rust",
        symptoms: ["Brown pustules on leaves", "Defoliation"],
        treatment: "Mancozeb 75% WP @ 2.5g/L",
        organic: "Copper oxychloride"
      }
    ],
    lentil: [
      {
        pest: "Aphids",
        symptoms: ["Leaf curling", "Sooty mold", "Stunted growth"],
        treatment: "Imidacloprid 17.8% SL @ 0.5ml/L",
        organic: "Neem oil spray"
      },
      {
        pest: "Rust",
        symptoms: ["Brown pustules on leaves", "Defoliation"],
        treatment: "Mancozeb 75% WP @ 2.5g/L",
        organic: "Copper oxychloride"
      }
    ],
    rajma: [
      {
        pest: "Bean Fly",
        symptoms: ["Stem tunneling", "Plant wilting", "Seedling death"],
        treatment: "Seed treatment with Imidacloprid",
        organic: "Early sowing + neem coating"
      },
      {
        pest: "Anthracnose",
        symptoms: ["Dark sunken spots", "Pod rot"],
        treatment: "Carbendazim 50% WP @ 1g/L",
        organic: "Copper fungicide"
      }
    ],
    peas: [
      {
        pest: "Powdery Mildew",
        symptoms: ["White powdery coating", "Leaf distortion"],
        treatment: "Sulfur 80% WP @ 2g/L",
        organic: "Sulfur dusting"
      },
      {
        pest: "Pod Borer",
        symptoms: ["Holes in pods", "Seed damage"],
        treatment: "Quinalphos 25% EC @ 2ml/L",
        organic: "Bt spray + handpicking"
      }
    ],

    // 💰 CASH CROPS
    soybean: [
      {
        pest: "Leaf Eating Caterpillar",
        symptoms: ["Defoliation", "Skeletonized leaves", "Reduced yield"],
        treatment: "Quinalphos 25% EC @ 2ml/L",
        organic: "Bt spray + NPV"
      },
      {
        pest: "Pod Borer",
        symptoms: ["Damaged pods", "Reduced seed quality", "Holes in pods"],
        treatment: "Profenofos 50% EC @ 2ml/L",
        organic: "Neem seed kernel extract"
      }
    ],
    sugarcane: [
      {
        pest: "Early Shoot Borer",
        symptoms: ["Dead hearts", "Shoot drying", "Pest holes"],
        treatment: "Chlorpyriphos 20% EC @ 2.5ml/L",
        organic: "Trichogramma release + trash mulching"
      },
      {
        pest: "Whitefly",
        symptoms: ["Leaf yellowing", "Sooty mold", "Reduced vigor"],
        treatment: "Thiamethoxam 25% WG @ 0.2g/L",
        organic: "Yellow sticky traps"
      },
      {
        pest: "Red Rot",
        symptoms: ["Reddening of internal tissues", "Withering of leaves"],
        treatment: "Remove infected plants + fungicide application",
        organic: "Use resistant varieties"
      }
    ],
    jute: [
      {
        pest: "Stem Weevil",
        symptoms: ["Stem girdling", "Plant lodging", "Reduced fiber quality"],
        treatment: "Chlorpyriphos 20% EC @ 2ml/L",
        organic: "Deep ploughing + crop rotation"
      },
      {
        pest: "Bihar Hairy Caterpillar",
        symptoms: ["Defoliation", "Skeletonized leaves"],
        treatment: "Quinalphos 25% EC @ 2ml/L",
        organic: "Bt spray + handpicking"
      }
    ],
    tobacco: [
      {
        pest: "Tobacco Caterpillar",
        symptoms: ["Defoliation", "Holes in leaves", "Reduced quality"],
        treatment: "Emamectin benzoate 5% SG @ 0.4g/L",
        organic: "Bt spray + NPV"
      },
      {
        pest: "Aphids",
        symptoms: ["Curled leaves", "Virus transmission"],
        treatment: "Imidacloprid 17.8% SL @ 0.5ml/L",
        organic: "Neem oil spray"
      }
    ],
    tea: [
      {
        pest: "Tea Mosquito Bug",
        symptoms: ["Leaf and shoot drying", "Shot holes", "Quality loss"],
        treatment: "Quinalphos 25% EC @ 2ml/L",
        organic: "Neem oil + removal of affected parts"
      },
      {
        pest: "Red Spider Mite",
        symptoms: ["Bronzing of leaves", "Webbing", "Leaf drop"],
        treatment: "Propargite 57% EC @ 2.5ml/L",
        organic: "Sulfur spray"
      }
    ],
    coffee: [
      {
        pest: "Coffee Berry Borer",
        symptoms: ["Pinhole in berries", "Seed damage", "Premature drop"],
        treatment: "Endosulfan 35% EC @ 2ml/L",
        organic: "Cultural control + trapping"
      },
      {
        pest: "Leaf Rust",
        symptoms: ["Yellow-orange spots", "Defoliation", "Reduced yield"],
        treatment: "Copper oxychloride 50% WP @ 3g/L",
        organic: "Bordeaux mixture"
      }
    ],
    rubber: [
      {
        pest: "Pink Mite",
        symptoms: ["Pink discoloration", "Leaf fall", "Reduced latex"],
        treatment: "Propargite 57% EC @ 2ml/L",
        organic: "Sulfur spray"
      },
      {
        pest: "Abnormal Leaf Fall",
        symptoms: ["Premature defoliation", "Yield loss"],
        treatment: "Copper fungicide spray",
        organic: "Bordeaux mixture"
      }
    ],
    indigo: [
      {
        pest: "Leaf Caterpillar",
        symptoms: ["Defoliation", "Reduced dye quality"],
        treatment: "Quinalphos 25% EC @ 2ml/L",
        organic: "Bt spray"
      },
      {
        pest: "Root Rot",
        symptoms: ["Wilting", "Root decay", "Plant death"],
        treatment: "Soil treatment with Carbendazim",
        organic: "Trichoderma application"
      }
    ],

    // 🥜 OILSEEDS
    onion: [
      {
        pest: "Thrips",
        symptoms: ["Silver streaks", "Twisted leaves", "Reduced bulb size"],
        treatment: "Fipronil 5% SC @ 2ml/L",
        organic: "Blue sticky traps + neem oil"
      },
      {
        pest: "Purple Blotch",
        symptoms: ["Purple lesions", "Leaf blight", "Bulb rot"],
        treatment: "Mancozeb 75% WP @ 2.5g/L",
        organic: "Copper oxychloride"
      }
    ],
    banana: [
      {
        pest: "Panama Wilt",
        symptoms: ["Leaf yellowing", "Wilting", "Plant death"],
        treatment: "No chemical cure - use resistant varieties",
        organic: "Crop rotation, resistant varieties"
      },
      {
        pest: "Banana Aphid",
        symptoms: ["Virus transmission", "Leaf curling", "Sooty mold"],
        treatment: "Imidacloprid 17.8% SL @ 0.3ml/L",
        organic: "Neem oil spray"
      }
    ],
    grapes: [
      {
        pest: "Downy Mildew",
        symptoms: ["Oily spots", "White growth on underside", "Defoliation"],
        treatment: "Metalaxyl + Mancozeb @ 2.5g/L",
        organic: "Bordeaux mixture"
      },
      {
        pest: "Powdery Mildew",
        symptoms: ["White powdery coating", "Leaf distortion", "Fruit cracking"],
        treatment: "Sulfex 80% WP @ 2g/L",
        organic: "Sulfur dusting"
      }
    ],
    peanut: [
      {
        pest: "Leaf Miner",
        symptoms: ["Serpentine mines", "Leaf drying", "Reduced photosynthesis"],
        treatment: "Profenofos 50% EC @ 2ml/L",
        organic: "Neem oil spray"
      },
      {
        pest: "Tikka Disease",
        symptoms: ["Circular spots", "Defoliation", "Yield loss"],
        treatment: "Chlorothalonil 75% WP @ 2g/L",
        organic: "Copper fungicide"
      }
    ],
    groundnut: [
      {
        pest: "Leaf Miner",
        symptoms: ["Serpentine mines", "Leaf drying", "Reduced photosynthesis"],
        treatment: "Profenofos 50% EC @ 2ml/L",
        organic: "Neem oil spray"
      },
      {
        pest: "Tikka Disease",
        symptoms: ["Circular spots", "Defoliation", "Yield loss"],
        treatment: "Chlorothalonil 75% WP @ 2g/L",
        organic: "Copper fungicide"
      }
    ],
    mustard: [
      {
        pest: "Aphids",
        symptoms: ["Curled leaves", "Sooty mold", "Pod damage"],
        treatment: "Dimethoate 30% EC @ 2ml/L",
        organic: "Neem oil + yellow sticky traps"
      },
      {
        pest: "White Rust",
        symptoms: ["White pustules", "Leaf distortion", "Reduced yield"],
        treatment: "Metalaxyl + Mancozeb @ 2.5g/L",
        organic: "Copper fungicide"
      }
    ],
    sunflower: [
      {
        pest: "Capitulum Borer",
        symptoms: ["Head boring", "Seed damage", "Reduced oil content"],
        treatment: "Quinalphos 25% EC @ 2ml/L",
        organic: "Bird perches + handpicking"
      },
      {
        pest: "Necrosis Disease",
        symptoms: ["Necrotic spots", "Stem cracking", "Head bending"],
        treatment: "Control thrips with Imidacloprid",
        organic: "Remove infected plants"
      }
    ],
    sesame: [
      {
        pest: "Leaf Webber",
        symptoms: ["Webbed leaves", "Defoliation", "Pod damage"],
        treatment: "Quinalphos 25% EC @ 2ml/L",
        organic: "Bt spray"
      },
      {
        pest: "Phyllody",
        symptoms: ["Floral parts turn green", "No seed formation"],
        treatment: "Control leafhopper vector with insecticide",
        organic: "Remove infected plants + neem spray"
      }
    ],
    castor: [
      {
        pest: "Semilooper",
        symptoms: ["Defoliation", "Holes in leaves"],
        treatment: "Quinalphos 25% EC @ 2ml/L",
        organic: "Bt spray + handpicking"
      },
      {
        pest: "Wilt",
        symptoms: ["Wilting of plants", "Vascular discoloration"],
        treatment: "Seed treatment with Carbendazim",
        organic: "Use resistant varieties"
      }
    ],
    linseed: [
      {
        pest: "Budfly",
        symptoms: ["Bud damage", "Reduced flowering", "Yield loss"],
        treatment: "Dimethoate 30% EC @ 2ml/L",
        organic: "Early sowing + neem spray"
      },
      {
        pest: "Rust",
        symptoms: ["Orange pustules", "Defoliation"],
        treatment: "Mancozeb 75% WP @ 2.5g/L",
        organic: "Sulfur spray"
      }
    ],
    coconut: [
      {
        pest: "Rhinoceros Beetle",
        symptoms: ["V-shaped cuts on fronds", "Boring in crown"],
        treatment: "Carbaryl 50% WP @ dust in crown",
        organic: "Green Muscardine fungus + pheromone traps"
      },
      {
        pest: "Bud Rot",
        symptoms: ["Rotting of spindle", "Foul smell", "Crown collapse"],
        treatment: "Bordeaux mixture paste application",
        organic: "Remove infected tissue + copper spray"
      }
    ],

    // 🍎 FRUITS
    mango: [
      {
        pest: "Fruit Fly",
        symptoms: ["Maggots in fruit", "Fruit dropping", "Rotting"],
        treatment: "Malathion 50% EC @ 2ml/L",
        organic: "Methyl eugenol traps + fruit bagging"
      },
      {
        pest: "Anthracnose",
        symptoms: ["Black spots on fruit", "Post-harvest decay"],
        treatment: "Carbendazim 50% WP @ 1g/L",
        organic: "Bordeaux mixture spray"
      },
      {
        pest: "Powdery Mildew",
        symptoms: ["White powdery coating on flowers/fruits"],
        treatment: "Sulfur 80% WP @ 2g/L",
        organic: "Sulfur dusting"
      }
    ],
    apple: [
      {
        pest: "Codling Moth",
        symptoms: ["Fruit boring", "Frass at entry", "Premature drop"],
        treatment: "Chlorantraniliprole 18.5% SC @ 0.4ml/L",
        organic: "Pheromone traps + fruit bagging"
      },
      {
        pest: "Apple Scab",
        symptoms: ["Olive-green spots", "Fruit cracking", "Defoliation"],
        treatment: "Carbendazim 50% WP @ 1g/L",
        organic: "Copper spray"
      }
    ],
    orange: [
      {
        pest: "Citrus Psylla",
        symptoms: ["Leaf curling", "Honeydew", "Greening disease vector"],
        treatment: "Imidacloprid 17.8% SL @ 0.5ml/L",
        organic: "Neem oil + remove infected plants"
      },
      {
        pest: "Canker",
        symptoms: ["Corky lesions", "Fruit drop", "Defoliation"],
        treatment: "Copper oxychloride 50% WP @ 3g/L",
        organic: "Bordeaux mixture"
      }
    ],
    papaya: [
      {
        pest: "Papaya Ring Spot Virus",
        symptoms: ["Mosaic pattern", "Stunted growth", "Ring spots on fruit"],
        treatment: "Control aphid vector with Imidacloprid",
        organic: "Remove infected plants + reflective mulch"
      },
      {
        pest: "Fruit Fly",
        symptoms: ["Maggots in fruit", "Premature ripening"],
        treatment: "Malathion 50% EC @ 2ml/L",
        organic: "Fruit bagging + traps"
      }
    ],
    guava: [
      {
        pest: "Fruit Fly",
        symptoms: ["Maggot infestation", "Fruit rot", "Premature drop"],
        treatment: "Malathion 50% EC @ 2ml/L",
        organic: "Methyl eugenol traps"
      },
      {
        pest: "Wilt",
        symptoms: ["Sudden wilting", "Root rot", "Plant death"],
        treatment: "Soil drenching with Carbendazim",
        organic: "Trichoderma application"
      }
    ],
    pineapple: [
      {
        pest: "Mealybug",
        symptoms: ["Wilt disease vector", "Fruit deformity"],
        treatment: "Chlorpyriphos 20% EC @ 2ml/L",
        organic: "Neem oil + removal of infected plants"
      },
      {
        pest: "Heart Rot",
        symptoms: ["Rotting of central leaves", "Foul smell"],
        treatment: "Bordeaux mixture spray",
        organic: "Remove infected tissue"
      }
    ],
    pomegranate: [
      {
        pest: "Fruit Borer",
        symptoms: ["Holes in fruit", "Larval infestation", "Fruit drop"],
        treatment: "Spinosad 45% SC @ 0.4ml/L",
        organic: "Bt spray + fruit bagging"
      },
      {
        pest: "Bacterial Blight",
        symptoms: ["Black spots on leaves/fruits", "Defoliation"],
        treatment: "Copper oxychloride 50% WP @ 3g/L",
        organic: "Bordeaux mixture"
      }
    ],
    watermelon: [
      {
        pest: "Fruit Fly",
        symptoms: ["Maggots in fruit", "Rotting"],
        treatment: "Malathion 50% EC @ 2ml/L",
        organic: "Trapping + fruit covering"
      },
      {
        pest: "Downy Mildew",
        symptoms: ["Yellow spots", "White growth on underside"],
        treatment: "Metalaxyl + Mancozeb @ 2.5g/L",
        organic: "Copper spray"
      }
    ],
    lemon: [
      {
        pest: "Citrus Canker",
        symptoms: ["Corky lesions", "Fruit drop", "Twig dieback"],
        treatment: "Copper oxychloride 50% WP @ 3g/L",
        organic: "Bordeaux mixture"
      },
      {
        pest: "Leaf Miner",
        symptoms: ["Serpentine mines", "Distorted leaves"],
        treatment: "Imidacloprid 17.8% SL @ 0.5ml/L",
        organic: "Neem oil spray"
      }
    ],

    // 🥔 VEGETABLES
    brinjal: [
      {
        pest: "Fruit and Shoot Borer",
        symptoms: ["Wilted shoots", "Fruit boring", "Larval damage"],
        treatment: "Emamectin benzoate 5% SG @ 0.4g/L",
        organic: "Pheromone traps + Bt spray"
      },
      {
        pest: "Little Leaf Disease",
        symptoms: ["Stunted growth", "Small leaves", "Witches broom"],
        treatment: "Control leafhopper with Imidacloprid",
        organic: "Remove infected plants"
      }
    ],
    eggplant: [
      {
        pest: "Fruit and Shoot Borer",
        symptoms: ["Wilted shoots", "Fruit boring", "Larval damage"],
        treatment: "Emamectin benzoate 5% SG @ 0.4g/L",
        organic: "Pheromone traps + Bt spray"
      },
      {
        pest: "Little Leaf Disease",
        symptoms: ["Stunted growth", "Small leaves", "Witches broom"],
        treatment: "Control leafhopper with Imidacloprid",
        organic: "Remove infected plants"
      }
    ],
    cabbage: [
      {
        pest: "Diamond Back Moth",
        symptoms: ["Holes in leaves", "Skeletonization", "Head damage"],
        treatment: "Spinosad 45% SC @ 0.4ml/L",
        organic: "Bt spray + neem oil"
      },
      {
        pest: "Black Rot",
        symptoms: ["V-shaped lesions", "Vein darkening", "Head rot"],
        treatment: "Copper oxychloride 50% WP @ 3g/L",
        organic: "Crop rotation + sanitation"
      }
    ],
    cauliflower: [
      {
        pest: "Diamond Back Moth",
        symptoms: ["Holes in leaves", "Curd damage"],
        treatment: "Spinosad 45% SC @ 0.4ml/L",
        organic: "Bt spray"
      },
      {
        pest: "Downy Mildew",
        symptoms: ["Yellow patches", "White growth", "Curd discoloration"],
        treatment: "Metalaxyl + Mancozeb @ 2.5g/L",
        organic: "Copper spray"
      }
    ],
    carrot: [
      {
        pest: "Aphids",
        symptoms: ["Curled leaves", "Stunted growth", "Virus transmission"],
        treatment: "Imidacloprid 17.8% SL @ 0.5ml/L",
        organic: "Neem oil + soap spray"
      },
      {
        pest: "Leaf Blight",
        symptoms: ["Brown spots on leaves", "Defoliation"],
        treatment: "Mancozeb 75% WP @ 2.5g/L",
        organic: "Copper fungicide"
      }
    ],
    spinach: [
      {
        pest: "Leaf Miner",
        symptoms: ["Serpentine mines", "Reduced quality"],
        treatment: "Profenofos 50% EC @ 2ml/L",
        organic: "Neem oil + removal of affected leaves"
      },
      {
        pest: "Downy Mildew",
        symptoms: ["Yellow spots", "White growth on underside"],
        treatment: "Metalaxyl + Mancozeb @ 2.5g/L",
        organic: "Copper spray"
      }
    ],
    okra: [
      {
        pest: "Fruit Borer",
        symptoms: ["Holes in fruits", "Fruit drop", "Quality loss"],
        treatment: "Quinalphos 25% EC @ 2ml/L",
        organic: "Bt spray + handpicking"
      },
      {
        pest: "Yellow Vein Mosaic",
        symptoms: ["Yellow veins", "Stunted plants", "Reduced yield"],
        treatment: "Control whitefly with Thiamethoxam",
        organic: "Reflective mulch + neem spray"
      }
    ],

    // 🌶️ SPICES
    turmeric: [
      {
        pest: "Rhizome Scale",
        symptoms: ["Scale insects on rhizome", "Shriveling", "Quality loss"],
        treatment: "Quinalphos 25% EC @ 2ml/L",
        organic: "Sett treatment with neem cake"
      },
      {
        pest: "Leaf Blotch",
        symptoms: ["Brown spots with yellow halo", "Defoliation"],
        treatment: "Mancozeb 75% WP @ 2.5g/L",
        organic: "Bordeaux mixture"
      }
    ],
    ginger: [
      {
        pest: "Rhizome Rot",
        symptoms: ["Water-soaked lesions", "Rotting", "Foul smell"],
        treatment: "Mancozeb 75% WP @ 2.5g/L as soil drench",
        organic: "Trichoderma + proper drainage"
      },
      {
        pest: "Shoot Borer",
        symptoms: ["Wilted shoots", "Central shoot drying"],
        treatment: "Chlorpyriphos 20% EC @ 2ml/L",
        organic: "Handpicking + neem cake"
      }
    ],
    garlic: [
      {
        pest: "Purple Blotch",
        symptoms: ["Purple spots on leaves", "Bulb rot"],
        treatment: "Mancozeb 75% WP @ 2.5g/L",
        organic: "Copper fungicide"
      },
      {
        pest: "Thrips",
        symptoms: ["Silver streaks", "Reduced bulb size"],
        treatment: "Imidacloprid 17.8% SL @ 0.5ml/L",
        organic: "Blue sticky traps"
      }
    ],
    coriander: [
      {
        pest: "Aphids",
        symptoms: ["Curled leaves", "Honeydew", "Sooty mold"],
        treatment: "Imidacloprid 17.8% SL @ 0.5ml/L",
        organic: "Neem oil spray"
      },
      {
        pest: "Powdery Mildew",
        symptoms: ["White powder on leaves", "Reduced yield"],
        treatment: "Sulfur 80% WP @ 2g/L",
        organic: "Sulfur dusting"
      }
    ],
    cumin: [
      {
        pest: "Aphids",
        symptoms: ["Leaf curling", "Stunted growth", "Sooty mold"],
        treatment: "Dimethoate 30% EC @ 2ml/L",
        organic: "Neem oil spray"
      },
      {
        pest: "Wilt",
        symptoms: ["Wilting of plants", "Root rot", "Death"],
        treatment: "Carbendazim 50% WP @ 1g/L soil drench",
        organic: "Trichoderma application"
      }
    ],
    pepper: [
      {
        pest: "Foot Rot",
        symptoms: ["Yellowing", "Wilting", "Root and collar rot"],
        treatment: "Bordeaux mixture paste application",
        organic: "Proper drainage + Trichoderma"
      },
      {
        pest: "Pollu Beetle",
        symptoms: ["Spike damage", "Berry drop"],
        treatment: "Quinalphos 25% EC @ 2ml/L",
        organic: "Handpicking + neem spray"
      }
    ],
    cardamom: [
      {
        pest: "Thrips",
        symptoms: ["Streaking on leaves", "Capsule damage"],
        treatment: "Dimethoate 30% EC @ 2ml/L",
        organic: "Neem oil spray"
      },
      {
        pest: "Capsule Rot",
        symptoms: ["Rotting of capsules", "Quality loss"],
        treatment: "Copper oxychloride 50% WP @ 3g/L",
        organic: "Bordeaux mixture"
      }
    ],
    clove: [
      {
        pest: "Stem Borer",
        symptoms: ["Boring in stem", "Wilting", "Death of branches"],
        treatment: "Injection of Monocrotophos in holes",
        organic: "Remove and destroy affected parts"
      },
      {
        pest: "Dieback",
        symptoms: ["Tip drying", "Progressive death of branches"],
        treatment: "Bordeaux mixture spray",
        organic: "Pruning + copper spray"
      }
    ],
    fenugreek: [
      {
        pest: "Aphids",
        symptoms: ["Curled leaves", "Stunted growth"],
        treatment: "Imidacloprid 17.8% SL @ 0.5ml/L",
        organic: "Neem oil + soap spray"
      },
      {
        pest: "Powdery Mildew",
        symptoms: ["White coating on leaves", "Reduced yield"],
        treatment: "Sulfur 80% WP @ 2g/L",
        organic: "Sulfur dusting"
      }
    ],

    // 🌱 MISCELLANEOUS CROPS
    arecanut: [
      {
        pest: "Spindle Bug",
        symptoms: ["Yellowing of spindle", "Nut shedding"],
        treatment: "Monocrotophos 36% SL @ 2ml/L",
        organic: "Neem oil spray"
      },
      {
        pest: "Yellow Leaf Disease",
        symptoms: ["Yellowing of leaves", "Reduced yield", "Palm death"],
        treatment: "Root feeding with Tetracycline",
        organic: "Remove infected palms"
      }
    ],
    cocoa: [
      {
        pest: "Pod Borer",
        symptoms: ["Holes in pods", "Bean damage"],
        treatment: "Quinalphos 25% EC @ 2ml/L",
        organic: "Handpicking + sanitation"
      },
      {
        pest: "Black Pod Disease",
        symptoms: ["Black lesions on pods", "Pod rot"],
        treatment: "Copper fungicide spray",
        organic: "Bordeaux mixture"
      }
    ],
    berseem: [
      {
        pest: "Aphids",
        symptoms: ["Curled leaves", "Reduced fodder quality"],
        treatment: "Imidacloprid 17.8% SL @ 0.5ml/L",
        organic: "Neem oil spray"
      },
      {
        pest: "Root Rot",
        symptoms: ["Yellowing", "Wilting", "Plant death"],
        treatment: "Carbendazim soil drench",
        organic: "Proper drainage + Trichoderma"
      }
    ],
    aloe: [
      {
        pest: "Mealybug",
        symptoms: ["White cottony masses", "Yellowing"],
        treatment: "Dimethoate 30% EC @ 2ml/L",
        organic: "Neem oil + manual removal"
      },
      {
        pest: "Soft Rot",
        symptoms: ["Water-soaked lesions", "Collapse of leaves"],
        treatment: "Copper fungicide spray",
        organic: "Remove infected parts + improve drainage"
      }
    ],
    mint: [
      {
        pest: "Aphids",
        symptoms: ["Curled leaves", "Sooty mold", "Reduced oil content"],
        treatment: "Imidacloprid 17.8% SL @ 0.5ml/L",
        organic: "Neem oil + soap spray"
      },
      {
        pest: "Rust",
        symptoms: ["Orange pustules on leaves", "Defoliation"],
        treatment: "Mancozeb 75% WP @ 2.5g/L",
        organic: "Sulfur spray"
      }
    ],
    neem: [
      {
        pest: "Scale Insects",
        symptoms: ["Scale on leaves/stem", "Honeydew", "Sooty mold"],
        treatment: "Monocrotophos 36% SL @ 2ml/L",
        organic: "Manual removal + soap spray"
      },
      {
        pest: "Leaf Spot",
        symptoms: ["Brown spots on leaves", "Defoliation"],
        treatment: "Copper fungicide spray",
        organic: "Pruning affected parts"
      }
    ],
    tulsi: [
      {
        pest: "Aphids",
        symptoms: ["Curled leaves", "Reduced oil quality"],
        treatment: "Imidacloprid 17.8% SL @ 0.5ml/L",
        organic: "Neem oil + garlic spray"
      },
      {
        pest: "Leaf Spot",
        symptoms: ["Circular spots", "Defoliation"],
        treatment: "Mancozeb 75% WP @ 2.5g/L",
        organic: "Copper spray"
      }
    ],
    lemongrass: [
      {
        pest: "Shoot Fly",
        symptoms: ["Dead hearts", "Tillerreduction"],
        treatment: "Carbofuran 3G @ soil application",
        organic: "Neem cake application"
      },
      {
        pest: "Leaf Spot",
        symptoms: ["Brown spots", "Reduced oil yield"],
        treatment: "Mancozeb 75% WP @ 2.5g/L",
        organic: "Bordeaux mixture"
      }
    ]
  };

  // All available crops for search
  const allCrops = Object.keys(cropRecommendations);
  
  // Only show popular/famous crops as quick-select buttons
  const popularCrops = [
    "wheat", "rice", "paddy", "maize", "cotton", "sugarcane", 
    "potato", "tomato", "onion", "soybean", "groundnut", "mustard"
  ];

  const handleSearch = () => {
    const cropName = searchInput.toLowerCase().trim();
    if (cropName && cropRecommendations[cropName as keyof typeof cropRecommendations]) {
      setSelectedCrop(cropName);
      setShowResults(true);
    } else if (cropName) {
      alert(`Crop "${searchInput}" not found in our database. Available crops: ${allCrops.sort().join(', ')}`);
    }
  };

  const handleCropSelect = (crop: string) => {
    setSelectedCrop(crop);
    setSearchInput(crop);
    setShowResults(true);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <img 
              src={agroLogo} 
              alt="Agro Tracker Logo" 
              className="h-20 w-20 rounded-full shadow-lg"
            />
          </div>
          <h1 className="text-4xl md:text-5xl mb-6 text-green-800">
            Pesticide Guide
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get expert recommendations for pesticides and herbicides based on specific crops. 
            Find both chemical and organic solutions for common pests and diseases.
          </p>
        </div>

        {/* Crop Search Input */}
        <Card className="shadow-lg mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Sprout className="h-6 w-6 text-green-600" />
              <span>Enter Your Crop Name</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex gap-3">
              <div className="flex-1">
                <Label htmlFor="crop-search" className="sr-only">Search for crop</Label>
                <Input
                  id="crop-search"
                  placeholder="Enter crop name (e.g., wheat, rice, tomato)..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="h-12"
                />
              </div>
              <Button 
                onClick={handleSearch}
                className="bg-green-600 hover:bg-green-700 h-12 px-8"
              >
                <Search className="h-5 w-5 mr-2" />
                Search
              </Button>
            </div>

            {/* Quick Select Popular Crops */}
            <div>
              <p className="text-sm text-gray-600 mb-3">Or select from popular crops:</p>
              <div className="flex flex-wrap gap-2">
                {popularCrops.map((crop) => (
                  <Button
                    key={crop}
                    onClick={() => handleCropSelect(crop)}
                    variant={selectedCrop === crop ? "default" : "outline"}
                    size="sm"
                    className="capitalize"
                  >
                    {crop}
                  </Button>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-3">
                💡 Can't find your crop? Try searching above - we have {allCrops.length} crops in our database including cereals, pulses, spices, fruits, and more!
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        {showResults && selectedCrop && cropRecommendations[selectedCrop as keyof typeof cropRecommendations] && (
          <div className="space-y-6">
            <Card className="shadow-lg bg-green-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-green-800">
                  <Sprout className="h-6 w-6" />
                  <span>Pest Management for {selectedCrop.charAt(0).toUpperCase() + selectedCrop.slice(1)}</span>
                </CardTitle>
              </CardHeader>
            </Card>

            {cropRecommendations[selectedCrop as keyof typeof cropRecommendations].map((item, index) => (
              <Card key={index} className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Bug className="h-6 w-6 text-red-600" />
                    <span>{item.pest}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Symptoms */}
                  <div>
                    <h4 className="font-medium mb-3 flex items-center space-x-2">
                      <AlertTriangle className="h-4 w-4 text-orange-600" />
                      <span>Symptoms</span>
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                      {item.symptoms.map((symptom, idx) => (
                        <li key={idx}>{symptom}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Treatments */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-3 flex items-center space-x-2">
                        <Shield className="h-4 w-4 text-blue-600" />
                        <span>Chemical Treatment</span>
                      </h4>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <p className="text-blue-700">{item.treatment}</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-3 flex items-center space-x-2">
                        <Leaf className="h-4 w-4 text-green-600" />
                        <span>Organic Alternative</span>
                      </h4>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <p className="text-green-700">{item.organic}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Safety Guidelines */}
        <Card className="shadow-lg mt-8 bg-yellow-50 border-yellow-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-yellow-800">
              <AlertTriangle className="h-6 w-6" />
              <span>Safety Guidelines</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-yellow-700">
              <li>• Always read and follow label instructions</li>
              <li>• Wear protective equipment</li>
              <li>• Do not spray during windy conditions</li>
              <li>• Store safely away from children</li>
              <li>• Dispose of containers properly</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
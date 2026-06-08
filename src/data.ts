/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Review, CategoryInfo, ProjectFaq } from "./types";

export const BRAND_TAGLINE = "Pioneering Solid Foundations, Designer Fittings & Premium Finishes in Losal and Shekhawati Since 2016";
export const BRAND_STORY = "For 10+ years, Mohit Plywood has been the trusted trade partner for premium timber products, architecture fittings, and furniture raw materials across Losal, Sikar, and the entire Shekhawati region of Rajasthan. We supply unmatched quality to builders, interior decorators, elite carpenters (Sutars), and discerning homeowners.";

export const PRODUCT_CATEGORIES: CategoryInfo[] = [
  {
    id: "plywood",
    name: "Plywood & Timber Board",
    tagline: "Waterproof, Boiling Water Resistant & Termite Proof Boards",
    longDescription: "Architect-grade engineered timber designed to withstand moisture, heavy loads, and extreme weather. Our collection features premium marine grade plywood conforming to IS:710 standards.",
    highlights: ["IS:710 Waterproof Marine Grade", "Termite & Borer Proof Security", "Calibrated Uniform Thickness"],
    subProducts: ["Marine Grade Plywood", "Commercial MR Grade Plywood", "Solid Wood Blockboards", "Flush Doors", "Calibrated MDF/HDF", "Veneer Backings"]
  },
  {
    id: "laminates",
    name: "Luxury Laminates & Acrylics",
    tagline: "Premium Surfaces & High-Gloss Textured Mica",
    longDescription: "Elevate your interiors with our stunning range of laminates. From ultra-matte anti-fingerprint surfaces to deep-textured woody grains, we offer premium micas for every style.",
    highlights: ["1.0mm & 1.2mm Premium Mica", "Anti-Scratch & Anti-Fingerprint", "European Designer Collections"],
    subProducts: ["High-Gloss Acrylic Sheets", "Textured Wood Grains", "Suede & Pastel Mattes", "Metallic Laminates", "100% Waterproof PVC Mica"]
  },
  {
    id: "hardware",
    name: "Architectural Hardware & Hinges",
    tagline: "Soft-Close Mechanisms, Architectural Security & Handles",
    longDescription: "The engine of your furniture. High-performance kitchen runners, soft-close cabinet hinges, smart security locks, and iconic designer wardrobe pull handles that combine functionality with elegance.",
    highlights: ["Soft-Close Hydraulic Technology", "Heavy-Duty Weight Capacity", "Rust-Resistant Stainless Steel SS304"],
    subProducts: ["Hydraulic Auto-Close Hinges", "Soft-Close Drawer Slides", "Designer Main Door Handles", "T-Bar Cabinet Handles", "Mortice Security Locks", "Kitchen Basket Systems"]
  },
  {
    id: "pipes-fittings",
    name: "Pipes & Plumbing Fittings",
    tagline: "Leak-Proof CPVC, UPVC & Industrial Pipes",
    longDescription: "High-integrity piping networks for hot and cold water delivery. Engineered to prevent scaling, withstand high pressures, and maintain absolute water purity.",
    highlights: ["Lead-Free CPVC & UPVC Quality", "High Pressure Tolerant (SDR 11)", "Long-life Leak-Free Jointing"],
    subProducts: ["CPVC Hot & Cold Pipes", "UPVC Pressure Pipework", "SWR Drainage Solutions", "Brass Threaded Fittings", "Heavy-Duty Ball Valves", "Solvent Joints"]
  },
  {
    id: "adhesives",
    name: "Industrial Adhesives & Sealants",
    tagline: "Maximum Grip White Glues & Fast-Curing Silicones",
    longDescription: "Specialized trade-grade bonding agents ensuring bulletproof joining of wood-to-wood and laminate-to-plywood. Includes instant wood wraps and waterproof glues.",
    highlights: ["Waterproof Wood Joining", "Fungi-Resistant Properties", "Fast 2-Hour Bonding Time"],
    subProducts: ["D3/D4 Marine Glue (PVA)", "Premium Synthetic Resins", "Fast-Curing Wood Contact Glue", "Anti-Fungal Silicone Sealant", "Waterproof PVC Solvents"]
  },
  {
    id: "finishes-fasteners",
    name: "Wood Finishes & Fasteners",
    tagline: "Designer Screws, Heavy-Duty Nails & PU Polishes",
    longDescription: "Everything you need from structural joining to final luxury polish. Premium star-head screws, drywall fasteners, rust-resistant solid nails, PU topcoats, and touch-up wood stains.",
    highlights: ["Anti-Slip Star Wood Screws", "Highly Rigid Drywall Screws", "Mirror PU & Melamine Finish Polish"],
    subProducts: ["Drywall Screws", "Stainless Steel SS304 Screws", "High-Carbon Steel Nails", "Polyurethane PU Polish", "Melamine Wood Lacquer", "Wood Stain Base Color"]
  }
];

export const POPULAR_PRODUCTS: Product[] = [
  // --- PLYWOOD CATEGORY (10 PRODUCTS FROM REFERENCE CHART 1) ---
  {
    id: "prod-ply-001",
    name: "1. Commercial Plywood",
    category: "plywood",
    description: "Ideal for furniture, interiors, partitions, shelves, tables and general use under dry indoor conditions.",
    features: [
      "Rigid timber block core configuration",
      "Termite & borer protective layer treatment",
      "Splinter-free uniform planed surfaces"
    ],
    specs: {
      "Ideal For": "Furniture, interiors, partitions, shelves, tables and general use.",
      "Sizes Available": "8ft x 4ft | 7ft x 4ft | 6ft x 4ft | 8ft x 3ft | 7ft x 3ft | 6ft x 3ft",
      "Thickness Specs": "4mm | 6mm | 9mm | 12mm | 16mm | 18mm | 19mm | 25mm",
      "Best Use": "Furniture, Wardrobe, Shelves, Partitions, Office Furniture"
    },
    isPopular: true,
    imageAlt: "Standard commercial interior plywood sheets"
  },
  {
    id: "prod-ply-002",
    name: "2. Waterproof Plywood",
    category: "plywood",
    description: "Moisture resistant plywood designed to operate reliably in high-humidity zones like kitchens and bathrooms.",
    features: [
      "Moisture resistant bonding integrity",
      "No seasonal expansion in humid monsoons",
      "Durable hardwood core layups"
    ],
    specs: {
      "Ideal For": "Moisture resistant plywood suitable for kitchen, bathroom and humid areas.",
      "Sizes Available": "8ft x 4ft | 7ft x 4ft | 6ft x 4ft",
      "Thickness Specs": "6mm | 9mm | 12mm | 16mm | 18mm | 19mm",
      "Best Use": "Kitchen, Bathroom, Wall Panels, Storage Units, Furniture"
    },
    isPopular: false,
    imageAlt: "Aesthetic moisture resistant waterproof plywood sheets"
  },
  {
    id: "prod-ply-003",
    name: "3. Marine Plywood (BWP)",
    category: "plywood",
    description: "Premium boiling-water-proof (BWP) grade plywood with heavy chemical vacuum treatment for high-moisture setups.",
    features: [
      "100% boiling-water-proof (BWP) grade timber",
      "72-hour boiling test proof core integrity",
      "Extremely long lifespan for premium wet zones"
    ],
    specs: {
      "Ideal For": "Premium quality BWP grade plywood for high moisture & long life.",
      "Sizes Available": "8ft x 4ft | 7ft x 4ft | 6ft x 4ft",
      "Thickness Specs": "6mm | 9mm | 12mm | 16mm | 18mm | 19mm | 25mm",
      "Best Use": "Kitchen, Outdoor Furniture, Bathroom Cabinets, High Moisture Areas"
    },
    isPopular: true,
    imageAlt: "Premium dark-reddish Gurjan Marine Plywood sheet"
  },
  {
    id: "prod-ply-004",
    name: "4. Shuttering Plywood",
    category: "plywood",
    description: "Strong & durable concrete formwork plywood engineered for heavy civil slabs, beams, and scaffolding grids.",
    features: [
      "Excellent high load weight bearing capacity",
      "Resistance to mud, concrete slurry, and site moisture",
      "Saves costs with high repeat site uses"
    ],
    specs: {
      "Ideal For": "Strong & durable plywood used in construction for concrete shuttering.",
      "Sizes Available": "8ft x 4ft | 7ft x 4ft | 6ft x 4ft",
      "Thickness Specs": "12mm | 18mm | 19mm",
      "Best Use": "Construction Work, Slabs, Beams, Columns, Formwork"
    },
    isPopular: false,
    imageAlt: "Thick structural concrete shuttering plywood sheet"
  },
  {
    id: "prod-ply-005",
    name: "5. Film-Faced Plywood",
    category: "plywood",
    description: "Film faced surface plywood that yields completely smooth finishes in high-end architectural construction formwork.",
    features: [
      "Heavy mirror-smooth phenolic film coat",
      "Zero concrete absorption for swift demoulding",
      "Maximum reuse cycles in concrete molding"
    ],
    specs: {
      "Ideal For": "Film faced surface for smooth finish in construction formwork.",
      "Sizes Available": "8ft x 4ft",
      "Thickness Specs": "12mm | 18mm | 19mm",
      "Best Use": "Construction Formwork, Concrete Moulding, Repetitive Use"
    },
    isPopular: false,
    imageAlt: "Glossy black film faced concrete molding plywood"
  },
  {
    id: "prod-ply-006",
    name: "6. Block Board",
    category: "plywood",
    description: "Strong screw holding capacity wood block-board perfect for long vertical door shutters and sliding panels.",
    features: [
      "Uniform pine/hardwood seasoned block inserts",
      "Unmatched screw holding & doweling capability",
      "Absolutely zero warping over tall vertical stretches"
    ],
    specs: {
      "Ideal For": "Strong screw holding capacity. Best for doors, partitions, tables & furniture.",
      "Sizes Available": "8ft x 4ft | 7ft x 4ft | 6ft x 4ft",
      "Thickness Specs": "16mm | 18mm | 19mm | 25mm",
      "Best Use": "Doors, Tables, Shelves, Partitions, Wall Panels, Furniture"
    },
    isPopular: true,
    imageAlt: "Veneered wood block board cross section showing solid timber logs inside"
  },
  {
    id: "prod-ply-007",
    name: "7. MDF Board",
    category: "plywood",
    description: "Homogeneous fiber structure board with smooth surface, ideal for premium CNC routing, jali carvings and modern wardrobes.",
    features: [
      "Ultra-fine fiber matrix prevents edge chipping",
      "Splendid base for premium PU gloss colors and paints",
      "Highly adaptable for curved edge banding"
    ],
    specs: {
      "Ideal For": "Smooth surface board for premium furniture & interior work.",
      "Sizes Available": "8ft x 4ft",
      "Thickness Specs": "3mm | 6mm | 9mm | 12mm | 16mm | 18mm | 25mm",
      "Best Use": "CNC Cutting, Furniture, Wall Panels, Modular Kitchen, Interior Work"
    },
    isPopular: false,
    imageAlt: "Light brown MDF wood fiberboard"
  },
  {
    id: "prod-ply-008",
    name: "8. Particle Board",
    category: "plywood",
    description: "Highly economical and light engineered board designed for rapid budget cabinets, office divisions, and partitions.",
    features: [
      "Unbeatable material economy for low-impact setups",
      "Flawlessly flat base for clean decorative laminate covers",
      "Environmentally responsible recycled wood chip matrix"
    ],
    specs: {
      "Ideal For": "Economical board for general furniture and interior applications.",
      "Sizes Available": "8ft x 4ft",
      "Thickness Specs": "9mm | 12mm | 16mm | 18mm | 25mm",
      "Best Use": "Budget Furniture, Shelves, Office Furniture, Cabinets"
    },
    isPopular: false,
    imageAlt: "Standard chipboard particle board sample"
  },
  {
    id: "prod-ply-009",
    name: "9. Decorative / Veneer Plywood",
    category: "plywood",
    description: "Rich natural wood veneer sliced from rare logs to introduce prime high-end organic grain textures into premium villas.",
    features: [
      "Natural premium hardwood timber aesthetic face",
      "Lacquers beautifully to a glorious deep glass shine",
      "Increases modern home furniture values leaps and bounds"
    ],
    specs: {
      "Ideal For": "Natural wood look & premium finish for luxury furniture & interiors.",
      "Sizes Available": "8ft x 4ft",
      "Thickness Specs": "4mm | 6mm | 9mm | 12mm | 18mm",
      "Best Use": "Premium Furniture, Wall Panels, Doors, Interiors, Decorative Work"
    },
    isPopular: true,
    imageAlt: "Striking natural Walnut veneer board highlighting complex wood waves"
  },
  {
    id: "prod-ply-010",
    name: "10. Flexible Plywood",
    category: "plywood",
    description: "Flexible, bendable plywood designed to form tight, graceful curves on high-concept arches, counters, and round panels.",
    features: [
      "Bends effortlessly without splintering or stress cracks",
      "Allows organic flowing lines in modular reception counters",
      "Maintains absolute structural stability after gluing"
    ],
    specs: {
      "Ideal For": "Flexible & bendable plywood for curved furniture & creative designs.",
      "Sizes Available": "8ft x 4ft",
      "Thickness Specs": "4mm | 6mm | 8mm | 12mm",
      "Best Use": "Curved Furniture, Arches, Counters, Decorative Panels, Interiors"
    },
    isPopular: false,
    imageAlt: "Veneered sheet bending smoothly to form a tight curve"
  },

  // --- FEVICOL & ADHESIVES CATEGORY (FROM REFERENCE CHART 2) ---
  {
    id: "prod-adh-fevsh",
    name: "Fevicol SH - Wood Adhesive",
    category: "adhesives",
    description: "The classic, legendary white synthetic resin wood glue ensuring a durable bond for standard furniture. Strong initial tack & interior grade.",
    features: [
      "Legendary high bond strength exceeding wood-fiber limits",
      "Excellent initial tack prevents core shifts during clamping",
      "Interior grade formula for lifelong furniture endurance"
    ],
    specs: {
      "Ideal For": "All types of wood, plywood, block board, MDF, particle board, laminates, veneers & hardboard.",
      "Best Use": "Furniture | Plywood | Laminates | Carpentry",
      "Features": "Strong initial tack | High bond strength | Interior grade",
      "Available Sizes": "50g | 125g | 250g | 500g | 1kg | 2kg | 5kg | 10kg | 20kg | 30kg | 50kg"
    },
    isPopular: true,
    imageAlt: "Official yellow Fevicol SH synthetic resin tub"
  },
  {
    id: "prod-adh-fevmarine",
    name: "Fevicol Marine - Waterproof Adhesives",
    category: "adhesives",
    description: "State-of-the-art 100% waterproof PVA adhesive. Crucial for kitchens, bathrooms, damp walls and outdoor furniture.",
    features: [
      "100% Water resistant adhesive barrier protection",
      "Ideal for premium BWP Marine plywood and wet locations",
      "Extra strong and durable bond preventing edge peels"
    ],
    specs: {
      "Ideal For": "Marine plywood, kitchen, bathroom & outdoor furniture.",
      "Best Use": "Marine Plywood | Kitchen | Bathroom | Outdoor Furniture",
      "Water Resistance": "100% Waterproof | Extra strong & long lasting",
      "Available Sizes": "500g | 1kg | 2kg | 5kg | 20kg"
    },
    isPopular: true,
    imageAlt: "Green label Fevicol Marine waterproof adhesive tub"
  },
  {
    id: "prod-adh-fevheatx",
    name: "Fevicol HeatX / PUR Adhesive",
    category: "adhesives",
    description: "Fast-setting high strength adhesive designed for edge banding, modular kitchen furniture, and areas facing direct kitchen stovetop heat.",
    features: [
      "Unmatched resistance to direct heat (up to 170°C)",
      "Ultra-fast 2-hour bonding time speeds up workshop output",
      "Perfect for high pressure vertical laminate paneling"
    ],
    specs: {
      "Ideal For": "Edge banding, plywood, MDF, laminates & modular furniture.",
      "Best Use": "Edge Banding | Modular Furniture | Plywood | Laminates",
      "Properties": "High strength | Water resistant | Fast setting",
      "Available Packings": "1kg | 2kg | 5kg | 10kg | 20kg | 50kg"
    },
    isPopular: false,
    imageAlt: "Purple label Fevicol HeatX adhesive tub"
  },

  // --- LAMINATES CATEGORY (10 PRODUCTS FROM REFERENCE CHART 3) ---
  {
    id: "prod-lam-001",
    name: "1. Woodgrain Laminates",
    category: "laminates",
    description: "Elegant mica sheets featuring natural wood look with rich lifelike grains & timeless classic design appeal.",
    features: [
      "Embossed ridges mimic actual teak & oak fibers",
      "Resistant to light scratches, tea spills and cup stains",
      "Evergreen aesthetic suitable for elegant home wardrobes"
    ],
    specs: {
      "Aesthetic Description": "Natural wood look with rich grains & timeless appeal.",
      "Colors Available": "Teak, Walnut, Oak, Maple, Cherry",
      "Texture Group": "Woodgrain, Embossed, Natural",
      "Best Use": "Furniture, Cabinets, Doors, Wall Panels"
    },
    isPopular: true,
    imageAlt: "Sophisticated wood grained laminate sheets layered neatly"
  },
  {
    id: "prod-lam-002",
    name: "2. Matte Solid Colors",
    category: "laminates",
    description: "Clean, anti-fingerprint elegant matte colors delivering a premium contemporary Scandinavian look to modern homes.",
    features: [
      "Zero light glare reflection for eye-safe luxury looks",
      "Special anti-fingerprint surface chemistry leaves no oil prints",
      "Highly scratch-proof durable shield"
    ],
    specs: {
      "Aesthetic Description": "Elegant matte finish for a modern, sophisticated look.",
      "Colors Available": "White, Beige, Grey, Black, Blue & more",
      "Texture Group": "Matte, Smooth, Anti-Fingerprint",
      "Best Use": "Modular Kitchen, Wardrobes, Offices"
    },
    isPopular: false,
    imageAlt: "Slate grey matte solid color laminate background"
  },
  {
    id: "prod-lam-003",
    name: "3. Glossy Solid Colors",
    category: "laminates",
    description: "Striking high-gloss solid laminates designed to create vibrant, joyful and energetic interior spaces with maximum color depth.",
    features: [
      "Incredible mirror-like light reflectivity",
      "Thick premium finish resists color fading under harsh lights",
      "Extremely wash-resistant surface paint"
    ],
    specs: {
      "Aesthetic Description": "High-gloss shine for vibrant & striking interiors.",
      "Colors Available": "Red, Yellow, White, Green, Blue, Black",
      "Texture Group": "Glossy, Smooth, Reflective",
      "Best Use": "Kitchens, Showrooms, Retail Spaces"
    },
    isPopular: false,
    imageAlt: "Vibrant high-gloss colored laminate layout"
  },
  {
    id: "prod-lam-004",
    name: "4. Marble / Stone Finish Laminates",
    category: "laminates",
    description: "Luxury Italian stone and high-contrast marble designs providing a rich premium feel without heavy masonry weights.",
    features: [
      "Stunning high-resolution vein lines mimic premium marble",
      "Excellent countertop thermal resistance",
      "Anti-acid and anti-stain for easy maintenance"
    ],
    specs: {
      "Aesthetic Description": "Luxurious stone & marble looks for premium spaces.",
      "Colors Available": "White Marble, Black Marble, Grey, Beige",
      "Texture Group": "Stone, Marble, Slate, Matt",
      "Best Use": "TV Units, Countertops, Wall Cladding"
    },
    isPopular: true,
    imageAlt: "Magnificent white marble print luxury laminate"
  },
  {
    id: "prod-lam-005",
    name: "5. Fabric / Textile Finish Laminates",
    category: "laminates",
    description: "Soft tactile feel laminates mimicking structural weaves and lines, creating cozy bedroom closets and wardrobe linings.",
    features: [
      "Delicate woven fabric textures that feel real to touch",
      "Adds a warm texture contrast to plain solid panels",
      "Highly dust repellent and easy to clean"
    ],
    specs: {
      "Aesthetic Description": "Soft textile feel with subtle woven textures.",
      "Colors Available": "Beige, Grey, Brown, Charcoal, Blue",
      "Texture Group": "Fabric, Linen, Woven, Textured",
      "Best Use": "Wardrobes, Wall Panels, Office Furniture"
    },
    isPopular: false,
    imageAlt: "Cozy linen textile structure laminate sample"
  },
  {
    id: "prod-lam-006",
    name: "6. Abstract / Designer Laminates",
    category: "laminates",
    description: "Creative modern geometric patterns and gold-line abstract arts to form magnificent focal points in living rooms.",
    features: [
      "Artistic modern visual patterns for unique homes",
      "Created by lead product designers to match modern architecture",
      "Excellent resistance to house chemical wipes"
    ],
    specs: {
      "Aesthetic Description": "Creative patterns & artistic designs for unique interiors.",
      "Colors Available": "Multiple Designer Combinations",
      "Texture Group": "Matte, Textured, Embossed",
      "Best Use": "Feature Walls, Partitions, Designer Furniture"
    },
    isPopular: false,
    imageAlt: "Contemporary abstract geometric luxury laminate pane"
  },
  {
    id: "prod-lam-007",
    name: "7. Metallic Finish Laminates",
    category: "laminates",
    description: "Brushed aluminum, gold, and copper foil layers offering a clean contemporary industrial style to showrooms and elevators.",
    features: [
      "Real metallic anodized surface foil",
      "Smudge-proof brushed styling resists fingerprints",
      "Creates a pristine high-tech corporate appearance"
    ],
    specs: {
      "Aesthetic Description": "Brushed metal looks for a sleek & contemporary style.",
      "Colors Available": "Silver, Gold, Bronze, Copper, Steel",
      "Texture Group": "Brushed, Metallic, Reflective",
      "Best Use": "Commercial Spaces, Elevators, Decor Panels"
    },
    isPopular: false,
    imageAlt: "Brushed gold royal metallic sheet laminate"
  },
  {
    id: "prod-lam-008",
    name: "8. Suede / Soft-Touch Laminates",
    category: "laminates",
    description: "Velvety suede felt touch sheets that offer cozy comfort for premium bedroom furniture and sliding closets.",
    features: [
      "Seductive velvety touch feels exceptionally comfy",
      "Self-healing surface recovers from minor flat pressures",
      "Luxurious matte appearance avoids glare entirely"
    ],
    specs: {
      "Aesthetic Description": "Velvety soft-touch feel for premium, warm interiors.",
      "Colors Available": "Taupe, Grey, Blue, Green, Brown",
      "Texture Group": "Suede, Soft-Touch, Matte",
      "Best Use": "Bedrooms, Wardrobes, Premium Furniture"
    },
    isPopular: true,
    imageAlt: "Velvety sage green soft-touch laminate"
  },
  {
    id: "prod-lam-009",
    name: "9. High-Gloss Decorative Laminates",
    category: "laminates",
    description: "Magnificent high-gloss dark woods and metallic tones creating deep glass reflections for high-profile dining and cabinets.",
    features: [
      "Highest luster achievable on laminate sheets",
      "Resembles expensive piano wood finishes flawlessly",
      "Treated with custom anti-stain and light reflecting elements"
    ],
    specs: {
      "Aesthetic Description": "High-gloss luxury finishes for a rich & elegant look.",
      "Colors Available": "Wood, Solid, Marble, Metallic Tones",
      "Texture Group": "High-Gloss, Mirror-Like, Smooth",
      "Best Use": "Premium Furniture, TV Units, Wall Panels"
    },
    isPopular: false,
    imageAlt: "Deep polished royal mahogany wood high gloss laminate"
  },
  {
    id: "prod-lam-010",
    name: "10. Digital / Pattern Laminates",
    category: "laminates",
    description: "Modern UV digital prints with cheerful patterns, motifs and prints perfect for youthful cafes, kids study tables and walls.",
    features: [
      "Stunning high definition fade-proof patterns",
      "Creates playful customized themes instantly",
      "Washes down clean with common detergents"
    ],
    specs: {
      "Aesthetic Description": "Trendy digital prints for stylish & vibrant spaces.",
      "Colors Available": "Floral, Geometric, Abstract, Nature Prints",
      "Texture Group": "Matte, Glossy, Textured",
      "Best Use": "Kids Rooms, Cafes, Feature Walls"
    },
    isPopular: false,
    imageAlt: "Vibrant botanical printed digital laminate sheet"
  },

  // --- HARDWARE, FITTINGS, PIPES & FASTENERS (RETAINED FINE RE-ALIGNED SELECTION) ---
  {
    id: "prod-hard-001",
    name: "SilentForce Soft-Close Hydraulic Hinge Set",
    category: "hardware",
    description: "State-of-the-art clip-on hydraulic hinges designed for effortless, ultra-quiet cabinet door closure.",
    features: [
      "SS304 Rustproof Grade construction",
      "Variable damping force selection",
      "Tested for over 100,000 opening cycles"
    ],
    specs: {
      "Opening Angle": "105 Degrees",
      "Crank Level": "Full Overlay, Half Overlay, Inset",
      "Warranty": "5-Year Replacement Warranty"
    },
    isPopular: true,
    imageAlt: "Shiny gold-brass toned heavy hydraulic hinges on wooden frame"
  },
  {
    id: "prod-hard-002",
    name: "SleekLine Soft-Close Drawer Runners",
    category: "hardware",
    description: "Heavy-duty telescopic ball-bearing slides with full extension drawer access.",
    features: [
      "Tested for load capacities up to 45kg",
      "Smooth double-spring damper mechanism",
      "Zero rattle lateral stability"
    ],
    specs: {
      "Lengths Available": "10 inch to 24 inch",
      "Material": "Cold-rolled zinc steel profile",
      "Damping System": "Liquid Silicon Hydro-Damper"
    },
    isPopular: false,
    imageAlt: "Steel metal telescopic drawer slides reflecting warm light"
  },
  {
    id: "prod-pip-001",
    name: "StrongFlow CPVC SDR-11 Pressure Pipe",
    category: "pipes-fittings",
    description: "Next-gen hot and cold water transport CPVC pipes designed to resist scaling and chemical scaling.",
    features: [
      "Tolerates hot water up to 93°C",
      "High impact resistance with thick SDR 11 walls",
      "Joint jointing is chemical-welded to prevent leaks"
    ],
    specs: {
      "Diameters": "1/2 inch to 2 inch outer diameter",
      "Material": "Non-toxic food grade CPVC Compound",
      "Standards": "ASTM D2846 compliant"
    },
    isPopular: false,
    imageAlt: "Clean light beige CPVC pipes and gold brass valves grouped together"
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Ar. Rajesh Shekhawat",
    role: "Interior Designer",
    rating: 5,
    text: "Mohit Plywood is our primary supplier for custom wardrobes and designer furniture in Sikar. Their 1.2mm super-matte laminate and premium wood selections are absolutely unmatched in Rajasthan. No cracking, perfect seasonal tolerance, and beautiful finishes.",
    location: "Sikar City",
    projectCompleted: "Premium Modular Kitchen & 4BHK Villa Masterwork"
  },
  {
    id: "rev-2",
    name: "Vikram Saini",
    role: "Contractor",
    rating: 5,
    text: "We ordered 800 sheets of IS:710 Marine Grade Plywood and quick-bonding wood resins for our commercial hotel project in Laxmangarh. Same-day shipping, outstanding support, lightning-fast delivery to the construction site, and reliable bulk pricing.",
    location: "Laxmangarh",
    projectCompleted: "Saini Commercial Plaza & Residency"
  },
  {
    id: "rev-3",
    name: "Satish Jangid",
    role: "Carpenter",
    rating: 5,
    text: "For over 10 years, I have bought all my hinges, soft-close sliders, and synthetic resins from Mohit Bhai. Their brass locks and wood-joining adhesives are exceptionally premium. If there is a rare defect, they replace it instantly. Truly builder-friendly!",
    location: "Losal Town",
    projectCompleted: "Carpenter Guild Chief & Furniture Craftsman"
  },
  {
    id: "rev-4",
    name: "Meenakshi Kanwar",
    role: "Homeowner",
    rating: 5,
    text: "Renovating our dream family home in Sujangarh was overwhelming, but the staff here showed us full laminate sheets rather than tiny chips. This helped us select lovely kitchen handles and micas that guests adore. Very patient and wholesale rates!",
    location: "Sujangarh",
    projectCompleted: "Haveli-Modern Fusion Bungalow"
  }
];

export const FAQ_LIST: ProjectFaq[] = [
  {
    question: "Do you deliver bulk plywood and hardware directly to construction sites across the Shekhawati region?",
    answer: "Yes, we operate a local delivery network. We provide fast directly-to-site delivery within Losal, Sikar, Laxmangarh, Didwana, Kuchaman, Sujangarh, Nawalgarh, Fatehpur, and nearby villages based on order volume."
  },
  {
    question: "Why should we choose IS:710 Marine Plywood for houses in Rajasthan?",
    answer: "Our IS:710 Grade Plywood is boiling-water-proof (BWP) and chemical-treated, meaning it withstands Rajasthan's severe seasonal temperature swings (extreme summer heat and winter cold) without cracking or warping. It is specifically vacuum-pressured for termite resistance."
  },
  {
    question: "Can local carpenters, contractors, and builders get a wholesale discount?",
    answer: "Absolutely! We run a dedicated trade partnership program for local contractors, Sutar/carpenter networks, and civil developers. Register your requirement list or call Mohit Bhai directly to enjoy special B2B discount tiers."
  },
  {
    question: "Do you stock soft-close hydraulic locks, fancy kitchen baskets, and designer handles?",
    answer: "Yes, we stock next-gen modular kitchen fittings, heavy-duty soft-close drawer slides, brass security locks, royal-matte laminates, decorative handles, paints, screws, fasteners, and all kinds of premium hardware accessories."
  }
];

// Strategic and Growth Data used in the Administrative Portal / Owner Overlay
export const SEO_KEYWORDS = [
  { term: "Plywood shop in Losal", purpose: "Capturing instant high-intent local customer queries." },
  { term: "Hardware shop in Losal", purpose: "Dominating Google Maps 'near-me' walk-ins for premium fittings." },
  { term: "Plywood supplier in Shekhawati", purpose: "Targeting high-volume contractors and villa builders." },
  { term: "Hardware supplier in Shekhawati", purpose: "Enabling local modular kitchen designers to request bulk price quotes." },
  { term: "Laminates and furniture materials in Rajasthan", purpose: "Attracting luxury homeowners looking for trending designers collections." },
  { term: "Plywood and hardware near Sikar", purpose: "Positioning Mohit Plywood as the central district distribution hub." },
  { term: "Furniture raw material supplier in Shekhawati", purpose: "Engaging professional carpenters, craft workshops, and furniture makers." }
];

export const GOOGLE_BUSINESS_TIPS = [
  "Google Maps Name: Use 'Mohit Plywood - Losal, Sikar' as the business name; add plywood, hardware, laminates, and furniture raw materials in categories and description.",
  "Photos of Shop: Upload high-resolution images of your premium wardrobe handles and high-gloss laminate sheets to drive physical walk-ins.",
  "Shekhawati Service Areas: Explicitly add Losal, Sikar, Laxmangarh, Sujangarh, Didwana, and Nawalgarh to your Google Business service area settings.",
  "Carpenter Reviews: Share your Google map review link with local carpenters (Sutars) right after a checkout to build local authority."
];

export const SEVEN_DAY_PLAN = [
  { day: "Day 1", title: "Launch WhatsApp Catalog", task: "Create custom product links inside WhatsApp Business matching the online catalog of Mohit Plywood to fast-track buyer replies." },
  { day: "Day 2", title: "Optimize Google Maps PIN in Losal", task: "Update the store's exact coordinates on Didwana Road, Losal, and list correct business hours." },
  { day: "Day 3", title: "Outreach to Local Builders", task: "Send digital link of this new interactive showroom catalog to major property developers in Sikar and Shekhawati." },
  { day: "Day 4", title: "Initiate Carpenter Engagement Meet", task: "Invite premium carpenters in the Losal/Nechwa region for a brief showcase of modular kitchen hydraulic hinges and high-gloss laminate sheets." },
  { day: "Day 5", title: "Launch Local Facebook/Instagram Ads", task: "Target high-end building owners within a 30km radius of Losal with handles and luxurious laminate product images." },
  { day: "Day 6", title: "Collect Google Customer Reviews", task: "Incentivize your regular contractor customers in Sikar to write positive reviews about your fast site delivery support." },
  { day: "Day 7", title: "Review B2B Estimate Leads", task: "Check the 'Get Quote' submissions from the website request engine to follow up on bulk timber pricing leads." }
];

export const THIRTY_DAY_PLAN = [
  { week: "Week 1", title: "Regional Builder Account Setup", task: "Present actual plywood strength certificates and wholesale catalogs to 10 local active construction engineering managers across Sikar district." },
  { week: "Week 2", title: "Modular Showroom Display Creation", task: "Setup physical modular cabinet mockups within your physical Losal showroom matching our online Categories list." },
  { week: "Week 3", title: "Inaugurate Carpenter referral Scheme", task: "Issue branded loyalty referral notebooks to local carpentry guilds to track loyalty rewards." },
  { week: "Week 4", title: "Local SEO Dominance Campaign", task: "Launch highly concentrated Search Ads targeting 'best plywood store near me' and 'wholesale hardware in Sikar' to dominate regional search." }
];

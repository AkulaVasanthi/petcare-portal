import { Product, Doctor, EducationalGuide, PetCategory } from "./types";

export const PET_CATEGORIES: PetCategory[] = [
  "Dog",
  "Cat",
  "Bird",
  "Rabbit",
  "Fish",
  "Horse",
  "Reptile",
  "Exotic Pets",
  "Farm Animals",
  "Small Mammals"
];

export const MOCK_PRODUCTS: Product[] = [
  // --- FOOD ---
  {
    id: "p-food-1",
    name: "Premium Puppy Kibble",
    category: "food",
    subcategory: "Dog Food",
    price: 1499,
    image: "https://images.unsplash.com/photo-1585499103188-5972689650b2?w=500&auto=format&fit=crop&q=60",
    rating: 4.8,
    reviewsCount: 124,
    description: "High protein blend tailored for growing puppies with active bone and muscle growth.",
    petCategory: "Dog"
  },
  {
    id: "p-food-2",
    name: "Grain-Free Salmon Cat Food",
    category: "food",
    subcategory: "Cat Food",
    price: 1299,
    image: "https://images.unsplash.com/photo-1569591159212-b02ea8a9f239?w=500&auto=format&fit=crop&q=60",
    rating: 4.7,
    reviewsCount: 98,
    description: "Packed with real salmon and essential Omega-3 fatty acids for a shiny coat and skin protection.",
    petCategory: "Cat"
  },
  {
    id: "p-food-3",
    name: "Nutri-Seed Bird Blend",
    category: "food",
    subcategory: "Bird Food",
    price: 499,
    image: "https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=500&auto=format&fit=crop&q=60",
    rating: 4.5,
    reviewsCount: 52,
    description: "Premium seeds and fortified vitamins tailored for colorful parakeets and canaries.",
    petCategory: "Bird"
  },
  {
    id: "p-food-4",
    name: "Timothy Hay Pellets",
    category: "food",
    subcategory: "Rabbit Food",
    price: 649,
    image: "https://images.unsplash.com/photo-1535268647977-a403b69fc756?w=500&auto=format&fit=crop&q=60",
    rating: 4.9,
    reviewsCount: 76,
    description: "High-fiber sweet grass pellets perfect for optimal digestion in rabbits and guinea pigs.",
    petCategory: "Rabbit"
  },
  {
    id: "p-food-5",
    name: "Super-Flakes Fish Food",
    category: "food",
    subcategory: "Fish Food",
    price: 299,
    image: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=500&auto=format&fit=crop&q=60",
    rating: 4.4,
    reviewsCount: 43,
    description: "Nutritious color-enhancing flakes that won't cloud aquarium water.",
    petCategory: "Fish"
  },
  {
    id: "p-food-6",
    name: "Active Equine Sweet Feed",
    category: "food",
    subcategory: "Horse Feed",
    price: 3499,
    image: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?w=500&auto=format&fit=crop&q=60",
    rating: 4.9,
    reviewsCount: 38,
    description: "Fortified oat, barley, and molasses feed optimized for hard-working ranch and racehorses.",
    petCategory: "Horse"
  },

  // --- MEDICINE ---
  {
    id: "p-med-1",
    name: "Flea & Tick Spot Treatment",
    category: "medicine",
    subcategory: "Flea & Tick",
    price: 899,
    image: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=500&auto=format&fit=crop&q=60",
    rating: 4.6,
    reviewsCount: 154,
    description: "Fast-acting topical treatment that eliminates and repels fleas, ticks, and chewing lice.",
    petCategory: "Dog"
  },
  {
    id: "p-med-2",
    name: "Multi-Vitamin Hip & Joint Supplement",
    category: "medicine",
    subcategory: "Supplements",
    price: 1199,
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=500&auto=format&fit=crop&q=60",
    rating: 4.8,
    reviewsCount: 210,
    description: "Glucosamine and Chondroitin chewable tablets to promote mobility and ease joint stiffness.",
    petCategory: "Dog"
  },
  {
    id: "p-med-3",
    name: "Dewormer Syrup for Cats",
    category: "medicine",
    subcategory: "General Medicines",
    price: 450,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=60",
    rating: 4.5,
    reviewsCount: 88,
    description: "Broad-spectrum liquid dewormer targeting roundworms and hookworms safely.",
    petCategory: "Cat"
  },
  {
    id: "p-med-4",
    name: "Calcium Booster Drops",
    category: "medicine",
    subcategory: "Vitamins",
    price: 350,
    image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=500&auto=format&fit=crop&q=60",
    rating: 4.7,
    reviewsCount: 39,
    description: "Soluble calcium supplement drops supporting strong egg shells and bone structure for birds and reptiles.",
    petCategory: "Reptile"
  },

  // --- ACCESSORIES ---
  {
    id: "p-acc-1",
    name: "Padded Comfort Harness",
    category: "accessories",
    subcategory: "Collars & Leashes",
    price: 799,
    image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=500&auto=format&fit=crop&q=60",
    rating: 4.7,
    reviewsCount: 165,
    description: "No-pull ergonomic chest harness with reflective piping for safe night strolls.",
    petCategory: "Dog"
  },
  {
    id: "p-acc-2",
    name: "Orthopedic Memory Foam Bed",
    category: "accessories",
    subcategory: "Beds",
    price: 2499,
    image: "https://images.unsplash.com/photo-1541599540903-216a46ca1fc0?w=500&auto=format&fit=crop&q=60",
    rating: 4.9,
    reviewsCount: 232,
    description: "Ultra-plush medical grade orthopedic foam designed for joint relief and deep sleep comfort.",
    petCategory: "Cat"
  },
  {
    id: "p-acc-3",
    name: "Cat Scratch Tree Tower",
    category: "accessories",
    subcategory: "Toys",
    price: 3299,
    image: "https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=500&auto=format&fit=crop&q=60",
    rating: 4.8,
    reviewsCount: 114,
    description: "Multi-level sisal covered posts with sleeping platforms and play mice hanging toys.",
    petCategory: "Cat"
  },

  // --- SMART PRODUCTS ---
  {
    id: "p-smart-1",
    name: "GPS Location Tracker Collar",
    category: "smart",
    subcategory: "GPS Trackers",
    price: 3999,
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=500&auto=format&fit=crop&q=60",
    rating: 4.6,
    reviewsCount: 89,
    description: "Real-time global tracking with escape alerts and health activity logs via mobile app.",
    petCategory: "Dog"
  },
  {
    id: "p-smart-2",
    name: "Automatic Wifi Feeder",
    category: "smart",
    subcategory: "Smart Feeders",
    price: 5499,
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=500&auto=format&fit=crop&q=60",
    rating: 4.7,
    reviewsCount: 102,
    description: "Schedule portion-controlled pet meals remotely. High-capacity container with voice calling.",
    petCategory: "Cat"
  },
  {
    id: "p-smart-3",
    name: "Night-Vision Pet Camera",
    category: "smart",
    subcategory: "Pet Cameras",
    price: 4599,
    image: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?w=500&auto=format&fit=crop&q=60",
    rating: 4.5,
    reviewsCount: 74,
    description: "1080p pan-tilt camera with two-way audio, automatic treat tossing, and barking alerts.",
    petCategory: "Dog"
  }
];

export const MOCK_DOCTORS: Doctor[] = [
  {
    id: "d-1",
    name: "Dr. Ananya Sharma",
    specialty: "Surgeon & Orthopedics",
    rating: 4.9,
    experience: "12 years",
    clinic: "Paws & Claws Super-Specialty Hospital",
    distance: "1.8 km away",
    image: "https://images.unsplash.com/photo-1594824813573-246434de83fb?w=500&auto=format&fit=crop&q=60",
    status: "Available",
    price: 499
  },
  {
    id: "d-2",
    name: "Dr. Vikram Malhotra",
    specialty: "Dermatologist & Allergies",
    rating: 4.8,
    experience: "9 years",
    clinic: "The Pet Skin & Hair Clinic",
    distance: "3.2 km away",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&auto=format&fit=crop&q=60",
    status: "Available",
    price: 550
  },
  {
    id: "d-3",
    name: "Dr. Sarah D'Souza",
    specialty: "Feline Behavior Specialist",
    rating: 4.9,
    experience: "14 years",
    clinic: "Happy Whiskers Cozy Clinic",
    distance: "4.5 km away",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&auto=format&fit=crop&q=60",
    status: "Available",
    price: 600
  },
  {
    id: "d-4",
    name: "Dr. Rajesh Verma",
    specialty: "Avian & Reptile Nutritionist",
    rating: 4.7,
    experience: "8 years",
    clinic: "Exotic Tails Vet Clinic",
    distance: "5.1 km away",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&auto=format&fit=crop&q=60",
    status: "Busy",
    price: 650
  },
  {
    id: "d-5",
    name: "Dr. Emily Watson",
    specialty: "Large Animals & Equine Vet",
    rating: 4.9,
    experience: "16 years",
    clinic: "Valley Green Farm Animal Hospital",
    distance: "12.4 km away",
    image: "https://images.unsplash.com/photo-1594824813573-246434de83fb?w=500&auto=format&fit=crop&q=60",
    status: "Available",
    price: 800
  }
];

export const MOCK_GUIDES: EducationalGuide[] = [
  {
    id: "g-1",
    title: "First-Time Dog Ownership Blueprint",
    category: "Beginner",
    petCategory: "Dog",
    readTime: "8 min read",
    content: "Bringing home a puppy is exciting! Start with crate training, a premium high-protein diet, and scheduled veterinary checks for immunization. Dog proof your home by concealing cables and removing plants like lilies or ivy which can be toxic. Establish a strict routine for potty training, feeding twice daily, and at least 30 minutes of energetic outdoor walking."
  },
  {
    id: "g-2",
    title: "Understanding Feline Hydration & Wet Food",
    category: "Beginner",
    petCategory: "Cat",
    readTime: "5 min read",
    content: "Cats have a naturally low thirst drive and historically absorbed moisture from prey. Chronic dehydration leads to kidney disease. Counter this by keeping fresh, running water fountains around the house and integrating premium wet food into their daily feeding schedules. Always keep water bowls separate from litter boxes, as cats are sensitive to scent contamination."
  },
  {
    id: "g-3",
    title: "A Beginner's Guide to Bird Cages & Setup",
    category: "Beginner",
    petCategory: "Bird",
    readTime: "6 min read",
    content: "An optimal bird enclosure needs to be wide enough for horizontal flying. Equip it with varying diameter wooden perches (rather than plastic) to prevent bumblefoot disease. Place cages away from direct sunlight drafts and strictly avoid using non-stick teflon pans in the house, as Teflon fumes are fatal to birds."
  },
  {
    id: "g-4",
    title: "Preventing Gastric Torsion (Bloat) in Large Breeds",
    category: "Advanced",
    petCategory: "Dog",
    readTime: "12 min read",
    content: "Bloat is a rapid, life-threatening condition where a dog's stomach fills with gas and twists. To prevent bloat, avoid vigorous exercise for 60 minutes before and after meals. Use slow-feed bowls to limit rapid air swallowing, and feed multiple small portions throughout the day rather than one large meal. Learn to recognize symptoms like unproductive vomiting and a hard, distended belly."
  },
  {
    id: "g-5",
    title: "Emergency Reptile Heat Stress Management",
    category: "Advanced",
    petCategory: "Reptile",
    readTime: "10 min read",
    content: "Reptiles are ectothermic and rely entirely on external thermal gradients. Overheating is fatal. Always establish a hot basking zone and a cool shaded zone with hide spots. Keep reliable digital probes at both ends. If thermal shock occurs, move the animal to a cool room and mist with lukewarm (never ice-cold) water."
  }
];

export const MOCK_BREED_LIBRARY = [
  {
    breed: "German Shepherd",
    petType: "Dog",
    lifespan: "9-13 Years",
    characteristics: "Loyal, courageous, alert, and highly trainable.",
    diseases: "Hip & Elbow Dysplasia, Degenerative Myelopathy, Bloat.",
    nutrition: "Requires rich high-performance protein with glucosamine for joint health.",
    exercise: "2 hours daily of active tracking, fetch, and mental simulation.",
    grooming: "Thick double coat. Needs weekly brushing, daily during shedding season."
  },
  {
    breed: "Siamese Cat",
    petType: "Cat",
    lifespan: "12-20 Years",
    characteristics: "Highly vocal, social, affectionate, and deeply playful.",
    diseases: "Amyloidosis, Asthma, Congenital heart defects.",
    nutrition: "High meat protein content with taurine for vital retinal health.",
    exercise: "Interactive string toys and vertical cat trees to jump.",
    grooming: "Short fine coat. Easy grooming: brush once a week."
  },
  {
    breed: "Cockatiel",
    petType: "Bird",
    lifespan: "10-15 Years",
    characteristics: "Whistles melodies, extremely cuddly, active, social.",
    diseases: "Respiratory infections, Fatty Liver disease (seed overload).",
    nutrition: "Pelleted base, supplementary fresh vegetables, cuttlebone calcium.",
    exercise: "At least 1-2 hours out of cage in safe closed spaces.",
    grooming: "Provide daily mist baths, clip nails when claw tips curve."
  },
  {
    breed: "Holland Lop",
    petType: "Rabbit",
    lifespan: "7-12 Years",
    characteristics: "Sweet, energetic, friendly, floppy long ears.",
    diseases: "Malocclusion (overgrown teeth), GI Stasis, ear mites.",
    nutrition: "80% Timothy hay, high quality pellets, leafy herbs.",
    exercise: "Needs free-roaming playtime inside a secure room.",
    grooming: "Weekly brushing, clean long ears carefully to check wax buildup."
  }
];

export const MOCK_TESTIMONIALS = [
  {
    quote: "PetCare AI saved my Golden Retriever, Rocky, during a midnight fever scare! The instant home remedies and dosage calculator calmed me down until the morning clinic appointment.",
    author: "Sneha Reddy",
    pet: "Rocky (Golden Retriever)",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=60"
  },
  {
    quote: "Finding specialized avian diets for my sick parakeet was incredibly difficult. The marketplace had exactly the formula recommended by Dr. Rajesh. Delivered within 3 hours!",
    author: "Pranav Kumar",
    pet: "Chirpy (Parakeet)",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=60"
  },
  {
    quote: "The breed scanner recognized my stray kitten's specific cat properties instantly and suggested a fiber diet that resolved her stomach issues. Truly magical care companion.",
    author: "Kavya Menon",
    pet: "Mimi (Persian Stray Mix)",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=60"
  }
];

export const MOCK_STATS = [
  { value: "15,000+", label: "Pets Served" },
  { value: "8,500+", label: "Vet Consultations" },
  { value: "45,000+", label: "Medicine Deliveries" },
  { value: "4.9 / 5", label: "Happy Customer Rating" }
];

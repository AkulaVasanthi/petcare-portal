export type PetCategory =
  | "Dog"
  | "Cat"
  | "Bird"
  | "Rabbit"
  | "Fish"
  | "Horse"
  | "Reptile"
  | "Exotic Pets"
  | "Farm Animals"
  | "Small Mammals";

export type Language = "English" | "Hindi" | "Telugu" | "Tamil" | "Kannada" | "Malayalam";

export interface User {
  email: string;
  name: string;
  phone: string;
  role: "user" | "admin";
}

export interface Vaccination {
  name: string;
  date: string;
  status: "Completed" | "Upcoming";
}

export interface PetProfile {
  id: string;
  name: string;
  category: PetCategory;
  breed: string;
  age: string;
  weight: string;
  allergies: string;
  vaccinations: Vaccination[];
}

export interface Appointment {
  id: string;
  userEmail: string;
  petName: string;
  petType: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  status: "Scheduled" | "Completed" | "Cancelled";
  type: "Online (Video)" | "Online (Voice)" | "Online (Chat)" | "In-Clinic";
}

export interface OrderItem {
  name: string;
  price: number;
  qty: number;
}

export interface Order {
  id: string;
  userEmail: string;
  items: OrderItem[];
  total: number;
  status: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  category: "food" | "medicine" | "accessories" | "smart";
  subcategory: string;
  price: number;
  image: string;
  rating: number;
  reviewsCount: number;
  description: string;
  petCategory: PetCategory;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  experience: string;
  clinic: string;
  distance: string;
  image: string;
  status: "Available" | "Busy" | "Offline";
  price: number;
}

export interface EducationalGuide {
  id: string;
  title: string;
  category: "Beginner" | "Advanced" | "Breed Library";
  petCategory: PetCategory;
  readTime: string;
  content: string;
}

export interface BreedDetail {
  breed: string;
  petType: string;
  confidence: number;
  characteristics: string[];
  lifespan: string;
  healthIssues: string[];
  diet: string;
  grooming: string;
}

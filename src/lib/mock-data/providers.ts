// Centralized mock provider data
// This will be replaced with real data from Supabase

export interface MockProvider {
  id: string;
  user_id: string;
  provider_type: "driver" | "guide" | "both";
  bio: string;
  languages: string[];
  specializations: string[];
  experience_years: number;
  verification_status: "pending" | "approved" | "rejected";
  is_active: boolean;
  average_rating: number;
  total_reviews: number;
  total_trips: number;
  location_city: string;
  location_region: string;
  created_at: string;
  updated_at: string;
  profile: { full_name: string; avatar_url: string | null };
  vehicle?: { vehicle_type: string; make: string; model: string; capacity: number };
  pricePerDay?: number;
  responseTime?: string;
}

export const mockDrivers: MockProvider[] = [
  {
    id: "1",
    user_id: "u1",
    provider_type: "driver",
    bio: "Professional driver with 10+ years of experience navigating the beautiful Northern Areas of Pakistan. Specializing in Karakoram Highway routes.",
    languages: ["Urdu", "English", "Burushaski"],
    specializations: [],
    experience_years: 10,
    verification_status: "approved",
    is_active: true,
    average_rating: 4.9,
    total_reviews: 128,
    total_trips: 450,
    location_city: "Gilgit",
    location_region: "Gilgit-Baltistan",
    created_at: "",
    updated_at: "",
    profile: { full_name: "Hassan Khan", avatar_url: null },
    vehicle: { vehicle_type: "suv", make: "Toyota", model: "Land Cruiser", capacity: 7 },
    pricePerDay: 15000,
    responseTime: "1 hour",
  },
  {
    id: "2",
    user_id: "u2",
    provider_type: "driver",
    bio: "Safe and reliable driver for all your travel needs. Expert in mountain driving with comfortable 4x4 vehicle.",
    languages: ["Urdu", "English", "Balti"],
    specializations: [],
    experience_years: 8,
    verification_status: "approved",
    is_active: true,
    average_rating: 4.8,
    total_reviews: 95,
    total_trips: 320,
    location_city: "Skardu",
    location_region: "Gilgit-Baltistan",
    created_at: "",
    updated_at: "",
    profile: { full_name: "Karim Shah", avatar_url: null },
    vehicle: { vehicle_type: "jeep", make: "Toyota", model: "Hilux", capacity: 5 },
    pricePerDay: 18000,
    responseTime: "2 hours",
  },
  {
    id: "3",
    user_id: "u3",
    provider_type: "both",
    bio: "Driver and local guide offering complete travel experiences in Hunza Valley. I know every hidden gem!",
    languages: ["Urdu", "English", "Burushaski", "Wakhi"],
    specializations: ["Cultural Tours", "Photography"],
    experience_years: 12,
    verification_status: "approved",
    is_active: true,
    average_rating: 5.0,
    total_reviews: 67,
    total_trips: 180,
    location_city: "Hunza",
    location_region: "Gilgit-Baltistan",
    created_at: "",
    updated_at: "",
    profile: { full_name: "Ali Raza", avatar_url: null },
    vehicle: { vehicle_type: "suv", make: "Toyota", model: "Prado", capacity: 7 },
    pricePerDay: 12000,
    responseTime: "30 min",
  },
  {
    id: "4",
    user_id: "u4",
    provider_type: "driver",
    bio: "Experienced driver for Swat Valley and KPK region. Comfortable sedan for family trips.",
    languages: ["Urdu", "Pashto", "English"],
    specializations: [],
    experience_years: 6,
    verification_status: "approved",
    is_active: true,
    average_rating: 4.7,
    total_reviews: 52,
    total_trips: 145,
    location_city: "Swat",
    location_region: "Khyber Pakhtunkhwa",
    created_at: "",
    updated_at: "",
    profile: { full_name: "Ahmed Khan", avatar_url: null },
    vehicle: { vehicle_type: "sedan", make: "Honda", model: "Civic", capacity: 4 },
    pricePerDay: 10000,
    responseTime: "1 hour",
  },
  {
    id: "5",
    user_id: "u5",
    provider_type: "driver",
    bio: "Large group specialist with Coaster bus. Perfect for tour groups and corporate trips.",
    languages: ["Urdu", "English", "Punjabi"],
    specializations: [],
    experience_years: 15,
    verification_status: "approved",
    is_active: true,
    average_rating: 4.6,
    total_reviews: 89,
    total_trips: 210,
    location_city: "Islamabad",
    location_region: "Islamabad",
    created_at: "",
    updated_at: "",
    profile: { full_name: "Imran Malik", avatar_url: null },
    vehicle: { vehicle_type: "coaster", make: "Toyota", model: "Coaster", capacity: 25 },
    pricePerDay: 35000,
    responseTime: "3 hours",
  },
  {
    id: "6",
    user_id: "u6",
    provider_type: "driver",
    bio: "Chitral specialist with extensive knowledge of Kalash Valley routes. Safe mountain driving guaranteed.",
    languages: ["Urdu", "English", "Chitrali"],
    specializations: [],
    experience_years: 9,
    verification_status: "approved",
    is_active: true,
    average_rating: 4.8,
    total_reviews: 43,
    total_trips: 98,
    location_city: "Chitral",
    location_region: "Khyber Pakhtunkhwa",
    created_at: "",
    updated_at: "",
    profile: { full_name: "Wazir Ahmad", avatar_url: null },
    vehicle: { vehicle_type: "jeep", make: "Mitsubishi", model: "Pajero", capacity: 7 },
    pricePerDay: 16000,
    responseTime: "2 hours",
  },
];

export const mockGuides: MockProvider[] = [
  {
    id: "g1",
    user_id: "ug1",
    provider_type: "guide",
    bio: "Certified tour guide with deep knowledge of Hunza Valley's history, culture, and hidden gems. Fluent in multiple languages.",
    languages: ["Urdu", "English", "Burushaski", "Wakhi"],
    specializations: ["Cultural Tours", "Historical Sites", "Photography Tours"],
    experience_years: 8,
    verification_status: "approved",
    is_active: true,
    average_rating: 4.9,
    total_reviews: 89,
    total_trips: 210,
    location_city: "Hunza",
    location_region: "Gilgit-Baltistan",
    created_at: "",
    updated_at: "",
    profile: { full_name: "Fazal Karim", avatar_url: null },
    pricePerDay: 8000,
    responseTime: "30 min",
  },
  {
    id: "g2",
    user_id: "ug2",
    provider_type: "guide",
    bio: "Adventure specialist and certified mountaineer. Expert in trekking routes around Skardu, K2 base camp, and Deosai.",
    languages: ["Urdu", "English", "Balti"],
    specializations: ["Adventure & Trekking", "Wildlife & Nature"],
    experience_years: 12,
    verification_status: "approved",
    is_active: true,
    average_rating: 5.0,
    total_reviews: 56,
    total_trips: 145,
    location_city: "Skardu",
    location_region: "Gilgit-Baltistan",
    created_at: "",
    updated_at: "",
    profile: { full_name: "Ibrahim Ali", avatar_url: null },
    pricePerDay: 10000,
    responseTime: "1 hour",
  },
  {
    id: "g3",
    user_id: "ug3",
    provider_type: "guide",
    bio: "Food and culture enthusiast. Join me for authentic culinary experiences and cultural immersion tours.",
    languages: ["Urdu", "English", "Punjabi"],
    specializations: ["Food & Culinary", "Cultural Tours"],
    experience_years: 5,
    verification_status: "approved",
    is_active: true,
    average_rating: 4.7,
    total_reviews: 67,
    total_trips: 120,
    location_city: "Lahore",
    location_region: "Punjab",
    created_at: "",
    updated_at: "",
    profile: { full_name: "Saad Hassan", avatar_url: null },
    pricePerDay: 6000,
    responseTime: "1 hour",
  },
  {
    id: "g4",
    user_id: "ug4",
    provider_type: "guide",
    bio: "Kalash Valley expert. Experience the unique culture, festivals, and traditions of the Kalash people.",
    languages: ["Urdu", "English", "Chitrali", "Kalasha"],
    specializations: ["Cultural Tours", "Religious Tourism"],
    experience_years: 10,
    verification_status: "approved",
    is_active: true,
    average_rating: 4.8,
    total_reviews: 45,
    total_trips: 95,
    location_city: "Chitral",
    location_region: "Khyber Pakhtunkhwa",
    created_at: "",
    updated_at: "",
    profile: { full_name: "Zarin Khan", avatar_url: null },
    pricePerDay: 7000,
    responseTime: "2 hours",
  },
  {
    id: "g5",
    user_id: "ug5",
    provider_type: "guide",
    bio: "Wildlife photographer and nature guide. Specializing in Deosai National Park and Khunjerab wildlife tours.",
    languages: ["Urdu", "English"],
    specializations: ["Wildlife & Nature", "Photography Tours"],
    experience_years: 7,
    verification_status: "approved",
    is_active: true,
    average_rating: 4.6,
    total_reviews: 38,
    total_trips: 78,
    location_city: "Gilgit",
    location_region: "Gilgit-Baltistan",
    created_at: "",
    updated_at: "",
    profile: { full_name: "Naveed Ahmed", avatar_url: null },
    pricePerDay: 9000,
    responseTime: "1 hour",
  },
];

// Helper functions
export function getFeaturedProviders(limit = 3): MockProvider[] {
  const allProviders = [...mockDrivers, ...mockGuides];
  return allProviders
    .sort((a, b) => b.average_rating - a.average_rating)
    .slice(0, limit);
}

export function getDrivers(): MockProvider[] {
  return mockDrivers.filter(
    (p) => p.provider_type === "driver" || p.provider_type === "both"
  );
}

export function getGuides(): MockProvider[] {
  return [...mockGuides, ...mockDrivers.filter((p) => p.provider_type === "both")];
}

export function getProviderById(id: string): MockProvider | undefined {
  return [...mockDrivers, ...mockGuides].find((p) => p.id === id);
}

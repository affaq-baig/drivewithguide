// User roles
export type UserRole = "traveler" | "provider" | "admin";

// Provider types
export type ProviderType = "driver" | "guide" | "both";

// Verification status
export type VerificationStatus = "pending" | "approved" | "rejected";

// Booking status
export type BookingStatus =
  | "pending"
  | "confirmed"
  | "paid"
  | "in_progress"
  | "completed"
  | "cancelled";

// Trip status
export type TripStatus = "scheduled" | "started" | "completed" | "cancelled";

// Vehicle types
export type VehicleType =
  | "sedan"
  | "suv"
  | "van"
  | "jeep"
  | "coaster"
  | "hiace";

// Pricing types
export type PricingType = "per_day" | "per_trip" | "per_hour";

// User profile
export interface Profile {
  id: string;
  email: string;
  full_name: string;
  phone: string | null;
  avatar_url: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

// Provider
export interface Provider {
  id: string;
  user_id: string;
  provider_type: ProviderType;
  bio: string | null;
  languages: string[];
  specializations: string[];
  experience_years: number;
  verification_status: VerificationStatus;
  is_active: boolean;
  average_rating: number;
  total_reviews: number;
  total_trips: number;
  location_city: string;
  location_region: string;
  created_at: string;
  updated_at: string;
  // Joined data
  profile?: Profile;
  vehicle?: Vehicle;
  pricing?: ProviderPricing[];
}

// Vehicle
export interface Vehicle {
  id: string;
  provider_id: string;
  vehicle_type: VehicleType;
  make: string;
  model: string;
  year: number;
  color: string;
  license_plate: string;
  capacity: number;
  features: string[];
  images: string[];
  created_at: string;
}

// Provider pricing
export interface ProviderPricing {
  id: string;
  provider_id: string;
  pricing_type: PricingType;
  base_price: number;
  description: string | null;
  created_at: string;
}

// Booking
export interface Booking {
  id: string;
  traveler_id: string;
  provider_id: string;
  start_date: string;
  end_date: string;
  pickup_location: string;
  dropoff_location: string | null;
  notes: string | null;
  status: BookingStatus;
  total_amount: number;
  platform_fee: number;
  created_at: string;
  updated_at: string;
  // Joined data
  provider?: Provider;
  traveler?: Profile;
}

// Review
export interface Review {
  id: string;
  booking_id: string;
  reviewer_id: string;
  provider_id: string;
  rating: number;
  comment: string | null;
  provider_response: string | null;
  created_at: string;
  // Joined data
  reviewer?: Profile;
}

// Location (GPS tracking)
export interface TripLocation {
  id: string;
  booking_id: string;
  latitude: number;
  longitude: number;
  speed: number | null;
  heading: number | null;
  recorded_at: string;
}

// Notification
export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: "booking" | "review" | "system" | "trip";
  is_read: boolean;
  action_url: string | null;
  created_at: string;
}

// Location reference
export interface Location {
  id: string;
  name: string;
  region: string;
  latitude: number;
  longitude: number;
  is_popular: boolean;
}

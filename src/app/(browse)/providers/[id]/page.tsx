import { notFound } from "next/navigation";
import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Badge, VerificationBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StarRating } from "@/components/ui/star-rating";
import {
  MapPin,
  Calendar,
  Car,
  Users,
  Shield,
  Clock,
  Star,
  MessageSquare,
  ChevronRight,
  Check,
  Compass,
  Languages,
  Award,
} from "lucide-react";

// Mock data - will be replaced with Supabase queries
const mockProvider: {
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
  profile: { full_name: string; avatar_url: string | null; phone: string };
  vehicle: {
    vehicle_type: string;
    make: string;
    model: string;
    year: number;
    color: string;
    capacity: number;
    features: string[];
    images: string[];
  };
  pricing: { pricing_type: string; base_price: number; description: string }[];
  reviews: {
    id: string;
    rating: number;
    comment: string;
    created_at: string;
    reviewer: { full_name: string; avatar_url: string | null };
  }[];
} = {
  id: "1",
  user_id: "u1",
  provider_type: "driver",
  bio: "Professional driver with 10+ years of experience navigating the beautiful Northern Areas of Pakistan. I specialize in the Karakoram Highway and know every scenic viewpoint, safe rest stop, and hidden gem along the way.\n\nI've safely transported thousands of tourists through mountain passes, including families with children and elderly passengers. Safety is my top priority, and I maintain my vehicle to the highest standards.\n\nWhether you're looking for adventure or a peaceful scenic drive, I'll make your journey comfortable and memorable.",
  languages: ["Urdu", "English", "Burushaski"],
  specializations: ["Mountain Routes", "Photography Tours", "Multi-day Trips"],
  experience_years: 10,
  verification_status: "approved" as const,
  is_active: true,
  average_rating: 4.9,
  total_reviews: 128,
  total_trips: 450,
  location_city: "Gilgit",
  location_region: "Gilgit-Baltistan",
  created_at: "2020-01-15",
  updated_at: "",
  profile: {
    full_name: "Hassan Khan",
    avatar_url: null,
    phone: "+92 300 1234567",
  },
  vehicle: {
    vehicle_type: "suv",
    make: "Toyota",
    model: "Land Cruiser",
    year: 2020,
    color: "White",
    capacity: 7,
    features: ["Air Conditioning", "Heater", "4WD", "GPS Navigation", "First Aid Kit", "USB Charging"],
    images: [],
  },
  pricing: [
    { pricing_type: "per_day", base_price: 15000, description: "Full day rate including fuel" },
  ],
  reviews: [
    {
      id: "r1",
      rating: 5,
      comment: "Hassan was an excellent driver! Very knowledgeable about the routes and made our trip to Hunza unforgettable. The Land Cruiser was comfortable and well-maintained.",
      created_at: "2 days ago",
      reviewer: { full_name: "John Smith", avatar_url: null },
    },
    {
      id: "r2",
      rating: 5,
      comment: "Safe driving, great communication, and the vehicle was very comfortable. Hassan knew all the best photo spots along the Karakoram Highway. Highly recommend!",
      created_at: "1 week ago",
      reviewer: { full_name: "Emma Wilson", avatar_url: null },
    },
    {
      id: "r3",
      rating: 4,
      comment: "Good experience overall. Hassan was punctual and professional. Would book again for future trips.",
      created_at: "2 weeks ago",
      reviewer: { full_name: "Ahmed Ali", avatar_url: null },
    },
  ],
};

export default function ProviderDetailPage() {
  // In real app, fetch provider from Supabase
  const provider = mockProvider;

  if (!provider) {
    notFound();
  }

  const isDriver = provider.provider_type === "driver" || provider.provider_type === "both";

  return (
    <main className="flex-1 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Profile Header */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                    <Avatar
                      size="2xl"
                      fallback={provider.profile.full_name}
                      src={provider.profile.avatar_url || undefined}
                    />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h1 className="text-h1 text-navy-900">
                          {provider.profile.full_name}
                        </h1>
                        <VerificationBadge status={provider.verification_status} />
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-4 text-body text-ink-muted">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {provider.location_city}, {provider.location_region}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {provider.experience_years} years experience
                        </span>
                      </div>

                      <div className="mt-3 flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <StarRating
                            value={provider.average_rating}
                            readonly
                            showValue
                          />
                          <span className="text-body text-ink-muted">
                            ({provider.total_reviews} reviews)
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <Badge variant="outline">
                          {isDriver ? (
                            <>
                              <Car className="h-3.5 w-3.5" />
                              {provider.provider_type === "both"
                                ? "Driver & Guide"
                                : "Driver"}
                            </>
                          ) : (
                            <>
                              <Compass className="h-3.5 w-3.5" />
                              Guide
                            </>
                          )}
                        </Badge>
                        <Badge variant="default">
                          <Award className="h-3.5 w-3.5" />
                          {provider.total_trips} trips completed
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* About */}
              <Card>
                <CardHeader>
                  <CardTitle>About</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-body text-ink whitespace-pre-line">
                    {provider.bio}
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-small font-medium text-ink-muted mb-2 flex items-center gap-2">
                        <Languages className="h-4 w-4" />
                        Languages
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {provider.languages.map((lang) => (
                          <Badge key={lang} variant="default" size="sm">
                            {lang}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {provider.specializations.length > 0 && (
                      <div>
                        <p className="text-small font-medium text-ink-muted mb-2 flex items-center gap-2">
                          <Award className="h-4 w-4" />
                          Specializations
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {provider.specializations.map((spec) => (
                            <Badge key={spec} variant="primary" size="sm">
                              {spec}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Vehicle - for drivers */}
              {isDriver && provider.vehicle && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Car className="h-5 w-5 text-brand-600" />
                      Vehicle
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="space-y-4">
                        <div>
                          <p className="text-h3 text-navy-900">
                            {provider.vehicle.make} {provider.vehicle.model}
                          </p>
                          <p className="text-body text-ink-muted">
                            {provider.vehicle.year} • {provider.vehicle.color}
                          </p>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-ink-muted" />
                            <span className="text-body">
                              {provider.vehicle.capacity} passengers
                            </span>
                          </div>
                          <Badge variant="outline" size="sm">
                            {provider.vehicle.vehicle_type.toUpperCase()}
                          </Badge>
                        </div>
                      </div>

                      <div>
                        <p className="text-small font-medium text-ink-muted mb-2">
                          Features
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          {provider.vehicle.features.map((feature) => (
                            <div
                              key={feature}
                              className="flex items-center gap-2 text-small text-ink"
                            >
                              <Check className="h-4 w-4 text-brand-500" />
                              {feature}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Reviews */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-amber-400" />
                    Reviews ({provider.total_reviews})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {provider.reviews.map((review) => (
                      <div
                        key={review.id}
                        className="border-b border-navy-100 pb-6 last:border-0 last:pb-0"
                      >
                        <div className="flex items-start gap-3">
                          <Avatar
                            size="md"
                            fallback={review.reviewer.full_name}
                            src={review.reviewer.avatar_url || undefined}
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <p className="text-body font-medium text-ink">
                                {review.reviewer.full_name}
                              </p>
                              <span className="text-small text-ink-faint">
                                {review.created_at}
                              </span>
                            </div>
                            <StarRating
                              value={review.rating}
                              readonly
                              size="sm"
                              className="mt-1"
                            />
                            <p className="mt-2 text-body text-ink-muted">
                              {review.comment}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {provider.total_reviews > 3 && (
                    <Button variant="outline" className="w-full mt-6">
                      View all {provider.total_reviews} reviews
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar - Booking Card */}
            <div className="lg:sticky lg:top-24 lg:self-start space-y-6">
              <Card>
                <CardContent className="p-6">
                  {/* Pricing */}
                  {provider.pricing.map((price) => (
                    <div key={price.pricing_type} className="mb-6">
                      <div className="flex items-baseline gap-2">
                        <span className="text-h1 text-navy-900">
                          PKR {price.base_price.toLocaleString()}
                        </span>
                        <span className="text-body text-ink-muted">
                          / {price.pricing_type.replace("per_", "")}
                        </span>
                      </div>
                      {price.description && (
                        <p className="text-small text-ink-muted mt-1">
                          {price.description}
                        </p>
                      )}
                    </div>
                  ))}

                  <Button className="w-full" size="lg" asChild>
                    <Link href={`/book/${provider.id}`}>
                      <Calendar className="h-4 w-4" />
                      Book Now
                    </Link>
                  </Button>

                  <Button variant="outline" className="w-full mt-3" asChild>
                    <Link href={`/contact/${provider.id}`}>
                      <MessageSquare className="h-4 w-4" />
                      Contact
                    </Link>
                  </Button>

                  {/* Trust indicators */}
                  <div className="mt-6 space-y-3 pt-6 border-t border-navy-200">
                    <div className="flex items-center gap-3 text-small text-ink-muted">
                      <Shield className="h-4 w-4 text-brand-500" />
                      <span>Identity verified</span>
                    </div>
                    <div className="flex items-center gap-3 text-small text-ink-muted">
                      <Car className="h-4 w-4 text-brand-500" />
                      <span>Vehicle inspected</span>
                    </div>
                    <div className="flex items-center gap-3 text-small text-ink-muted">
                      <Check className="h-4 w-4 text-brand-500" />
                      <span>Background checked</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Info */}
              <Card>
                <CardContent className="p-6 space-y-4">
                  <div className="flex justify-between">
                    <span className="text-body text-ink-muted">Response time</span>
                    <span className="text-body font-medium text-ink">
                      Within 1 hour
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-body text-ink-muted">Member since</span>
                    <span className="text-body font-medium text-ink">
                      January 2020
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-body text-ink-muted">Cancellation</span>
                    <span className="text-body font-medium text-ink">
                      Free up to 48h
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
    </main>
  );
}

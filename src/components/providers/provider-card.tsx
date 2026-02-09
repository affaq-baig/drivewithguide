import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Badge, VerificationBadge } from "@/components/ui/badge";
import { StarRating } from "@/components/ui/star-rating";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Car, Compass, Users, ChevronRight, Star } from "lucide-react";

interface ProviderData {
  id: string;
  provider_type: "driver" | "guide" | "both";
  bio?: string | null;
  languages: string[];
  verification_status: "pending" | "approved" | "rejected";
  average_rating: number;
  total_reviews: number;
  total_trips: number;
  location_city: string;
  location_region: string;
  profile?: { full_name: string; avatar_url: string | null };
  vehicle?: { vehicle_type: string; make: string; model: string; capacity: number };
}

interface ProviderCardProps {
  provider: ProviderData;
  variant?: "default" | "compact";
}

export function ProviderCard({ provider, variant = "default" }: ProviderCardProps) {
  const name = provider.profile?.full_name || "Provider";
  const avatarUrl = provider.profile?.avatar_url;

  const typeIcon = {
    driver: Car,
    guide: Compass,
    both: Users,
  }[provider.provider_type];

  const TypeIcon = typeIcon;

  const typeLabel = {
    driver: "Driver",
    guide: "Guide",
    both: "Driver & Guide",
  }[provider.provider_type];

  if (variant === "compact") {
    return (
      <Link href={`/providers/${provider.id}`}>
        <Card className="group transition-all duration-150 hover:shadow-md hover:border-slate-300">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Avatar size="lg" fallback={name} src={avatarUrl || undefined} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-slate-900 truncate">
                    {name}
                  </p>
                  {provider.verification_status === "approved" && (
                    <VerificationBadge status="approved" />
                  )}
                </div>
                <p className="text-sm text-slate-500 flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {provider.location_city}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <StarRating value={provider.average_rating} readonly size="sm" />
                  <span className="text-sm text-slate-500">
                    ({provider.total_reviews})
                  </span>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-primary-600 transition-colors" />
            </div>
          </CardContent>
        </Card>
      </Link>
    );
  }

  return (
    <Link href={`/providers/${provider.id}`}>
      <Card className="group h-full transition-all duration-150 hover:shadow-md hover:border-slate-300">
        <CardContent className="p-5">
          {/* Header */}
          <div className="flex items-start gap-4">
            <Avatar size="xl" fallback={name} src={avatarUrl || undefined} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base font-semibold text-slate-900 truncate group-hover:text-primary-600 transition-colors">
                  {name}
                </h3>
                {provider.verification_status === "approved" && (
                  <VerificationBadge status="approved" />
                )}
              </div>
              <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                <MapPin className="h-3.5 w-3.5" />
                {provider.location_city}, {provider.location_region}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-medium text-slate-900">
                    {provider.average_rating.toFixed(1)}
                  </span>
                </div>
                <span className="text-sm text-slate-500">
                  ({provider.total_reviews} reviews)
                </span>
              </div>
            </div>
          </div>

          {/* Bio */}
          {provider.bio && (
            <p className="mt-4 text-sm text-slate-500 line-clamp-2">
              {provider.bio}
            </p>
          )}

          {/* Tags */}
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant="outline" size="sm">
              <TypeIcon className="h-3 w-3" />
              {typeLabel}
            </Badge>
            {provider.vehicle && (
              <Badge variant="default" size="sm">
                {provider.vehicle.make} {provider.vehicle.model}
              </Badge>
            )}
            {provider.languages.slice(0, 2).map((lang) => (
              <Badge key={lang} variant="default" size="sm">
                {lang}
              </Badge>
            ))}
            {provider.languages.length > 2 && (
              <Badge variant="default" size="sm">
                +{provider.languages.length - 2}
              </Badge>
            )}
          </div>

          {/* Footer */}
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
            <div className="text-sm text-slate-500">
              {provider.total_trips} trips completed
            </div>
            <span className="text-sm font-medium text-primary-600 group-hover:text-primary-700 flex items-center gap-1">
              View profile
              <ChevronRight className="h-4 w-4" />
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

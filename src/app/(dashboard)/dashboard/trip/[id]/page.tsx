"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/ui/badge";
import { TripMap } from "@/components/map/trip-map";
import {
  Phone,
  MessageSquare,
  Navigation,
  MapPin,
  Clock,
  Car,
  ChevronLeft,
  AlertCircle,
} from "lucide-react";
import "leaflet/dist/leaflet.css";

// Mock trip data
const mockTrip = {
  id: "1",
  status: "in_progress" as const,
  provider: {
    name: "Hassan Khan",
    avatarUrl: null,
    phone: "+92 300 1234567",
    vehicle: "Toyota Land Cruiser",
    vehicleNumber: "ISB-1234",
  },
  pickup: {
    lat: 33.6844,
    lng: 73.0479,
    label: "Islamabad Airport",
  },
  dropoff: {
    lat: 36.3167,
    lng: 74.65,
    label: "Hunza Valley",
  },
  currentLocation: {
    lat: 35.2,
    lng: 74.1,
    label: "Near Chilas",
  },
  startDate: "Feb 10, 2026",
  endDate: "Feb 12, 2026",
  estimatedArrival: "6:30 PM",
  distanceRemaining: "145 km",
  tripProgress: 65,
};

// Mock route points (simplified)
const mockRoute = [
  { lat: 33.6844, lng: 73.0479 },
  { lat: 34.2, lng: 73.4 },
  { lat: 34.8, lng: 73.8 },
  { lat: 35.2, lng: 74.1 },
  { lat: 35.8, lng: 74.35 },
  { lat: 36.3167, lng: 74.65 },
];

export default function TripTrackingPage() {
  const [locationEnabled, setLocationEnabled] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  // Simulate location updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-PK", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard/bookings">
            <ChevronLeft className="h-4 w-4" />
            Back to Bookings
          </Link>
        </Button>
      </div>

      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-h1 text-navy-900">Trip Tracking</h1>
          <StatusBadge status={mockTrip.status} />
        </div>
        <p className="text-body text-ink-muted mt-1">
          {mockTrip.pickup.label} to {mockTrip.dropoff.label}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Map Section */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Navigation className="h-5 w-5 text-brand-600" />
                  Live Location
                </span>
                <span className="text-small font-normal text-ink-muted">
                  Updated: {formatTime(lastUpdated)}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <TripMap
                pickup={mockTrip.pickup}
                dropoff={mockTrip.dropoff}
                currentLocation={mockTrip.currentLocation}
                route={mockRoute}
                className="h-[400px] w-full"
                zoom={7}
              />
            </CardContent>
          </Card>

          {/* Trip Progress */}
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-body font-medium text-ink">Trip Progress</span>
                  <span className="text-body font-semibold text-brand-600">
                    {mockTrip.tripProgress}%
                  </span>
                </div>
                <div className="h-3 bg-navy-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-500 rounded-full transition-all duration-500"
                    style={{ width: `${mockTrip.tripProgress}%` }}
                  />
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-h4 text-navy-900">{mockTrip.distanceRemaining}</p>
                    <p className="text-small text-ink-muted">Remaining</p>
                  </div>
                  <div>
                    <p className="text-h4 text-navy-900">{mockTrip.estimatedArrival}</p>
                    <p className="text-small text-ink-muted">ETA</p>
                  </div>
                  <div>
                    <p className="text-h4 text-navy-900">Good</p>
                    <p className="text-small text-ink-muted">Road Conditions</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Location Points */}
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                {/* Pickup */}
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 shrink-0">
                    <MapPin className="h-4 w-4 text-brand-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-small text-ink-muted">Pickup Point</p>
                    <p className="text-body font-medium text-ink">{mockTrip.pickup.label}</p>
                    <p className="text-small text-ink-faint">Started at 8:00 AM</p>
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500">
                    <span className="text-white text-small">✓</span>
                  </div>
                </div>

                {/* Connector Line */}
                <div className="ml-4 border-l-2 border-dashed border-navy-200 h-8" />

                {/* Current Location */}
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 shrink-0">
                    <Car className="h-4 w-4 text-amber-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-small text-ink-muted">Current Location</p>
                    <p className="text-body font-medium text-ink">{mockTrip.currentLocation.label}</p>
                    <p className="text-small text-ink-faint">Moving towards destination</p>
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                    </span>
                  </div>
                </div>

                {/* Connector Line */}
                <div className="ml-4 border-l-2 border-dashed border-navy-200 h-8" />

                {/* Dropoff */}
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-100 shrink-0">
                    <MapPin className="h-4 w-4 text-navy-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-small text-ink-muted">Drop-off Point</p>
                    <p className="text-body font-medium text-ink">{mockTrip.dropoff.label}</p>
                    <p className="text-small text-ink-faint">ETA: {mockTrip.estimatedArrival}</p>
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-navy-200">
                    <Clock className="h-3 w-3 text-navy-400" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Driver Card */}
          <Card>
            <CardHeader>
              <CardTitle>Your Driver</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar
                  size="lg"
                  fallback={mockTrip.provider.name}
                  src={mockTrip.provider.avatarUrl || undefined}
                />
                <div>
                  <p className="text-body font-medium text-ink">{mockTrip.provider.name}</p>
                  <p className="text-small text-ink-muted">{mockTrip.provider.vehicle}</p>
                  <p className="text-small text-ink-muted">{mockTrip.provider.vehicleNumber}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="w-full" asChild>
                  <a href={`tel:${mockTrip.provider.phone}`}>
                    <Phone className="h-4 w-4" />
                    Call
                  </a>
                </Button>
                <Button variant="outline" className="w-full">
                  <MessageSquare className="h-4 w-4" />
                  Message
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Trip Details */}
          <Card>
            <CardHeader>
              <CardTitle>Trip Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-body">
              <div className="flex justify-between">
                <span className="text-ink-muted">Dates</span>
                <span className="text-ink">
                  {mockTrip.startDate} - {mockTrip.endDate}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Status</span>
                <StatusBadge status={mockTrip.status} />
              </div>
            </CardContent>
          </Card>

          {/* Share Location */}
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-brand-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-body font-medium text-ink">Share Your Location</p>
                    <p className="text-small text-ink-muted">
                      Let your family or friends track your journey in real-time
                    </p>
                  </div>
                </div>
                {locationEnabled ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-small text-brand-600">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
                      </span>
                      Location sharing is active
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => setLocationEnabled(false)}
                    >
                      Stop Sharing
                    </Button>
                  </div>
                ) : (
                  <Button
                    className="w-full"
                    onClick={() => setLocationEnabled(true)}
                  >
                    Enable Location Sharing
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Emergency */}
          <Card className="border-red-200 bg-red-50">
            <CardContent className="p-4">
              <Button variant="destructive" className="w-full">
                <Phone className="h-4 w-4" />
                Emergency Contact
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

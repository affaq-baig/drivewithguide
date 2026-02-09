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
  ChevronLeft,
  Play,
  Pause,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";
import "leaflet/dist/leaflet.css";

// Mock trip data
const mockTrip = {
  id: "1",
  status: "in_progress" as const,
  traveler: {
    name: "Ahmed Ali",
    avatarUrl: null,
    phone: "+92 321 9876543",
    email: "ahmed@example.com",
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
  passengers: 4,
  totalAmount: 49500,
};

// Mock route points
const mockRoute = [
  { lat: 33.6844, lng: 73.0479 },
  { lat: 34.2, lng: 73.4 },
  { lat: 34.8, lng: 73.8 },
  { lat: 35.2, lng: 74.1 },
  { lat: 35.8, lng: 74.35 },
  { lat: 36.3167, lng: 74.65 },
];

export default function ProviderTripTrackingPage() {
  const [isTracking, setIsTracking] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [locationError, setLocationError] = useState<string | null>(null);

  // Simulate GPS updates
  useEffect(() => {
    if (!isTracking) return;

    // Check if geolocation is available
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by your browser");
      return;
    }

    const interval = setInterval(() => {
      setLastUpdated(new Date());
      setLocationError(null);
      // In real app, would send location to server
    }, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, [isTracking]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-PK", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const handleStartTrip = () => {
    // In real app, would update trip status to "in_progress"
    setIsTracking(true);
  };

  const handleEndTrip = () => {
    // In real app, would update trip status to "completed"
    setIsTracking(false);
  };

  const handleReportIssue = () => {
    // In real app, would open issue reporting modal
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/provider/bookings">
            <ChevronLeft className="h-4 w-4" />
            Back to Bookings
          </Link>
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-h1 text-navy-900">Active Trip</h1>
            <StatusBadge status={mockTrip.status} />
          </div>
          <p className="text-body text-ink-muted mt-1">
            {mockTrip.pickup.label} to {mockTrip.dropoff.label}
          </p>
        </div>

        <div className="flex gap-2">
          {isTracking ? (
            <Button variant="outline" onClick={handleEndTrip}>
              <Pause className="h-4 w-4" />
              Pause Tracking
            </Button>
          ) : (
            <Button onClick={handleStartTrip}>
              <Play className="h-4 w-4" />
              Resume Tracking
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Map Section */}
        <div className="lg:col-span-2 space-y-4">
          {/* GPS Status */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                    isTracking ? "bg-brand-100" : "bg-navy-100"
                  }`}>
                    <Navigation className={`h-5 w-5 ${isTracking ? "text-brand-600" : "text-navy-500"}`} />
                  </div>
                  <div>
                    <p className="text-body font-medium text-ink">
                      {isTracking ? "GPS Active" : "GPS Paused"}
                    </p>
                    <p className="text-small text-ink-muted">
                      Last update: {formatTime(lastUpdated)}
                    </p>
                  </div>
                </div>
                {isTracking && (
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-500"></span>
                  </span>
                )}
              </div>
              {locationError && (
                <div className="mt-3 flex items-center gap-2 text-small text-amber-700 bg-amber-50 p-2 rounded">
                  <AlertTriangle className="h-4 w-4" />
                  {locationError}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Map */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Trip Map</CardTitle>
            </CardHeader>
            <CardContent>
              <TripMap
                pickup={mockTrip.pickup}
                dropoff={mockTrip.dropoff}
                currentLocation={mockTrip.currentLocation}
                route={mockRoute}
                className="h-[350px] w-full"
                zoom={7}
              />
            </CardContent>
          </Card>

          {/* Trip Checkpoints */}
          <Card>
            <CardHeader>
              <CardTitle>Trip Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Pickup */}
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 shrink-0">
                  <CheckCircle className="h-4 w-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-body font-medium text-ink">Pickup Complete</p>
                  <p className="text-small text-ink-muted">{mockTrip.pickup.label}</p>
                  <p className="text-small text-ink-faint">8:00 AM</p>
                </div>
              </div>

              {/* Current */}
              <div className="ml-4 border-l-2 border-brand-500 h-8" />

              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 shrink-0">
                  <Navigation className="h-4 w-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-body font-medium text-ink">In Transit</p>
                  <p className="text-small text-ink-muted">{mockTrip.currentLocation.label}</p>
                  <p className="text-small text-ink-faint">Currently here</p>
                </div>
              </div>

              <div className="ml-4 border-l-2 border-dashed border-navy-200 h-8" />

              {/* Dropoff */}
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-navy-200 shrink-0">
                  <MapPin className="h-4 w-4 text-navy-400" />
                </div>
                <div className="flex-1">
                  <p className="text-body font-medium text-ink">Drop-off</p>
                  <p className="text-small text-ink-muted">{mockTrip.dropoff.label}</p>
                  <p className="text-small text-ink-faint">Estimated: 6:30 PM</p>
                </div>
              </div>

              <Button className="w-full mt-4">
                <CheckCircle className="h-4 w-4" />
                Mark Trip Complete
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Traveler Card */}
          <Card>
            <CardHeader>
              <CardTitle>Traveler</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar
                  size="lg"
                  fallback={mockTrip.traveler.name}
                  src={mockTrip.traveler.avatarUrl || undefined}
                />
                <div>
                  <p className="text-body font-medium text-ink">{mockTrip.traveler.name}</p>
                  <p className="text-small text-ink-muted">{mockTrip.passengers} passengers</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="w-full" asChild>
                  <a href={`tel:${mockTrip.traveler.phone}`}>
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
                <span className="text-ink-muted">Passengers</span>
                <span className="text-ink">{mockTrip.passengers}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-navy-200 font-semibold">
                <span className="text-navy-900">Trip Amount</span>
                <span className="text-brand-600">
                  PKR {mockTrip.totalAmount.toLocaleString()}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start" onClick={handleReportIssue}>
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                Report an Issue
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Clock className="h-4 w-4" />
                Update ETA
              </Button>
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

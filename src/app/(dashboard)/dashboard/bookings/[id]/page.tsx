"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { StatusBadge, VerificationBadge } from "@/components/ui/badge";
import { StarRating } from "@/components/ui/star-rating";
import {
  ChevronLeft,
  Calendar,
  MapPin,
  Phone,
  MessageSquare,
  Navigation,
  Car,
  Users,
  CreditCard,
  AlertCircle,
  X,
} from "lucide-react";

type BookingStatus = "pending" | "confirmed" | "in_progress" | "completed" | "cancelled";

// Mock booking data
const mockBooking: {
  id: string;
  status: BookingStatus;
  provider: {
    id: string;
    name: string;
    avatarUrl: string | null;
    phone: string;
    vehicle: string;
    vehicleNumber: string;
    rating: number;
    reviews: number;
  };
  trip: {
    startDate: string;
    endDate: string;
    pickup: string;
    dropoff: string;
    passengers: number;
    notes: string;
  };
  payment: {
    subtotal: number;
    platformFee: number;
    total: number;
    method: string;
    status: string;
  };
  createdAt: string;
} = {
  id: "BK-20260210-001",
  status: "confirmed",
  provider: {
    id: "1",
    name: "Hassan Khan",
    avatarUrl: null,
    phone: "+92 300 1234567",
    vehicle: "Toyota Land Cruiser",
    vehicleNumber: "ISB-1234",
    rating: 4.9,
    reviews: 128,
  },
  trip: {
    startDate: "February 10, 2026",
    endDate: "February 12, 2026",
    pickup: "Islamabad Airport",
    dropoff: "Hunza Valley",
    passengers: 4,
    notes: "Please arrive 30 minutes before flight landing.",
  },
  payment: {
    subtotal: 45000,
    platformFee: 4500,
    total: 49500,
    method: "Credit Card",
    status: "paid",
  },
  createdAt: "February 5, 2026",
};

export default function BookingDetailPage() {
  const [showCancelModal, setShowCancelModal] = useState(false);
  const isUpcoming = mockBooking.status === "confirmed" || mockBooking.status === "pending";
  const isActive = mockBooking.status === "in_progress";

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

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-h1 text-navy-900">Booking Details</h1>
            <StatusBadge status={mockBooking.status} />
          </div>
          <p className="text-small text-ink-muted mt-1">
            Reference: <span className="font-mono">{mockBooking.id}</span>
          </p>
        </div>

        {isActive && (
          <Button asChild>
            <Link href={`/dashboard/trip/${mockBooking.id}`}>
              <Navigation className="h-4 w-4" />
              Track Trip
            </Link>
          </Button>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Provider Card */}
          <Card>
            <CardHeader>
              <CardTitle>Your Driver</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
                <div className="flex items-center gap-4">
                  <Avatar
                    size="lg"
                    fallback={mockBooking.provider.name}
                    src={mockBooking.provider.avatarUrl || undefined}
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-body font-medium text-ink">
                        {mockBooking.provider.name}
                      </p>
                      <VerificationBadge status="approved" />
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <StarRating value={mockBooking.provider.rating} readonly size="sm" />
                      <span className="text-small text-ink-muted">
                        ({mockBooking.provider.reviews} reviews)
                      </span>
                    </div>
                    <p className="text-small text-ink-muted flex items-center gap-1 mt-1">
                      <Car className="h-3 w-3" />
                      {mockBooking.provider.vehicle} ({mockBooking.provider.vehicleNumber})
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <a href={`tel:${mockBooking.provider.phone}`}>
                      <Phone className="h-4 w-4" />
                      Call
                    </a>
                  </Button>
                  <Button variant="outline" size="sm">
                    <MessageSquare className="h-4 w-4" />
                    Message
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Trip Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-brand-600" />
                Trip Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-small text-ink-muted">Travel Dates</p>
                  <p className="text-body text-ink">
                    {mockBooking.trip.startDate} - {mockBooking.trip.endDate}
                  </p>
                </div>
                <div>
                  <p className="text-small text-ink-muted">Passengers</p>
                  <p className="text-body text-ink flex items-center gap-1">
                    <Users className="h-4 w-4 text-ink-muted" />
                    {mockBooking.trip.passengers} people
                  </p>
                </div>
                <div>
                  <p className="text-small text-ink-muted">Pickup Location</p>
                  <p className="text-body text-ink flex items-center gap-1">
                    <MapPin className="h-4 w-4 text-brand-500" />
                    {mockBooking.trip.pickup}
                  </p>
                </div>
                <div>
                  <p className="text-small text-ink-muted">Drop-off Location</p>
                  <p className="text-body text-ink flex items-center gap-1">
                    <MapPin className="h-4 w-4 text-brand-500" />
                    {mockBooking.trip.dropoff}
                  </p>
                </div>
              </div>

              {mockBooking.trip.notes && (
                <div className="mt-6 pt-6 border-t border-navy-200">
                  <p className="text-small text-ink-muted">Special Requests</p>
                  <p className="text-body text-ink mt-1">{mockBooking.trip.notes}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Payment Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-brand-600" />
                Payment Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-body">
                <div className="flex justify-between">
                  <span className="text-ink-muted">Trip Cost</span>
                  <span className="text-ink">
                    PKR {mockBooking.payment.subtotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">Platform Fee</span>
                  <span className="text-ink">
                    PKR {mockBooking.payment.platformFee.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between pt-3 border-t border-navy-200 font-semibold">
                  <span className="text-navy-900">Total Paid</span>
                  <span className="text-brand-600">
                    PKR {mockBooking.payment.total.toLocaleString()}
                  </span>
                </div>
                <p className="text-small text-ink-muted pt-2">
                  Paid via {mockBooking.payment.method}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Actions */}
          {isUpcoming && (
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full" asChild>
                  <Link href={`/providers/${mockBooking.provider.id}`}>
                    View Driver Profile
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="w-full text-red-600 hover:text-red-700 hover:bg-red-50"
                  onClick={() => setShowCancelModal(true)}
                >
                  <X className="h-4 w-4" />
                  Cancel Booking
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Help */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-brand-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-body font-medium text-ink">Need Help?</p>
                  <p className="text-small text-ink-muted mt-1">
                    Contact our support team for any questions about your booking.
                  </p>
                  <Button variant="outline" size="sm" className="mt-3" asChild>
                    <Link href="/contact">Contact Support</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Booking Info */}
          <Card>
            <CardContent className="p-6 space-y-3 text-small">
              <div className="flex justify-between">
                <span className="text-ink-muted">Booking Date</span>
                <span className="text-ink">{mockBooking.createdAt}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Reference</span>
                <span className="font-mono text-ink">{mockBooking.id}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Cancel Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-md w-full">
            <CardHeader>
              <CardTitle>Cancel Booking?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-body text-ink-muted">
                Are you sure you want to cancel this booking? This action cannot be undone.
              </p>
              <div className="rounded-md bg-amber-50 p-3 text-small text-amber-800">
                <p className="font-medium">Cancellation Policy</p>
                <p className="mt-1">
                  Free cancellation up to 48 hours before the trip. After that, a 50%
                  cancellation fee may apply.
                </p>
              </div>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowCancelModal(false)}
                >
                  Keep Booking
                </Button>
                <Button variant="destructive" className="flex-1">
                  Cancel Booking
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

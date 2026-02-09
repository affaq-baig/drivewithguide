"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import {
  Calendar,
  MapPin,
  Phone,
  Mail,
  Check,
  X,
  MessageSquare,
  ChevronRight,
} from "lucide-react";

type BookingStatus = "pending" | "confirmed" | "in_progress" | "completed" | "cancelled";

interface Booking {
  id: string;
  traveler: {
    name: string;
    email: string;
    phone: string;
    avatarUrl: string | null;
  };
  startDate: string;
  endDate: string;
  pickup: string;
  destination: string;
  status: BookingStatus;
  amount: number;
  notes: string | null;
  createdAt: string;
}

// Mock data
const bookings: Booking[] = [
  {
    id: "1",
    traveler: {
      name: "Ahmed Ali",
      email: "ahmed@example.com",
      phone: "+92 300 1234567",
      avatarUrl: null,
    },
    startDate: "Feb 10, 2026",
    endDate: "Feb 12, 2026",
    pickup: "Islamabad Airport",
    destination: "Hunza Valley",
    status: "pending",
    amount: 45000,
    notes: "We'll be 4 people with medium luggage. Looking forward to the trip!",
    createdAt: "2 hours ago",
  },
  {
    id: "2",
    traveler: {
      name: "Sarah Johnson",
      email: "sarah.j@example.com",
      phone: "+92 333 9876543",
      avatarUrl: null,
    },
    startDate: "Feb 15, 2026",
    endDate: "Feb 18, 2026",
    pickup: "Gilgit",
    destination: "Skardu",
    status: "confirmed",
    amount: 60000,
    notes: null,
    createdAt: "1 day ago",
  },
  {
    id: "3",
    traveler: {
      name: "Mike Chen",
      email: "mike.chen@example.com",
      phone: "+92 321 5555555",
      avatarUrl: null,
    },
    startDate: "Feb 20, 2026",
    endDate: "Feb 22, 2026",
    pickup: "Islamabad",
    destination: "Fairy Meadows",
    status: "confirmed",
    amount: 35000,
    notes: "Need recommendations for trekking gear rental.",
    createdAt: "3 days ago",
  },
  {
    id: "4",
    traveler: {
      name: "Lisa Park",
      email: "lisa@example.com",
      phone: "+92 300 1112222",
      avatarUrl: null,
    },
    startDate: "Jan 25, 2026",
    endDate: "Jan 28, 2026",
    pickup: "Islamabad",
    destination: "Swat Valley",
    status: "completed",
    amount: 40000,
    notes: null,
    createdAt: "2 weeks ago",
  },
];

const tabs = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "confirmed", label: "Confirmed" },
  { id: "completed", label: "Completed" },
];

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const filteredBookings = bookings.filter((booking) => {
    if (activeTab === "all") return true;
    return booking.status === activeTab;
  });

  const handleAccept = (bookingId: string) => {
    // TODO: Update booking status in Supabase
    console.log("Accept booking:", bookingId);
  };

  const handleDecline = (bookingId: string) => {
    // TODO: Update booking status in Supabase
    console.log("Decline booking:", bookingId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-h1 text-navy-900">Bookings</h1>
        <p className="text-body text-ink-muted mt-1">
          Manage your booking requests and upcoming trips
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-navy-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "px-4 py-2 text-body font-medium border-b-2 -mb-px transition-colors",
              activeTab === tab.id
                ? "border-brand-500 text-brand-600"
                : "border-transparent text-ink-muted hover:text-ink"
            )}
          >
            {tab.label}
            {tab.id === "pending" && (
              <Badge variant="warning" size="sm" className="ml-2">
                {bookings.filter((b) => b.status === "pending").length}
              </Badge>
            )}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Booking List */}
        <div className="lg:col-span-2 space-y-4">
          {filteredBookings.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Calendar className="h-12 w-12 mx-auto text-ink-faint" />
                <p className="mt-4 text-body text-ink-muted">
                  No bookings found
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredBookings.map((booking) => (
              <Card
                key={booking.id}
                className={cn(
                  "cursor-pointer transition-shadow hover:shadow-md",
                  selectedBooking?.id === booking.id && "ring-2 ring-brand-500"
                )}
                onClick={() => setSelectedBooking(booking)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <Avatar
                        size="lg"
                        fallback={booking.traveler.name}
                        src={booking.traveler.avatarUrl || undefined}
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-body font-medium text-ink">
                            {booking.traveler.name}
                          </p>
                          <StatusBadge status={booking.status} />
                        </div>
                        <p className="text-small text-ink-muted flex items-center gap-1 mt-1">
                          <Calendar className="h-3 w-3" />
                          {booking.startDate} - {booking.endDate}
                        </p>
                        <p className="text-small text-ink-muted flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {booking.pickup} → {booking.destination}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-h4 text-brand-600">
                        PKR {booking.amount.toLocaleString()}
                      </p>
                      <p className="text-tiny text-ink-faint">
                        {booking.createdAt}
                      </p>
                    </div>
                  </div>

                  {booking.status === "pending" && (
                    <div className="mt-4 flex gap-2 border-t border-navy-200 pt-4">
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAccept(booking.id);
                        }}
                      >
                        <Check className="h-4 w-4" />
                        Accept
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDecline(booking.id);
                        }}
                      >
                        <X className="h-4 w-4" />
                        Decline
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Booking Details */}
        <div className="lg:sticky lg:top-24">
          {selectedBooking ? (
            <Card>
              <CardHeader>
                <CardTitle>Booking Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Traveler info */}
                <div>
                  <p className="text-small font-medium text-ink-muted mb-2">
                    Traveler
                  </p>
                  <div className="flex items-center gap-3">
                    <Avatar
                      size="lg"
                      fallback={selectedBooking.traveler.name}
                      src={selectedBooking.traveler.avatarUrl || undefined}
                    />
                    <div>
                      <p className="text-body font-medium text-ink">
                        {selectedBooking.traveler.name}
                      </p>
                      <p className="text-small text-ink-muted flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {selectedBooking.traveler.email}
                      </p>
                      <p className="text-small text-ink-muted flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {selectedBooking.traveler.phone}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Trip details */}
                <div className="space-y-3">
                  <p className="text-small font-medium text-ink-muted">
                    Trip Details
                  </p>
                  <div className="space-y-2 text-small">
                    <div className="flex justify-between">
                      <span className="text-ink-muted">Dates</span>
                      <span className="text-ink">
                        {selectedBooking.startDate} - {selectedBooking.endDate}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink-muted">Pickup</span>
                      <span className="text-ink">{selectedBooking.pickup}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink-muted">Destination</span>
                      <span className="text-ink">
                        {selectedBooking.destination}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink-muted">Status</span>
                      <StatusBadge status={selectedBooking.status} />
                    </div>
                  </div>
                </div>

                {/* Notes */}
                {selectedBooking.notes && (
                  <div>
                    <p className="text-small font-medium text-ink-muted mb-2">
                      Notes from Traveler
                    </p>
                    <p className="text-small text-ink bg-navy-50 p-3 rounded-md">
                      {selectedBooking.notes}
                    </p>
                  </div>
                )}

                {/* Amount */}
                <div className="border-t border-navy-200 pt-4">
                  <div className="flex justify-between text-body">
                    <span className="text-ink-muted">Total Amount</span>
                    <span className="font-semibold text-brand-600">
                      PKR {selectedBooking.amount.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <Button variant="outline" className="w-full">
                    <MessageSquare className="h-4 w-4" />
                    Contact Traveler
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <ChevronRight className="h-12 w-12 mx-auto text-ink-faint" />
                <p className="mt-4 text-body text-ink-muted">
                  Select a booking to view details
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

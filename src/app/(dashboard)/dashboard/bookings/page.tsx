"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import {
  Calendar,
  MapPin,
  ChevronRight,
  Clock,
  Car,
} from "lucide-react";

// Mock bookings data
const mockBookings = [
  {
    id: "1",
    provider: {
      name: "Hassan Khan",
      avatarUrl: null,
      vehicle: "Toyota Land Cruiser",
    },
    startDate: "Feb 10, 2026",
    endDate: "Feb 12, 2026",
    pickup: "Islamabad Airport",
    destination: "Hunza Valley",
    status: "confirmed",
    amount: 49500,
    createdAt: "2 days ago",
  },
  {
    id: "2",
    provider: {
      name: "Ali Raza",
      avatarUrl: null,
      vehicle: "Toyota Prado",
    },
    startDate: "Jan 25, 2026",
    endDate: "Jan 28, 2026",
    pickup: "Gilgit",
    destination: "Skardu",
    status: "completed",
    amount: 55000,
    createdAt: "2 weeks ago",
  },
  {
    id: "3",
    provider: {
      name: "Karim Shah",
      avatarUrl: null,
      vehicle: "Toyota Hilux",
    },
    startDate: "Dec 15, 2025",
    endDate: "Dec 18, 2025",
    pickup: "Islamabad",
    destination: "Fairy Meadows",
    status: "completed",
    amount: 42000,
    createdAt: "1 month ago",
  },
];

const tabs = [
  { id: "all", label: "All Bookings" },
  { id: "upcoming", label: "Upcoming" },
  { id: "completed", label: "Completed" },
  { id: "cancelled", label: "Cancelled" },
];

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredBookings = mockBookings.filter((booking) => {
    if (activeTab === "all") return true;
    if (activeTab === "upcoming")
      return ["pending", "confirmed"].includes(booking.status);
    if (activeTab === "completed") return booking.status === "completed";
    if (activeTab === "cancelled") return booking.status === "cancelled";
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-h1 text-navy-900">My Bookings</h1>
        <p className="text-body text-ink-muted mt-1">
          View and manage your trip bookings
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-navy-200 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "px-4 py-2 text-body font-medium border-b-2 -mb-px transition-colors whitespace-nowrap",
              activeTab === tab.id
                ? "border-brand-500 text-brand-600"
                : "border-transparent text-ink-muted hover:text-ink"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {filteredBookings.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Calendar className="h-12 w-12 mx-auto text-ink-faint" />
              <p className="mt-4 text-body text-ink-muted">No bookings found</p>
              <Button className="mt-4" asChild>
                <Link href="/drivers">Book a Trip</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          filteredBookings.map((booking) => (
            <Card key={booking.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-start gap-4">
                    <Avatar
                      size="lg"
                      fallback={booking.provider.name}
                      src={booking.provider.avatarUrl || undefined}
                    />
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-body font-medium text-ink">
                          {booking.provider.name}
                        </p>
                        <StatusBadge status={booking.status} />
                      </div>
                      <p className="text-small text-ink-muted flex items-center gap-1 mt-1">
                        <Car className="h-3 w-3" />
                        {booking.provider.vehicle}
                      </p>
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

                  <div className="flex flex-col items-end gap-2">
                    <p className="text-h4 text-brand-600">
                      PKR {booking.amount.toLocaleString()}
                    </p>
                    <p className="text-small text-ink-faint flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {booking.createdAt}
                    </p>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/dashboard/bookings/${booking.id}`}>
                        View Details
                        <ChevronRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import {
  Calendar,
  MapPin,
  ChevronRight,
  Star,
  Car,
} from "lucide-react";

// Mock data
const upcomingBooking = {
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
};

const stats = {
  totalTrips: 3,
  upcomingTrips: 1,
  reviewsGiven: 2,
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-h1 text-navy-900">Welcome back!</h1>
        <p className="text-body text-ink-muted mt-1">
          Here&apos;s an overview of your travel activity
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-brand-100">
                <Car className="h-6 w-6 text-brand-600" />
              </div>
              <div>
                <p className="text-h2 text-navy-900">{stats.totalTrips}</p>
                <p className="text-small text-ink-muted">Total Trips</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-amber-100">
                <Calendar className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <p className="text-h2 text-navy-900">{stats.upcomingTrips}</p>
                <p className="text-small text-ink-muted">Upcoming</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-purple-100">
                <Star className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-h2 text-navy-900">{stats.reviewsGiven}</p>
                <p className="text-small text-ink-muted">Reviews Given</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Booking */}
      {upcomingBooking && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Upcoming Trip</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/bookings">
                View all
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between p-4 rounded-md border border-navy-200">
              <div className="flex items-center gap-4">
                <Avatar
                  size="lg"
                  fallback={upcomingBooking.provider.name}
                  src={upcomingBooking.provider.avatarUrl || undefined}
                />
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-body font-medium text-ink">
                      {upcomingBooking.provider.name}
                    </p>
                    <StatusBadge status={upcomingBooking.status} />
                  </div>
                  <p className="text-small text-ink-muted">
                    {upcomingBooking.provider.vehicle}
                  </p>
                  <p className="text-small text-ink-muted flex items-center gap-1 mt-1">
                    <Calendar className="h-3 w-3" />
                    {upcomingBooking.startDate} - {upcomingBooking.endDate}
                  </p>
                  <p className="text-small text-ink-muted flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {upcomingBooking.pickup} → {upcomingBooking.destination}
                  </p>
                </div>
              </div>
              <Button asChild>
                <Link href={`/dashboard/bookings/${upcomingBooking.id}`}>
                  View Details
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/drivers"
              className="flex items-center gap-4 p-4 rounded-md border border-navy-200 hover:border-brand-300 hover:bg-brand-50 transition-colors"
            >
              <Car className="h-8 w-8 text-brand-600" />
              <div>
                <p className="text-body font-medium text-ink">Find a Driver</p>
                <p className="text-small text-ink-muted">
                  Browse verified drivers
                </p>
              </div>
              <ChevronRight className="h-5 w-5 text-ink-faint ml-auto" />
            </Link>

            <Link
              href="/guides"
              className="flex items-center gap-4 p-4 rounded-md border border-navy-200 hover:border-brand-300 hover:bg-brand-50 transition-colors"
            >
              <MapPin className="h-8 w-8 text-brand-600" />
              <div>
                <p className="text-body font-medium text-ink">Find a Guide</p>
                <p className="text-small text-ink-muted">
                  Discover local guides
                </p>
              </div>
              <ChevronRight className="h-5 w-5 text-ink-faint ml-auto" />
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

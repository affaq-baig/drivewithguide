import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { StarRating } from "@/components/ui/star-rating";
import {
  Calendar,
  DollarSign,
  Star,
  TrendingUp,
  Users,
  MapPin,
  Clock,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

// Mock data - will be replaced with real data
const stats = [
  {
    name: "Total Earnings",
    value: "PKR 285,000",
    change: "+12%",
    icon: DollarSign,
  },
  { name: "Completed Trips", value: "47", change: "+5", icon: MapPin },
  { name: "Average Rating", value: "4.9", change: "+0.1", icon: Star },
  { name: "Total Reviews", value: "42", change: "+3", icon: Users },
];

const upcomingBookings = [
  {
    id: "1",
    traveler: "Ahmed Ali",
    dates: "Feb 10-12, 2026",
    pickup: "Islamabad",
    destination: "Hunza Valley",
    status: "confirmed",
    amount: 45000,
  },
  {
    id: "2",
    traveler: "Sarah Johnson",
    dates: "Feb 15-18, 2026",
    pickup: "Gilgit",
    destination: "Skardu",
    status: "pending",
    amount: 60000,
  },
  {
    id: "3",
    traveler: "Mike Chen",
    dates: "Feb 20-22, 2026",
    pickup: "Islamabad",
    destination: "Fairy Meadows",
    status: "confirmed",
    amount: 35000,
  },
];

const recentReviews = [
  {
    id: "1",
    traveler: "John Smith",
    rating: 5,
    comment:
      "Hassan was an excellent driver! Very knowledgeable about the routes and made our trip to Hunza unforgettable.",
    date: "2 days ago",
  },
  {
    id: "2",
    traveler: "Emma Wilson",
    rating: 5,
    comment:
      "Safe driving, great communication, and the vehicle was very comfortable. Highly recommend!",
    date: "1 week ago",
  },
];

export default function ProviderDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-h1 text-navy-900">Dashboard</h1>
        <p className="text-body text-ink-muted mt-1">
          Welcome back! Here&apos;s an overview of your activity.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.name}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-50"
                >
                  <stat.icon className="h-5 w-5 text-brand-600" />
                </div>
                <Badge variant="success" size="sm">
                  <TrendingUp className="h-3 w-3" />
                  {stat.change}
                </Badge>
              </div>
              <div className="mt-4">
                <p className="text-h2 text-navy-900">{stat.value}</p>
                <p className="text-small text-ink-muted">{stat.name}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Upcoming Bookings */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-brand-600" />
              Upcoming Bookings
            </CardTitle>
            <Link
              href="/provider/bookings"
              className="text-small font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1"
            >
              View all
              <ChevronRight className="h-4 w-4" />
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between rounded-md border border-navy-200 p-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="text-body font-medium text-ink">
                        {booking.traveler}
                      </p>
                      <StatusBadge status={booking.status} />
                    </div>
                    <p className="text-small text-ink-muted flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {booking.dates}
                    </p>
                    <p className="text-small text-ink-muted flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {booking.pickup} → {booking.destination}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-h4 text-brand-600">
                      PKR {booking.amount.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Reviews */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5 text-amber-400" />
              Recent Reviews
            </CardTitle>
            <Link
              href="/provider/reviews"
              className="text-small font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1"
            >
              View all
              <ChevronRight className="h-4 w-4" />
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentReviews.map((review) => (
                <div
                  key={review.id}
                  className="space-y-2 rounded-md border border-navy-200 p-4"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-body font-medium text-ink">
                      {review.traveler}
                    </p>
                    <StarRating value={review.rating} readonly size="sm" />
                  </div>
                  <p className="text-small text-ink-muted line-clamp-2">
                    &quot;{review.comment}&quot;
                  </p>
                  <p className="text-tiny text-ink-faint">{review.date}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-3">
            <Link
              href="/provider/availability"
              className="flex items-center gap-3 rounded-md border border-navy-200 p-4 hover:border-brand-300 hover:bg-brand-50 transition-colors"
            >
              <Calendar className="h-8 w-8 text-brand-600" />
              <div>
                <p className="text-body font-medium text-ink">
                  Update Availability
                </p>
                <p className="text-small text-ink-muted">
                  Set your available dates
                </p>
              </div>
            </Link>
            <Link
              href="/provider/profile"
              className="flex items-center gap-3 rounded-md border border-navy-200 p-4 hover:border-brand-300 hover:bg-brand-50 transition-colors"
            >
              <Users className="h-8 w-8 text-brand-600" />
              <div>
                <p className="text-body font-medium text-ink">Edit Profile</p>
                <p className="text-small text-ink-muted">
                  Update your information
                </p>
              </div>
            </Link>
            <Link
              href="/provider/pricing"
              className="flex items-center gap-3 rounded-md border border-navy-200 p-4 hover:border-brand-300 hover:bg-brand-50 transition-colors"
            >
              <DollarSign className="h-8 w-8 text-brand-600" />
              <div>
                <p className="text-body font-medium text-ink">Update Pricing</p>
                <p className="text-small text-ink-muted">
                  Adjust your rates
                </p>
              </div>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

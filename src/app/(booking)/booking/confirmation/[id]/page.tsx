import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  CheckCircle,
  Calendar,
  MapPin,
  User,
  Mail,
  Download,
  Share2,
  ChevronRight,
} from "lucide-react";

// Mock booking data - will be fetched from Supabase
const mockBooking = {
  id: "BK-20260210-001",
  status: "confirmed",
  provider: {
    name: "Hassan Khan",
    phone: "+92 300 1234567",
    vehicle: "Toyota Land Cruiser (White)",
  },
  trip: {
    startDate: "February 10, 2026",
    endDate: "February 12, 2026",
    pickup: "Islamabad Airport",
    dropoff: "Hunza Valley",
    passengers: 4,
  },
  payment: {
    subtotal: 45000,
    platformFee: 4500,
    total: 49500,
    method: "Credit Card",
  },
};

export default function BookingConfirmationPage() {
  return (
    <div className="py-8">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <Card>
          <CardContent className="p-8">
            {/* Success Header */}
            <div className="text-center mb-8">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-100">
                <CheckCircle className="h-10 w-10 text-brand-600" />
              </div>
              <h1 className="mt-6 text-h1 text-navy-900">Booking Confirmed!</h1>
              <p className="mt-2 text-body text-ink-muted">
                Your booking has been successfully confirmed. A confirmation
                email has been sent to your email address.
              </p>
              <p className="mt-4 text-small text-ink-muted">
                Booking Reference:{" "}
                <span className="font-mono font-semibold text-navy-900">
                  {mockBooking.id}
                </span>
              </p>
            </div>

            {/* Booking Details */}
            <div className="space-y-6">
              {/* Provider Info */}
              <div className="rounded-md border border-navy-200 p-4">
                <h3 className="text-h4 text-navy-900 mb-3 flex items-center gap-2">
                  <User className="h-5 w-5 text-brand-600" />
                  Your Driver
                </h3>
                <div className="space-y-2 text-body">
                  <p className="font-medium text-ink">
                    {mockBooking.provider.name}
                  </p>
                  <p className="text-ink-muted">{mockBooking.provider.phone}</p>
                  <p className="text-ink-muted">{mockBooking.provider.vehicle}</p>
                </div>
              </div>

              {/* Trip Details */}
              <div className="rounded-md border border-navy-200 p-4">
                <h3 className="text-h4 text-navy-900 mb-3 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-brand-600" />
                  Trip Details
                </h3>
                <div className="grid gap-4 sm:grid-cols-2 text-body">
                  <div>
                    <p className="text-ink-muted text-small">Dates</p>
                    <p className="text-ink">
                      {mockBooking.trip.startDate} - {mockBooking.trip.endDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-ink-muted text-small">Passengers</p>
                    <p className="text-ink">{mockBooking.trip.passengers} people</p>
                  </div>
                  <div>
                    <p className="text-ink-muted text-small">Pickup</p>
                    <p className="text-ink">{mockBooking.trip.pickup}</p>
                  </div>
                  <div>
                    <p className="text-ink-muted text-small">Drop-off</p>
                    <p className="text-ink">{mockBooking.trip.dropoff}</p>
                  </div>
                </div>
              </div>

              {/* Payment Summary */}
              <div className="rounded-md border border-navy-200 p-4">
                <h3 className="text-h4 text-navy-900 mb-3">Payment Summary</h3>
                <div className="space-y-2 text-body">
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
                  <div className="flex justify-between pt-2 border-t border-navy-200 font-semibold">
                    <span className="text-navy-900">Total Paid</span>
                    <span className="text-brand-600">
                      PKR {mockBooking.payment.total.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-small text-ink-muted pt-2">
                    Paid via {mockBooking.payment.method}
                  </p>
                </div>
              </div>

              {/* What's Next */}
              <div className="rounded-md bg-brand-50 p-4">
                <h3 className="text-h4 text-brand-800 mb-2">What&apos;s Next?</h3>
                <ul className="space-y-2 text-small text-brand-700">
                  <li className="flex items-start gap-2">
                    <Mail className="h-4 w-4 mt-0.5 shrink-0" />
                    Check your email for detailed booking confirmation
                  </li>
                  <li className="flex items-start gap-2">
                    <User className="h-4 w-4 mt-0.5 shrink-0" />
                    Your driver will contact you before pickup
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                    Track your trip in real-time on the trip day
                  </li>
                </ul>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button className="flex-1" asChild>
                  <Link href="/dashboard/bookings">
                    View My Bookings
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" className="flex-1">
                  <Download className="h-4 w-4" />
                  Download Receipt
                </Button>
                <Button variant="outline" size="icon">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>

              {/* Support */}
              <div className="text-center pt-4 border-t border-navy-200">
                <p className="text-small text-ink-muted">
                  Need help?{" "}
                  <Link
                    href="/contact"
                    className="text-brand-600 hover:underline"
                  >
                    Contact Support
                  </Link>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

"use client";

import { useBookingStore } from "@/lib/stores/booking-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  MapPin,
  Users,
  Car,
  Clock,
  Edit2,
  Check,
} from "lucide-react";

interface Provider {
  id: string;
  name: string;
  avatarUrl: string | null;
  location: string;
  rating: number;
  vehicle: string;
}

interface Step3ReviewProps {
  provider: Provider;
}

export function Step3Review({ provider }: Step3ReviewProps) {
  const { data, nextStep, prevStep, setStep } = useBookingStore();

  const formatDate = (date: Date | null) => {
    if (!date) return "-";
    return date.toLocaleDateString("en-PK", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Check className="h-5 w-5 text-brand-600" />
          Review Your Booking
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Provider */}
        <div className="rounded-md border border-navy-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar
                size="lg"
                fallback={provider.name}
                src={provider.avatarUrl || undefined}
              />
              <div>
                <p className="text-body font-medium text-ink">{provider.name}</p>
                <p className="text-small text-ink-muted flex items-center gap-1">
                  <Car className="h-3 w-3" />
                  {provider.vehicle}
                </p>
              </div>
            </div>
            <Badge variant="primary">Driver</Badge>
          </div>
        </div>

        {/* Trip Details */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-h4 text-navy-900">Trip Details</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setStep(1)}
              className="text-brand-600"
            >
              <Edit2 className="h-4 w-4" />
              Edit
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <Calendar className="h-5 w-5 text-brand-600 mt-0.5" />
              <div>
                <p className="text-small text-ink-muted">Dates</p>
                <p className="text-body font-medium text-ink">
                  {formatDate(data.startDate)}
                </p>
                <p className="text-body font-medium text-ink">
                  to {formatDate(data.endDate)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-brand-600 mt-0.5" />
              <div>
                <p className="text-small text-ink-muted">Duration</p>
                <p className="text-body font-medium text-ink">
                  {data.totalDays} {data.totalDays === 1 ? "day" : "days"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-brand-600 mt-0.5" />
              <div>
                <p className="text-small text-ink-muted">Pickup</p>
                <p className="text-body font-medium text-ink">
                  {data.pickupLocation}
                </p>
                {data.dropoffLocation && (
                  <>
                    <p className="text-small text-ink-muted mt-2">Drop-off</p>
                    <p className="text-body font-medium text-ink">
                      {data.dropoffLocation}
                    </p>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Users className="h-5 w-5 text-brand-600 mt-0.5" />
              <div>
                <p className="text-small text-ink-muted">Passengers</p>
                <p className="text-body font-medium text-ink">
                  {data.passengers}{" "}
                  {data.passengers === 1 ? "person" : "people"}
                </p>
              </div>
            </div>
          </div>

          {data.notes && (
            <div className="rounded-md bg-navy-50 p-4">
              <p className="text-small text-ink-muted mb-1">
                Special Requests
              </p>
              <p className="text-body text-ink">{data.notes}</p>
            </div>
          )}
        </div>

        {/* Price Breakdown */}
        <div className="rounded-md border border-navy-200 p-4 space-y-3">
          <h3 className="text-h4 text-navy-900">Price Breakdown</h3>
          <div className="space-y-2 text-body">
            <div className="flex justify-between">
              <span className="text-ink-muted">
                PKR {data.basePrice.toLocaleString()} x {data.totalDays}{" "}
                {data.totalDays === 1 ? "day" : "days"}
              </span>
              <span className="text-ink">
                PKR {data.subtotal.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">Platform fee (10%)</span>
              <span className="text-ink">
                PKR {data.platformFee.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-navy-200 text-h4">
              <span className="text-navy-900">Total</span>
              <span className="text-brand-600">
                PKR {data.totalAmount.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Cancellation Policy */}
        <div className="rounded-md bg-brand-50 p-4">
          <p className="text-small font-medium text-brand-800">
            Free cancellation up to 48 hours before pickup
          </p>
          <p className="text-small text-brand-700 mt-1">
            Cancel for free before{" "}
            {data.startDate &&
              new Date(
                data.startDate.getTime() - 48 * 60 * 60 * 1000
              ).toLocaleDateString("en-PK", {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
            . After that, a 50% fee applies.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex justify-between pt-4">
          <Button variant="outline" onClick={prevStep}>
            Back
          </Button>
          <Button onClick={nextStep}>Proceed to Payment</Button>
        </div>
      </CardContent>
    </Card>
  );
}

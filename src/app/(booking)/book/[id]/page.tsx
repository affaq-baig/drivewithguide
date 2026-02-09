"use client";

import { useEffect } from "react";
import { useBookingStore } from "@/lib/stores/booking-store";
import { BookingStepIndicator } from "./_components/step-indicator";
import { Step1Dates } from "./_components/step-1-dates";
import { Step2Details } from "./_components/step-2-details";
import { Step3Review } from "./_components/step-3-review";
import { Step4Payment } from "./_components/step-4-payment";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { VerificationBadge } from "@/components/ui/badge";
import { StarRating } from "@/components/ui/star-rating";
import { MapPin, Shield } from "lucide-react";

// Mock provider data - will be fetched from Supabase
const mockProvider = {
  id: "1",
  name: "Hassan Khan",
  avatarUrl: null,
  location: "Gilgit",
  rating: 4.9,
  reviews: 128,
  trips: 450,
  vehicle: "Toyota Land Cruiser",
  basePrice: 15000,
  pricingType: "per_day" as const,
};

export default function BookingPage({ params }: { params: { id: string } }) {
  const { step, data, updateData } = useBookingStore();

  // Initialize booking data with provider info
  useEffect(() => {
    updateData({
      providerId: params.id,
      providerName: mockProvider.name,
      providerType: "driver",
      basePrice: mockProvider.basePrice,
      pricingType: mockProvider.pricingType,
    });

    return () => {
      // Reset on unmount if needed
    };
  }, [params.id, updateData]);

  const steps = [
    { number: 1, title: "Select Dates" },
    { number: 2, title: "Trip Details" },
    { number: 3, title: "Review" },
    { number: 4, title: "Payment" },
  ];

  return (
    <div className="py-8">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-h1 text-navy-900">Complete Your Booking</h1>
          <p className="text-body text-ink-muted mt-1">
            Book your trip with {mockProvider.name}
          </p>
        </div>

        {/* Step Indicator */}
        <BookingStepIndicator steps={steps} currentStep={step} />

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {step === 1 && <Step1Dates />}
            {step === 2 && <Step2Details />}
            {step === 3 && <Step3Review provider={mockProvider} />}
            {step === 4 && <Step4Payment />}
          </div>

          {/* Sidebar */}
          <div className="lg:sticky lg:top-24 lg:self-start space-y-6">
            {/* Provider Card */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Avatar
                    size="lg"
                    fallback={mockProvider.name}
                    src={mockProvider.avatarUrl || undefined}
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-body font-medium text-ink">
                        {mockProvider.name}
                      </p>
                      <VerificationBadge status="approved" />
                    </div>
                    <p className="text-small text-ink-muted flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {mockProvider.location}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <StarRating
                        value={mockProvider.rating}
                        readonly
                        size="sm"
                      />
                      <span className="text-small text-ink-muted">
                        ({mockProvider.reviews})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-navy-200">
                  <p className="text-small text-ink-muted">Vehicle</p>
                  <p className="text-body font-medium text-ink">
                    {mockProvider.vehicle}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Price Summary */}
            {data.totalAmount > 0 && (
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-h4 text-navy-900 mb-4">Price Summary</h3>
                  <div className="space-y-3 text-small">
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
                    <div className="flex justify-between pt-3 border-t border-navy-200 text-body font-semibold">
                      <span className="text-ink">Total</span>
                      <span className="text-brand-600">
                        PKR {data.totalAmount.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Trust Badges */}
            <div className="flex items-center gap-2 text-small text-ink-muted">
              <Shield className="h-4 w-4 text-brand-500" />
              <span>Secure booking with full refund protection</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

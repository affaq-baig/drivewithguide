"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useBookingStore } from "@/lib/stores/booking-store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import {
  CreditCard,
  Building,
  Lock,
  Shield,
  AlertCircle,
} from "lucide-react";

export function Step4Payment() {
  const router = useRouter();
  const { data, updateData, prevStep, reset } = useBookingStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(" ");
    } else {
      return value;
    }
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      return v.substring(0, 2) + "/" + v.substring(2, 4);
    }
    return v;
  };

  const handleSubmit = async () => {
    setError(null);

    // Basic validation
    if (!data.paymentMethod) {
      setError("Please select a payment method");
      return;
    }

    if (data.paymentMethod === "card") {
      if (data.cardNumber.replace(/\s/g, "").length !== 16) {
        setError("Please enter a valid 16-digit card number");
        return;
      }
      if (!data.cardExpiry || data.cardExpiry.length !== 5) {
        setError("Please enter a valid expiry date");
        return;
      }
      if (!data.cardCvc || data.cardCvc.length < 3) {
        setError("Please enter a valid CVC");
        return;
      }
    }

    setIsProcessing(true);

    try {
      // Mock payment processing - simulate 2 second delay
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // TODO: Create booking in Supabase
      // 1. Create booking record
      // 2. Process payment (mock)
      // 3. Send notifications

      // Reset store and redirect to confirmation
      const bookingId = "mock-" + Date.now();
      reset();
      router.push(`/booking/confirmation/${bookingId}`);
    } catch {
      setError("Payment failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5 text-brand-600" />
          Payment
        </CardTitle>
        <CardDescription>
          Complete your booking by entering payment details
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Error Message */}
        {error && (
          <div className="flex items-center gap-2 rounded-md bg-red-50 p-3 text-small text-red-700">
            <AlertCircle className="h-4 w-4" />
            {error}
          </div>
        )}

        {/* Payment Method Selection */}
        <div className="space-y-3">
          <Label>Payment Method</Label>
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => updateData({ paymentMethod: "card" })}
              className={cn(
                "flex items-center gap-3 rounded-md border-2 p-4 text-left transition-all",
                data.paymentMethod === "card"
                  ? "border-brand-500 bg-brand-50"
                  : "border-navy-200 hover:border-navy-300"
              )}
            >
              <CreditCard
                className={cn(
                  "h-6 w-6",
                  data.paymentMethod === "card"
                    ? "text-brand-600"
                    : "text-ink-muted"
                )}
              />
              <div>
                <p className="text-body font-medium text-ink">Credit/Debit Card</p>
                <p className="text-small text-ink-muted">
                  Visa, Mastercard, etc.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => updateData({ paymentMethod: "bank" })}
              className={cn(
                "flex items-center gap-3 rounded-md border-2 p-4 text-left transition-all",
                data.paymentMethod === "bank"
                  ? "border-brand-500 bg-brand-50"
                  : "border-navy-200 hover:border-navy-300"
              )}
            >
              <Building
                className={cn(
                  "h-6 w-6",
                  data.paymentMethod === "bank"
                    ? "text-brand-600"
                    : "text-ink-muted"
                )}
              />
              <div>
                <p className="text-body font-medium text-ink">Bank Transfer</p>
                <p className="text-small text-ink-muted">
                  Direct bank payment
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Card Details Form */}
        {data.paymentMethod === "card" && (
          <div className="space-y-4 rounded-md border border-navy-200 p-4">
            <div className="space-y-2">
              <Label htmlFor="cardNumber">Card Number</Label>
              <Input
                id="cardNumber"
                placeholder="1234 5678 9012 3456"
                value={data.cardNumber}
                onChange={(e) =>
                  updateData({ cardNumber: formatCardNumber(e.target.value) })
                }
                maxLength={19}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="expiry">Expiry Date</Label>
                <Input
                  id="expiry"
                  placeholder="MM/YY"
                  value={data.cardExpiry}
                  onChange={(e) =>
                    updateData({ cardExpiry: formatExpiry(e.target.value) })
                  }
                  maxLength={5}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cvc">CVC</Label>
                <Input
                  id="cvc"
                  placeholder="123"
                  value={data.cardCvc}
                  onChange={(e) =>
                    updateData({
                      cardCvc: e.target.value.replace(/\D/g, "").slice(0, 4),
                    })
                  }
                  maxLength={4}
                />
              </div>
            </div>

            {/* Test Card Notice */}
            <div className="rounded-md bg-amber-50 p-3 text-small text-amber-800">
              <p className="font-medium">Demo Mode</p>
              <p>Use any 16-digit number to simulate payment. No real charges.</p>
            </div>
          </div>
        )}

        {/* Bank Transfer Info */}
        {data.paymentMethod === "bank" && (
          <div className="space-y-4 rounded-md border border-navy-200 p-4">
            <p className="text-body text-ink">
              After clicking &quot;Complete Booking&quot;, you&apos;ll receive bank
              transfer details via email. Your booking will be confirmed once
              payment is received.
            </p>
          </div>
        )}

        {/* Amount to Pay */}
        <div className="rounded-md bg-navy-900 p-4 text-white">
          <div className="flex items-center justify-between">
            <span className="text-body">Amount to Pay</span>
            <span className="text-h2">
              PKR {data.totalAmount.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Security Badges */}
        <div className="flex items-center justify-center gap-6 text-small text-ink-muted">
          <span className="flex items-center gap-1">
            <Lock className="h-4 w-4 text-brand-500" />
            SSL Encrypted
          </span>
          <span className="flex items-center gap-1">
            <Shield className="h-4 w-4 text-brand-500" />
            Secure Payment
          </span>
        </div>

        {/* Navigation */}
        <div className="flex justify-between pt-4">
          <Button variant="outline" onClick={prevStep} disabled={isProcessing}>
            Back
          </Button>
          <Button
            onClick={handleSubmit}
            isLoading={isProcessing}
            disabled={!data.paymentMethod}
          >
            {isProcessing ? "Processing..." : "Complete Booking"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

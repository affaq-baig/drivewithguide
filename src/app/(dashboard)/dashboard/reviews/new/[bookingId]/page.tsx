"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { StarRating } from "@/components/ui/star-rating";
import { ChevronLeft, Star, MapPin, Calendar, Send } from "lucide-react";

// Mock booking data for review
const mockBooking = {
  id: "BK-20260205-003",
  provider: {
    id: "3",
    name: "Karim Shah",
    avatarUrl: null,
    vehicle: "Toyota Hilux",
  },
  trip: {
    destination: "Fairy Meadows",
    pickup: "Islamabad",
    startDate: "Feb 5, 2026",
    endDate: "Feb 7, 2026",
  },
};

const ratingLabels: Record<number, string> = {
  1: "Poor",
  2: "Fair",
  3: "Good",
  4: "Very Good",
  5: "Excellent",
};

const reviewPrompts = [
  "How was the driver's professionalism?",
  "Was the vehicle clean and comfortable?",
  "Did the driver know the routes well?",
  "Would you recommend this driver?",
];

export default function NewReviewPage() {
  const router = useRouter();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (rating === 0) return;

    setIsSubmitting(true);

    // Mock submission delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // TODO: Submit to Supabase
    // 1. Create review record
    // 2. Update provider rating aggregation

    router.push("/dashboard/reviews?submitted=true");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard/reviews">
            <ChevronLeft className="h-4 w-4" />
            Back to Reviews
          </Link>
        </Button>
      </div>

      <div>
        <h1 className="text-h1 text-navy-900">Write a Review</h1>
        <p className="text-body text-ink-muted mt-1">
          Share your experience to help other travelers
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Review Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Rating Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-brand-600" />
                Overall Rating
              </CardTitle>
              <CardDescription>
                How would you rate your overall experience?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col items-center gap-4 py-4">
                <StarRating
                  value={rating}
                  onChange={setRating}
                  size="lg"
                />
                {rating > 0 && (
                  <p className="text-h4 text-navy-900">{ratingLabels[rating]}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Comment Card */}
          <Card>
            <CardHeader>
              <CardTitle>Your Review</CardTitle>
              <CardDescription>
                Tell others about your experience (optional but helpful)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Prompts */}
              <div className="rounded-md bg-navy-50 p-4">
                <p className="text-small font-medium text-navy-700 mb-2">
                  Things to consider:
                </p>
                <ul className="space-y-1 text-small text-ink-muted">
                  {reviewPrompts.map((prompt, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-navy-400" />
                      {prompt}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Text Area */}
              <div className="space-y-2">
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your experience with this driver..."
                  className="w-full h-40 rounded-md border border-navy-200 px-4 py-3 text-body placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none"
                  maxLength={1000}
                />
                <p className="text-small text-ink-muted text-right">
                  {comment.length}/1000 characters
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex justify-end gap-3">
            <Button variant="outline" asChild>
              <Link href="/dashboard/reviews">Cancel</Link>
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={rating === 0}
              isLoading={isSubmitting}
            >
              <Send className="h-4 w-4" />
              Submit Review
            </Button>
          </div>
        </div>

        {/* Sidebar - Trip Summary */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Trip Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Avatar
                  size="lg"
                  fallback={mockBooking.provider.name}
                  src={mockBooking.provider.avatarUrl || undefined}
                />
                <div>
                  <p className="text-body font-medium text-ink">
                    {mockBooking.provider.name}
                  </p>
                  <p className="text-small text-ink-muted">
                    {mockBooking.provider.vehicle}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-navy-200 space-y-3 text-body">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-brand-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-ink-muted text-small">Route</p>
                    <p className="text-ink">
                      {mockBooking.trip.pickup} → {mockBooking.trip.destination}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Calendar className="h-4 w-4 text-brand-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-ink-muted text-small">Dates</p>
                    <p className="text-ink">
                      {mockBooking.trip.startDate} - {mockBooking.trip.endDate}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Review Guidelines */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-h4 text-navy-900 mb-3">Review Guidelines</h3>
              <ul className="space-y-2 text-small text-ink-muted">
                <li className="flex items-start gap-2">
                  <span className="text-brand-500 mt-0.5">✓</span>
                  Be honest and specific
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-500 mt-0.5">✓</span>
                  Focus on your experience
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-500 mt-0.5">✓</span>
                  Keep it respectful
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">✗</span>
                  Avoid personal attacks
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

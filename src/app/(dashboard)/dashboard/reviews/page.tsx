"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { StarRating } from "@/components/ui/star-rating";
import { cn } from "@/lib/utils";
import { Star, Calendar, MapPin, ChevronRight } from "lucide-react";

// Mock reviews data
const mockReviews = [
  {
    id: "1",
    provider: {
      id: "1",
      name: "Hassan Khan",
      avatarUrl: null,
    },
    trip: {
      destination: "Hunza Valley",
      date: "Feb 10-12, 2026",
    },
    rating: 5,
    comment:
      "Excellent driver! Very knowledgeable about the routes and local spots. Made our trip to Hunza truly memorable. Highly recommended!",
    createdAt: "Feb 15, 2026",
  },
  {
    id: "2",
    provider: {
      id: "2",
      name: "Ali Raza",
      avatarUrl: null,
    },
    trip: {
      destination: "Skardu",
      date: "Jan 25-28, 2026",
    },
    rating: 4,
    comment:
      "Great experience overall. The driver was punctual and professional. The vehicle was clean and comfortable.",
    createdAt: "Jan 30, 2026",
  },
];

// Mock pending reviews
const pendingReviews = [
  {
    id: "3",
    provider: {
      id: "3",
      name: "Karim Shah",
      avatarUrl: null,
    },
    trip: {
      destination: "Fairy Meadows",
      date: "Feb 5-7, 2026",
    },
    bookingId: "BK-20260205-003",
  },
];

const tabs = [
  { id: "given", label: "Reviews Given" },
  { id: "pending", label: "Pending Reviews", count: pendingReviews.length },
];

export default function ReviewsPage() {
  const [activeTab, setActiveTab] = useState("given");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-h1 text-navy-900">My Reviews</h1>
        <p className="text-body text-ink-muted mt-1">
          View and manage your trip reviews
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-navy-200 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "px-4 py-2 text-body font-medium border-b-2 -mb-px transition-colors whitespace-nowrap flex items-center gap-2",
              activeTab === tab.id
                ? "border-brand-500 text-brand-600"
                : "border-transparent text-ink-muted hover:text-ink"
            )}
          >
            {tab.label}
            {tab.count !== undefined && tab.count > 0 && (
              <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-brand-100 text-brand-700 text-tiny">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === "given" && (
        <div className="space-y-4">
          {mockReviews.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Star className="h-12 w-12 mx-auto text-ink-faint" />
                <p className="mt-4 text-body text-ink-muted">
                  You haven&apos;t written any reviews yet
                </p>
                <Button className="mt-4" asChild>
                  <Link href="/dashboard/bookings">View Your Bookings</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            mockReviews.map((review) => (
              <Card key={review.id}>
                <CardContent className="p-6">
                  <div className="flex flex-col gap-4">
                    {/* Provider Info */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <Avatar
                          size="md"
                          fallback={review.provider.name}
                          src={review.provider.avatarUrl || undefined}
                        />
                        <div>
                          <p className="text-body font-medium text-ink">
                            {review.provider.name}
                          </p>
                          <p className="text-small text-ink-muted flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {review.trip.destination}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <StarRating value={review.rating} readonly size="sm" />
                        <p className="text-small text-ink-muted mt-1">
                          {review.createdAt}
                        </p>
                      </div>
                    </div>

                    {/* Review Content */}
                    <p className="text-body text-ink">{review.comment}</p>

                    {/* Trip Details */}
                    <div className="flex items-center gap-4 text-small text-ink-muted pt-2 border-t border-navy-100">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {review.trip.date}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {activeTab === "pending" && (
        <div className="space-y-4">
          {pendingReviews.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Star className="h-12 w-12 mx-auto text-ink-faint" />
                <p className="mt-4 text-body text-ink-muted">
                  No pending reviews
                </p>
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="rounded-md bg-amber-50 p-4 text-small text-amber-800">
                <p className="font-medium">Share your experience!</p>
                <p className="mt-1">
                  Your reviews help other travelers find great drivers and guides.
                </p>
              </div>

              {pendingReviews.map((pending) => (
                <Card key={pending.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <Avatar
                          size="md"
                          fallback={pending.provider.name}
                          src={pending.provider.avatarUrl || undefined}
                        />
                        <div>
                          <p className="text-body font-medium text-ink">
                            {pending.provider.name}
                          </p>
                          <p className="text-small text-ink-muted flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {pending.trip.destination}
                          </p>
                          <p className="text-small text-ink-muted flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {pending.trip.date}
                          </p>
                        </div>
                      </div>
                      <Button asChild>
                        <Link href={`/dashboard/reviews/new/${pending.bookingId}`}>
                          Write Review
                          <ChevronRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}

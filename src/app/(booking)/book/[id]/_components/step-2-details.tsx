"use client";

import { useBookingStore } from "@/lib/stores/booking-store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { MapPin, Users, MessageSquare } from "lucide-react";

const popularLocations = [
  "Islamabad Airport",
  "Lahore Airport",
  "Gilgit Airport",
  "Skardu Airport",
  "Hunza Valley",
  "Fairy Meadows",
  "Naran",
  "Swat",
];

export function Step2Details() {
  const { data, updateData, nextStep, prevStep } = useBookingStore();

  const canProceed = data.pickupLocation && data.passengers > 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-brand-600" />
          Trip Details
        </CardTitle>
        <CardDescription>
          Tell us more about your trip requirements
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Pickup Location */}
        <div className="space-y-2">
          <Label htmlFor="pickup" required>
            Pickup Location
          </Label>
          <Input
            id="pickup"
            placeholder="Enter pickup location or address"
            value={data.pickupLocation}
            onChange={(e) => updateData({ pickupLocation: e.target.value })}
            list="pickup-suggestions"
          />
          <datalist id="pickup-suggestions">
            {popularLocations.map((loc) => (
              <option key={loc} value={loc} />
            ))}
          </datalist>
          <p className="text-small text-ink-muted">
            e.g., Islamabad Airport, Hotel name, or specific address
          </p>
        </div>

        {/* Dropoff Location */}
        <div className="space-y-2">
          <Label htmlFor="dropoff">Drop-off Location (Optional)</Label>
          <Input
            id="dropoff"
            placeholder="Same as pickup if returning to same location"
            value={data.dropoffLocation}
            onChange={(e) => updateData({ dropoffLocation: e.target.value })}
            list="dropoff-suggestions"
          />
          <datalist id="dropoff-suggestions">
            {popularLocations.map((loc) => (
              <option key={loc} value={loc} />
            ))}
          </datalist>
        </div>

        {/* Number of Passengers */}
        <div className="space-y-2">
          <Label htmlFor="passengers" required>
            Number of Passengers
          </Label>
          <div className="flex items-center gap-4">
            <Select
              id="passengers"
              value={String(data.passengers)}
              onChange={(e) =>
                updateData({ passengers: parseInt(e.target.value) })
              }
              className="w-32"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </Select>
            <span className="flex items-center gap-2 text-small text-ink-muted">
              <Users className="h-4 w-4" />
              Including yourself
            </span>
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <Label htmlFor="notes" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Special Requests or Notes (Optional)
          </Label>
          <Textarea
            id="notes"
            placeholder="Any special requirements, luggage info, or specific stops you'd like to make..."
            value={data.notes}
            onChange={(e) => updateData({ notes: e.target.value })}
            className="min-h-[100px]"
          />
        </div>

        {/* Summary Box */}
        <div className="rounded-md bg-navy-50 p-4 space-y-2">
          <p className="text-small font-medium text-navy-900">Trip Summary</p>
          <div className="grid grid-cols-2 gap-4 text-small">
            <div>
              <span className="text-ink-muted">Dates:</span>
              <p className="text-ink font-medium">
                {data.startDate?.toLocaleDateString("en-PK", {
                  month: "short",
                  day: "numeric",
                })}{" "}
                -{" "}
                {data.endDate?.toLocaleDateString("en-PK", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
            <div>
              <span className="text-ink-muted">Duration:</span>
              <p className="text-ink font-medium">
                {data.totalDays} {data.totalDays === 1 ? "day" : "days"}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between pt-4">
          <Button variant="outline" onClick={prevStep}>
            Back
          </Button>
          <Button onClick={nextStep} disabled={!canProceed}>
            Continue
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

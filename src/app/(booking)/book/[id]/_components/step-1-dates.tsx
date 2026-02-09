"use client";

import { useBookingStore } from "@/lib/stores/booking-store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DayPicker, DateRange } from "react-day-picker";
import { addMonths, startOfDay } from "date-fns";
import { Calendar, Info } from "lucide-react";
import "react-day-picker/dist/style.css";

// Mock unavailable dates - will come from provider availability
const unavailableDates = [
  new Date(2026, 1, 15),
  new Date(2026, 1, 16),
  new Date(2026, 1, 20),
];

export function Step1Dates() {
  const { data, updateData, nextStep } = useBookingStore();

  const today = startOfDay(new Date());
  const threeMonthsLater = addMonths(today, 3);

  const selectedRange: DateRange | undefined =
    data.startDate && data.endDate
      ? { from: data.startDate, to: data.endDate }
      : data.startDate
      ? { from: data.startDate, to: undefined }
      : undefined;

  const handleSelect = (range: DateRange | undefined) => {
    updateData({
      startDate: range?.from || null,
      endDate: range?.to || null,
    });
  };

  const isDateUnavailable = (date: Date) => {
    return unavailableDates.some(
      (unavailable) =>
        unavailable.getDate() === date.getDate() &&
        unavailable.getMonth() === date.getMonth() &&
        unavailable.getFullYear() === date.getFullYear()
    );
  };

  const canProceed = data.startDate && data.endDate;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-brand-600" />
          Select Your Travel Dates
        </CardTitle>
        <CardDescription>
          Choose the start and end dates for your trip
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Calendar */}
        <div className="flex justify-center">
          <DayPicker
            mode="range"
            selected={selectedRange}
            onSelect={handleSelect}
            fromDate={today}
            toDate={threeMonthsLater}
            numberOfMonths={2}
            disabled={[
              { before: today },
              (date) => isDateUnavailable(date),
            ]}
            modifiers={{
              unavailable: unavailableDates,
            }}
            modifiersStyles={{
              unavailable: {
                textDecoration: "line-through",
                color: "#94a3b8",
              },
            }}
            styles={{
              months: {
                display: "flex",
                gap: "2rem",
                flexWrap: "wrap",
                justifyContent: "center",
              },
              month: {
                margin: 0,
              },
              caption: {
                display: "flex",
                justifyContent: "center",
                padding: "0.5rem",
                position: "relative",
              },
              caption_label: {
                fontSize: "1rem",
                fontWeight: 600,
                color: "#0f172a",
              },
              nav_button: {
                height: "2rem",
                width: "2rem",
                background: "transparent",
                border: "1px solid #e2e8f0",
                borderRadius: "0.375rem",
                cursor: "pointer",
              },
              head_cell: {
                padding: "0.5rem",
                fontWeight: 500,
                fontSize: "0.75rem",
                color: "#64748b",
                textAlign: "center",
              },
              day: {
                height: "2.5rem",
                width: "2.5rem",
                borderRadius: "0.5rem",
                fontSize: "0.875rem",
                cursor: "pointer",
                transition: "all 0.15s",
              },
              day_selected: {
                backgroundColor: "#14b8a6",
                color: "white",
              },
              day_range_middle: {
                backgroundColor: "#ccfbf1",
                color: "#0f766e",
              },
            }}
          />
        </div>

        {/* Selected Dates Display */}
        {data.startDate && (
          <div className="rounded-md bg-brand-50 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-small font-medium text-brand-800">
                  Selected Dates
                </p>
                <p className="text-body text-brand-700 mt-1">
                  {data.startDate.toLocaleDateString("en-PK", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}
                  {data.endDate && (
                    <>
                      {" → "}
                      {data.endDate.toLocaleDateString("en-PK", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })}
                    </>
                  )}
                </p>
              </div>
              {data.totalDays > 0 && (
                <div className="text-right">
                  <p className="text-h3 text-brand-700">{data.totalDays}</p>
                  <p className="text-small text-brand-600">
                    {data.totalDays === 1 ? "day" : "days"}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Info */}
        <div className="flex gap-3 rounded-md bg-navy-50 p-4">
          <Info className="h-5 w-5 text-navy-500 shrink-0 mt-0.5" />
          <div className="text-small text-ink-muted">
            <p>
              Dates shown with a line through are unavailable. You can book up
              to 3 months in advance.
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-end pt-4">
          <Button onClick={nextStep} disabled={!canProceed}>
            Continue
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

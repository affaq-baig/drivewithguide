"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DayPicker } from "react-day-picker";
import { addMonths, isSameDay, startOfMonth, endOfMonth, eachDayOfInterval } from "date-fns";
import { CalendarCheck, Info, Save } from "lucide-react";
import "react-day-picker/dist/style.css";

export default function AvailabilityPage() {
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  const handleDayClick = (day: Date) => {
    const isSelected = selectedDates.some((d) => isSameDay(d, day));

    if (isSelected) {
      setSelectedDates(selectedDates.filter((d) => !isSameDay(d, day)));
    } else {
      setSelectedDates([...selectedDates, day]);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    // TODO: Save to Supabase
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
  };

  const today = new Date();
  const threeMonthsLater = addMonths(today, 3);

  // Helper to select entire month
  const selectMonth = (monthOffset: number) => {
    const targetMonth = addMonths(today, monthOffset);
    const start = startOfMonth(targetMonth);
    const end = endOfMonth(targetMonth);
    const daysInMonth = eachDayOfInterval({ start, end }).filter(
      (d) => d >= today
    );

    // Add days that aren't already selected
    const newDates = [...selectedDates];
    daysInMonth.forEach((day) => {
      if (!newDates.some((d) => isSameDay(d, day))) {
        newDates.push(day);
      }
    });
    setSelectedDates(newDates);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-h1 text-navy-900">Availability</h1>
          <p className="text-body text-ink-muted mt-1">
            Manage your available dates for bookings
          </p>
        </div>
        <Button onClick={handleSave} isLoading={isSaving}>
          <Save className="h-4 w-4" />
          Save Changes
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Calendar */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarCheck className="h-5 w-5 text-brand-600" />
              Select Available Dates
            </CardTitle>
            <CardDescription>
              Click on dates to toggle availability. Green dates are available
              for bookings.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center">
              <DayPicker
                mode="multiple"
                selected={selectedDates}
                onDayClick={handleDayClick}
                fromDate={today}
                toDate={threeMonthsLater}
                numberOfMonths={2}
                modifiersStyles={{
                  selected: {
                    backgroundColor: "#14b8a6",
                    color: "white",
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
                }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-body text-ink-muted">
                  Available dates
                </span>
                <Badge variant="success">{selectedDates.length}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-body text-ink-muted">This month</span>
                <span className="text-body font-medium text-ink">
                  {
                    selectedDates.filter(
                      (d) =>
                        d.getMonth() === today.getMonth() &&
                        d.getFullYear() === today.getFullYear()
                    ).length
                  }{" "}
                  days
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-body text-ink-muted">Next month</span>
                <span className="text-body font-medium text-ink">
                  {
                    selectedDates.filter((d) => {
                      const nextMonth = addMonths(today, 1);
                      return (
                        d.getMonth() === nextMonth.getMonth() &&
                        d.getFullYear() === nextMonth.getFullYear()
                      );
                    }).length
                  }{" "}
                  days
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Select</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => {
                  const next7Days = Array.from({ length: 7 }, (_, i) => {
                    const date = new Date();
                    date.setDate(date.getDate() + i);
                    return date;
                  });
                  setSelectedDates(next7Days);
                }}
              >
                Next 7 days
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => {
                  const next14Days = Array.from({ length: 14 }, (_, i) => {
                    const date = new Date();
                    date.setDate(date.getDate() + i);
                    return date;
                  });
                  setSelectedDates(next14Days);
                }}
              >
                Next 14 days
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => selectMonth(0)}
              >
                This month
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => selectMonth(1)}
              >
                Next month
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start text-destructive hover:text-destructive"
                onClick={() => setSelectedDates([])}
              >
                Clear all
              </Button>
            </CardContent>
          </Card>

          {/* Info */}
          <div className="flex gap-3 rounded-md bg-navy-50 p-4">
            <Info className="h-5 w-5 text-navy-500 shrink-0 mt-0.5" />
            <p className="text-small text-ink-muted">
              Dates with confirmed bookings cannot be unmarked. They will appear
              with a different color on the calendar.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

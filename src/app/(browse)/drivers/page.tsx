"use client";

import { useState, useMemo } from "react";
import { ProviderCard } from "@/components/providers/provider-card";
import { ProviderFilters, type FilterState } from "@/components/providers/provider-filters";
import { Car } from "lucide-react";
import { mockDrivers } from "@/lib/mock-data/providers";

export default function DriversPage() {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    location: "",
    vehicleType: "",
    languages: [],
    minRating: 0,
    sortBy: "rating",
  });

  const filteredDrivers = useMemo(() => {
    let result = [...mockDrivers];

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        (d) =>
          d.profile?.full_name.toLowerCase().includes(searchLower) ||
          d.bio?.toLowerCase().includes(searchLower) ||
          d.location_city.toLowerCase().includes(searchLower)
      );
    }

    // Location filter
    if (filters.location) {
      result = result.filter((d) =>
        d.location_city.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    // Vehicle type filter
    if (filters.vehicleType) {
      result = result.filter(
        (d) => d.vehicle?.vehicle_type === filters.vehicleType
      );
    }

    // Language filter
    if (filters.languages.length > 0) {
      result = result.filter((d) =>
        filters.languages.some((lang) =>
          d.languages.some((l) => l.toLowerCase() === lang.toLowerCase())
        )
      );
    }

    // Rating filter
    if (filters.minRating > 0) {
      result = result.filter((d) => d.average_rating >= filters.minRating);
    }

    // Sort
    switch (filters.sortBy) {
      case "rating":
        result.sort((a, b) => b.average_rating - a.average_rating);
        break;
      case "reviews":
        result.sort((a, b) => b.total_reviews - a.total_reviews);
        break;
      case "trips":
        result.sort((a, b) => b.total_trips - a.total_trips);
        break;
      case "newest":
        break;
    }

    return result;
  }, [filters]);

  return (
    <div className="py-8 bg-slate-50/50 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50">
              <Car className="h-5 w-5 text-primary-600" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Find Drivers</h1>
          </div>
          <p className="text-slate-500">
            Book trusted drivers with verified vehicles for your journey
          </p>
        </div>

        {/* Search bar (always visible) */}
        <div className="mb-6">
          <ProviderFilters
            filters={filters}
            onFiltersChange={setFilters}
            providerType="driver"
            variant="search-bar"
          />
        </div>

        {/* Content */}
        <div className="grid gap-6 lg:grid-cols-4">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block">
            <ProviderFilters
              filters={filters}
              onFiltersChange={setFilters}
              providerType="driver"
              variant="sidebar"
            />
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            <p className="text-sm text-slate-500 mb-4">
              {filteredDrivers.length} driver{filteredDrivers.length !== 1 ? "s" : ""} found
            </p>

            {filteredDrivers.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl border border-slate-200/80">
                <Car className="h-12 w-12 mx-auto text-slate-300" />
                <p className="mt-4 text-slate-600">
                  No drivers found matching your criteria
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Try adjusting your filters
                </p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2">
                {filteredDrivers.map((driver) => (
                  <ProviderCard key={driver.id} provider={driver} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

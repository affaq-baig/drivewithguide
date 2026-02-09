"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, SlidersHorizontal, X, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FilterState {
  search: string;
  location: string;
  vehicleType: string;
  languages: string[];
  minRating: number;
  sortBy: string;
}

interface ProviderFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  providerType: "driver" | "guide";
  variant?: "search-bar" | "sidebar" | "full";
}

const locationOptions = [
  { value: "", label: "All Locations" },
  { value: "hunza", label: "Hunza Valley" },
  { value: "skardu", label: "Skardu" },
  { value: "gilgit", label: "Gilgit" },
  { value: "swat", label: "Swat Valley" },
  { value: "chitral", label: "Chitral" },
  { value: "naran", label: "Naran Kaghan" },
  { value: "islamabad", label: "Islamabad" },
  { value: "lahore", label: "Lahore" },
];

const vehicleTypeOptions = [
  { value: "", label: "All Vehicle Types" },
  { value: "sedan", label: "Sedan" },
  { value: "suv", label: "SUV" },
  { value: "jeep", label: "Jeep / 4x4" },
  { value: "van", label: "Van" },
  { value: "coaster", label: "Coaster" },
  { value: "hiace", label: "Hiace" },
];

const languageOptions = [
  { value: "english", label: "English" },
  { value: "urdu", label: "Urdu" },
  { value: "punjabi", label: "Punjabi" },
  { value: "pashto", label: "Pashto" },
  { value: "burushaski", label: "Burushaski" },
  { value: "balti", label: "Balti" },
];

const sortOptions = [
  { value: "rating", label: "Highest Rated" },
  { value: "reviews", label: "Most Reviews" },
  { value: "trips", label: "Most Trips" },
  { value: "newest", label: "Newest" },
];

export function ProviderFilters({
  filters,
  onFiltersChange,
  providerType,
  variant = "full",
}: ProviderFiltersProps) {
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const updateFilter = <K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const toggleLanguage = (lang: string) => {
    const newLanguages = filters.languages.includes(lang)
      ? filters.languages.filter((l) => l !== lang)
      : [...filters.languages, lang];
    updateFilter("languages", newLanguages);
  };

  const clearFilters = () => {
    onFiltersChange({
      search: "",
      location: "",
      vehicleType: "",
      languages: [],
      minRating: 0,
      sortBy: "rating",
    });
  };

  const hasActiveFilters =
    filters.location ||
    filters.vehicleType ||
    filters.languages.length > 0 ||
    filters.minRating > 0;

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Location */}
      <div className="space-y-2">
        <Label>Location</Label>
        <Select
          value={filters.location}
          onChange={(e) => updateFilter("location", e.target.value)}
        >
          {locationOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </div>

      {/* Vehicle Type - only for drivers */}
      {providerType === "driver" && (
        <div className="space-y-2">
          <Label>Vehicle Type</Label>
          <Select
            value={filters.vehicleType}
            onChange={(e) => updateFilter("vehicleType", e.target.value)}
          >
            {vehicleTypeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </div>
      )}

      {/* Languages */}
      <div className="space-y-2">
        <Label>Languages</Label>
        <div className="flex flex-wrap gap-2">
          {languageOptions.map((lang) => (
            <button
              key={lang.value}
              type="button"
              onClick={() => toggleLanguage(lang.value)}
              className={cn(
                "px-3 py-1.5 text-sm rounded-full border transition-colors duration-150",
                filters.languages.includes(lang.value)
                  ? "bg-primary-600 border-primary-600 text-white"
                  : "border-slate-200 text-slate-600 hover:border-slate-300"
              )}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      {/* Minimum Rating */}
      <div className="space-y-2">
        <Label>Minimum Rating</Label>
        <div className="flex gap-2">
          {[0, 3, 4, 4.5].map((rating) => (
            <button
              key={rating}
              type="button"
              onClick={() => updateFilter("minRating", rating)}
              className={cn(
                "flex items-center gap-1 px-3 py-1.5 text-sm rounded-full border transition-colors duration-150",
                filters.minRating === rating
                  ? "bg-primary-600 border-primary-600 text-white"
                  : "border-slate-200 text-slate-600 hover:border-slate-300"
              )}
            >
              {rating === 0 ? (
                "Any"
              ) : (
                <>
                  <Star className="h-3 w-3 fill-current" />
                  {rating}+
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          className="w-full"
        >
          <X className="h-4 w-4" />
          Clear all filters
        </Button>
      )}
    </div>
  );

  const SearchBar = () => (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          type="text"
          placeholder={`Search ${providerType}s...`}
          value={filters.search}
          onChange={(e) => updateFilter("search", e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowMobileFilters(true)}
          className="lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {hasActiveFilters && (
            <Badge variant="primary" size="sm" className="ml-1">
              {(filters.location ? 1 : 0) +
                (filters.vehicleType ? 1 : 0) +
                filters.languages.length +
                (filters.minRating > 0 ? 1 : 0)}
            </Badge>
          )}
        </Button>

        <Select
          value={filters.sortBy}
          onChange={(e) => updateFilter("sortBy", e.target.value)}
          className="w-40"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </div>
    </div>
  );

  const Sidebar = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </CardTitle>
      </CardHeader>
      <CardContent>
        <FilterContent />
      </CardContent>
    </Card>
  );

  const MobileModal = () => (
    showMobileFilters && (
      <div className="fixed inset-0 z-50 lg:hidden">
        <div
          className="absolute inset-0 bg-slate-900/50"
          onClick={() => setShowMobileFilters(false)}
        />
        <div className="absolute inset-x-0 bottom-0 max-h-[80vh] overflow-auto rounded-t-2xl bg-white p-6 shadow-xl animate-slide-up">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-slate-900">Filters</h2>
            <button
              onClick={() => setShowMobileFilters(false)}
              className="p-2 text-slate-500 hover:text-slate-900"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <FilterContent />
          <Button
            className="w-full mt-6"
            onClick={() => setShowMobileFilters(false)}
          >
            Apply Filters
          </Button>
        </div>
      </div>
    )
  );

  if (variant === "search-bar") {
    return (
      <>
        <SearchBar />
        <MobileModal />
      </>
    );
  }

  if (variant === "sidebar") {
    return <Sidebar />;
  }

  return (
    <>
      <SearchBar />
      <div className="hidden lg:block mt-6">
        <Sidebar />
      </div>
      <MobileModal />
    </>
  );
}

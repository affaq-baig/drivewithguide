"use client";

import { useProviderSignupStore } from "@/lib/stores/provider-signup-store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Car, Compass, Users, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProviderType } from "@/lib/types";

const providerTypes: { value: ProviderType; label: string; icon: typeof Car; description: string }[] = [
  {
    value: "driver",
    label: "Driver",
    icon: Car,
    description: "Transport travelers with your vehicle",
  },
  {
    value: "guide",
    label: "Guide",
    icon: Compass,
    description: "Share local knowledge and culture",
  },
  {
    value: "both",
    label: "Driver & Guide",
    icon: Users,
    description: "Offer complete travel experiences",
  },
];

const commonLanguages = [
  { value: "urdu", label: "Urdu" },
  { value: "english", label: "English" },
  { value: "punjabi", label: "Punjabi" },
  { value: "pashto", label: "Pashto" },
  { value: "sindhi", label: "Sindhi" },
  { value: "balochi", label: "Balochi" },
];

const regionOptions = [
  { value: "gilgit-baltistan", label: "Gilgit-Baltistan" },
  { value: "khyber-pakhtunkhwa", label: "Khyber Pakhtunkhwa" },
  { value: "punjab", label: "Punjab" },
  { value: "sindh", label: "Sindh" },
  { value: "balochistan", label: "Balochistan" },
  { value: "islamabad", label: "Islamabad Capital Territory" },
  { value: "azad-kashmir", label: "Azad Kashmir" },
];

// City suggestions per region
const citySuggestions: Record<string, string[]> = {
  "gilgit-baltistan": ["Gilgit", "Hunza", "Skardu", "Khaplu", "Gojal"],
  "khyber-pakhtunkhwa": ["Peshawar", "Swat", "Chitral", "Abbottabad", "Naran"],
  "punjab": ["Lahore", "Rawalpindi", "Multan", "Faisalabad"],
  "sindh": ["Karachi", "Hyderabad", "Sukkur"],
  "balochistan": ["Quetta", "Gwadar", "Ziarat"],
  "islamabad": ["Islamabad"],
  "azad-kashmir": ["Muzaffarabad", "Rawalakot", "Mirpur"],
};

export function Step1AboutYou() {
  const { data, updateData, nextStep } = useProviderSignupStore();

  const handleTypeSelect = (type: ProviderType) => {
    updateData({ providerType: type });
  };

  const toggleLanguage = (lang: string) => {
    const newLanguages = data.languages.includes(lang)
      ? data.languages.filter((l) => l !== lang)
      : [...data.languages, lang];
    updateData({ languages: newLanguages });
  };

  const canProceed =
    data.providerType &&
    data.languages.length > 0 &&
    data.locationCity &&
    data.locationRegion &&
    data.phone.length >= 10;

  const suggestions = data.locationRegion ? citySuggestions[data.locationRegion] || [] : [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tell us about yourself</CardTitle>
        <CardDescription>
          Basic information to get you started. Takes about 2 minutes.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* Provider Type Selection */}
        <div className="space-y-3">
          <Label className="text-base">What type of provider are you?</Label>
          <div className="grid gap-3 sm:grid-cols-3">
            {providerTypes.map((type) => {
              const Icon = type.icon;
              const isSelected = data.providerType === type.value;

              return (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => handleTypeSelect(type.value)}
                  className={cn(
                    "relative flex flex-col items-center gap-2 rounded-lg border-2 p-5 text-center transition-all min-h-[140px]",
                    isSelected
                      ? "border-brand-500 bg-brand-50"
                      : "border-navy-200 hover:border-navy-300 hover:bg-navy-50"
                  )}
                >
                  {isSelected && (
                    <div className="absolute top-2 right-2 h-5 w-5 rounded-full bg-brand-500 flex items-center justify-center">
                      <Check className="h-3 w-3 text-white" />
                    </div>
                  )}
                  <div
                    className={cn(
                      "flex h-14 w-14 items-center justify-center rounded-full",
                      isSelected ? "bg-brand-500 text-white" : "bg-navy-100 text-navy-600"
                    )}
                  >
                    <Icon className="h-7 w-7" />
                  </div>
                  <span className="text-h4 text-navy-900">{type.label}</span>
                  <span className="text-small text-ink-muted">
                    {type.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Location - Combined Region & City */}
        <div className="space-y-4">
          <Label className="text-base">Where are you based?</Label>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="region" className="text-small">Region</Label>
              <Select
                id="region"
                value={data.locationRegion}
                onChange={(e) => {
                  updateData({ locationRegion: e.target.value, locationCity: "" });
                }}
              >
                <option value="">Select region...</option>
                {regionOptions.map((region) => (
                  <option key={region.value} value={region.value}>
                    {region.label}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="city" className="text-small">City</Label>
              <Input
                id="city"
                placeholder="e.g., Gilgit, Hunza"
                value={data.locationCity}
                onChange={(e) => updateData({ locationCity: e.target.value })}
                list="city-suggestions"
              />
              {suggestions.length > 0 && (
                <datalist id="city-suggestions">
                  {suggestions.map((city) => (
                    <option key={city} value={city} />
                  ))}
                </datalist>
              )}
            </div>
          </div>
        </div>

        {/* Languages - Simple checkboxes */}
        <div className="space-y-3">
          <Label className="text-base">Languages you speak</Label>
          <p className="text-small text-ink-muted">Select all that apply</p>
          <div className="flex flex-wrap gap-2">
            {commonLanguages.map((lang) => {
              const isSelected = data.languages.includes(lang.value);
              return (
                <button
                  key={lang.value}
                  type="button"
                  onClick={() => toggleLanguage(lang.value)}
                  className={cn(
                    "px-4 py-2.5 text-body rounded-lg border-2 transition-all min-h-[44px]",
                    isSelected
                      ? "border-brand-500 bg-brand-50 text-brand-700 font-medium"
                      : "border-navy-200 text-ink-muted hover:border-navy-300"
                  )}
                >
                  {isSelected && <Check className="inline h-4 w-4 mr-1.5" />}
                  {lang.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Phone Number */}
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-base">Phone Number</Label>
          <p className="text-small text-ink-muted">
            Travelers will use this to contact you
          </p>
          <Input
            id="phone"
            type="tel"
            placeholder="03XX-XXXXXXX"
            value={data.phone}
            onChange={(e) => updateData({ phone: e.target.value })}
            className="max-w-xs"
          />
        </div>

        {/* Navigation */}
        <div className="flex justify-end pt-4 border-t border-navy-100">
          <Button
            onClick={nextStep}
            disabled={!canProceed}
            size="lg"
            className="min-w-[140px]"
          >
            Continue
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

"use client";

import { useProviderSignupStore } from "@/lib/stores/provider-signup-store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Info, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { VehicleType } from "@/lib/types";

const vehicleTypes: { value: VehicleType; label: string; description: string }[] = [
  { value: "sedan", label: "Sedan", description: "4 passengers" },
  { value: "suv", label: "SUV", description: "5-7 passengers" },
  { value: "jeep", label: "Jeep / 4x4", description: "Off-road capable" },
  { value: "van", label: "Van", description: "8-12 passengers" },
  { value: "coaster", label: "Coaster", description: "20-30 passengers" },
  { value: "hiace", label: "Hiace", description: "12-15 passengers" },
];

const specializationOptions = [
  { value: "cultural", label: "Cultural & Heritage" },
  { value: "adventure", label: "Adventure & Trekking" },
  { value: "photography", label: "Photography Tours" },
  { value: "wildlife", label: "Wildlife & Nature" },
  { value: "historical", label: "Historical Sites" },
  { value: "food", label: "Food & Culinary" },
];

// Market rate guidance
const marketRates: Record<VehicleType, { min: number; max: number }> = {
  sedan: { min: 8000, max: 12000 },
  suv: { min: 12000, max: 18000 },
  jeep: { min: 15000, max: 25000 },
  van: { min: 18000, max: 28000 },
  coaster: { min: 25000, max: 40000 },
  hiace: { min: 20000, max: 30000 },
};

const guideRates = { min: 5000, max: 12000 };

export function Step2Services() {
  const { data, updateData, nextStep, prevStep } = useProviderSignupStore();

  const isDriver = data.providerType === "driver" || data.providerType === "both";
  const isGuide = data.providerType === "guide" || data.providerType === "both";

  const toggleSpecialization = (spec: string) => {
    const newSpecs = data.specializations.includes(spec)
      ? data.specializations.filter((s) => s !== spec)
      : [...data.specializations, spec];
    updateData({ specializations: newSpecs });
  };

  const canProceed = () => {
    const hasValidBio = data.bio.length >= 20;
    const hasValidPrice = data.dailyRate > 0;

    if (isDriver) {
      const hasVehicle = data.vehicleType && data.vehicleMakeModel;
      if (isGuide) {
        return hasVehicle && data.specializations.length > 0 && hasValidBio && hasValidPrice;
      }
      return hasVehicle && hasValidBio && hasValidPrice;
    }

    if (isGuide) {
      return data.specializations.length > 0 && hasValidBio && hasValidPrice;
    }

    return false;
  };

  // Get rate guidance based on selection
  const getRateGuidance = () => {
    if (isDriver && data.vehicleType) {
      const rates = marketRates[data.vehicleType];
      return `Market rate: PKR ${rates.min.toLocaleString()} - ${rates.max.toLocaleString()}/day`;
    }
    if (isGuide && !isDriver) {
      return `Market rate: PKR ${guideRates.min.toLocaleString()} - ${guideRates.max.toLocaleString()}/day`;
    }
    return "Set a competitive daily rate";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {isDriver && isGuide
            ? "Your Vehicle & Expertise"
            : isDriver
            ? "Your Vehicle"
            : "Your Expertise"}
        </CardTitle>
        <CardDescription>
          Tell travelers what you offer. You can add more details later.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* Vehicle Section - for drivers */}
        {isDriver && (
          <div className="space-y-6">
            <div className="space-y-3">
              <Label className="text-base">Vehicle Type</Label>
              <div className="grid gap-2 sm:grid-cols-3">
                {vehicleTypes.map((type) => {
                  const isSelected = data.vehicleType === type.value;
                  return (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => updateData({ vehicleType: type.value })}
                      className={cn(
                        "flex flex-col items-start p-4 rounded-lg border-2 transition-all text-left min-h-[80px]",
                        isSelected
                          ? "border-brand-500 bg-brand-50"
                          : "border-navy-200 hover:border-navy-300"
                      )}
                    >
                      <span className="text-body font-medium text-navy-900">{type.label}</span>
                      <span className="text-small text-ink-muted">{type.description}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="vehicleMakeModel" className="text-base">Vehicle Make & Model</Label>
              <Input
                id="vehicleMakeModel"
                placeholder="e.g., Toyota Land Cruiser, Toyota Hilux"
                value={data.vehicleMakeModel}
                onChange={(e) => updateData({ vehicleMakeModel: e.target.value })}
              />
              <p className="text-small text-ink-muted">
                This helps travelers know what to expect
              </p>
            </div>
          </div>
        )}

        {/* Guide Section */}
        {isGuide && (
          <div className="space-y-3">
            <Label className="text-base">Your Specializations</Label>
            <p className="text-small text-ink-muted">What types of tours do you excel at?</p>
            <div className="flex flex-wrap gap-2">
              {specializationOptions.map((spec) => {
                const isSelected = data.specializations.includes(spec.value);
                return (
                  <button
                    key={spec.value}
                    type="button"
                    onClick={() => toggleSpecialization(spec.value)}
                    className={cn(
                      "px-4 py-2.5 text-body rounded-lg border-2 transition-all min-h-[44px]",
                      isSelected
                        ? "border-brand-500 bg-brand-50 text-brand-700 font-medium"
                        : "border-navy-200 text-ink-muted hover:border-navy-300"
                    )}
                  >
                    {isSelected && <Check className="inline h-4 w-4 mr-1.5" />}
                    {spec.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Daily Rate */}
        <div className="space-y-2">
          <Label htmlFor="dailyRate" className="text-base">Daily Rate (PKR)</Label>
          <div className="flex items-center gap-3">
            <div className="relative max-w-[200px]">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted">PKR</span>
              <Input
                id="dailyRate"
                type="number"
                min={0}
                step={500}
                value={data.dailyRate || ""}
                onChange={(e) => updateData({ dailyRate: parseInt(e.target.value) || 0 })}
                className="pl-12"
                placeholder="15,000"
              />
            </div>
            <span className="text-body text-ink-muted">per day</span>
          </div>
          <div className="flex items-center gap-2 text-small text-ink-muted">
            <Info className="h-4 w-4 text-brand-500" />
            {getRateGuidance()}
          </div>
        </div>

        {/* Bio */}
        <div className="space-y-2">
          <Label htmlFor="bio" className="text-base">Short Bio</Label>
          <Textarea
            id="bio"
            placeholder="Example: I've been driving tourists through the Karakoram Highway for 10 years. I know all the best viewpoints and local restaurants!"
            value={data.bio}
            onChange={(e) => updateData({ bio: e.target.value })}
            className="min-h-[100px]"
          />
          <div className="flex justify-between">
            <p className="text-small text-ink-muted">
              Keep it friendly and personal - what makes you unique?
            </p>
            <span className={cn(
              "text-small",
              data.bio.length >= 20 ? "text-brand-600" : "text-ink-muted"
            )}>
              {data.bio.length}/20 min
            </span>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between pt-4 border-t border-navy-100">
          <Button variant="outline" onClick={prevStep} size="lg">
            Back
          </Button>
          <Button onClick={nextStep} disabled={!canProceed()} size="lg" className="min-w-[140px]">
            Continue
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

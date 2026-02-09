"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { MultiSelect } from "@/components/ui/multi-select";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { FileUpload } from "@/components/ui/file-upload";
import { Save, Camera, Car } from "lucide-react";

const languageOptions = [
  { value: "urdu", label: "Urdu" },
  { value: "english", label: "English" },
  { value: "punjabi", label: "Punjabi" },
  { value: "pashto", label: "Pashto" },
  { value: "sindhi", label: "Sindhi" },
  { value: "burushaski", label: "Burushaski" },
  { value: "shina", label: "Shina" },
  { value: "balti", label: "Balti" },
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

const vehicleFeatureOptions = [
  { value: "ac", label: "Air Conditioning" },
  { value: "heater", label: "Heater" },
  { value: "wifi", label: "WiFi" },
  { value: "usb", label: "USB Charging" },
  { value: "bluetooth", label: "Bluetooth Audio" },
  { value: "gps", label: "GPS Navigation" },
  { value: "first-aid", label: "First Aid Kit" },
  { value: "4wd", label: "4WD / All-Wheel Drive" },
];

export default function ProfilePage() {
  const [isSaving, setIsSaving] = useState(false);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  // Mock data - will be replaced with real data
  const [formData, setFormData] = useState({
    fullName: "Hassan Khan",
    phone: "+92 300 1234567",
    bio: "Professional driver with 10+ years of experience navigating the beautiful Northern Areas of Pakistan. I specialize in mountain routes and can guide you through Hunza, Skardu, and the Karakoram Highway safely.",
    languages: ["urdu", "english", "burushaski"],
    experienceYears: 10,
    locationCity: "Gilgit",
    locationRegion: "gilgit-baltistan",

    // Vehicle
    vehicleMake: "Toyota",
    vehicleModel: "Land Cruiser",
    vehicleYear: 2020,
    vehicleColor: "White",
    vehicleCapacity: 7,
    vehicleFeatures: ["ac", "heater", "4wd", "first-aid", "gps"],
  });

  const handleSave = async () => {
    setIsSaving(true);
    // TODO: Save to Supabase
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
  };

  const updateField = (field: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-h1 text-navy-900">Profile</h1>
          <p className="text-body text-ink-muted mt-1">
            Manage your public profile and vehicle information
          </p>
        </div>
        <Button onClick={handleSave} isLoading={isSaving}>
          <Save className="h-4 w-4" />
          Save Changes
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Info */}
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>
                This information will be displayed on your public profile
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Avatar */}
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Avatar
                    size="2xl"
                    fallback={formData.fullName}
                    src={avatarFile ? URL.createObjectURL(avatarFile) : undefined}
                  />
                  <label className="absolute -bottom-1 -right-1 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-brand-500 text-white hover:bg-brand-600 transition-colors">
                    <Camera className="h-4 w-4" />
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => setAvatarFile(e.target.files?.[0] || null)}
                    />
                  </label>
                </div>
                <div>
                  <p className="text-body font-medium text-ink">Profile Photo</p>
                  <p className="text-small text-ink-muted">
                    JPG or PNG. Max 5MB.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => updateField("fullName", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={formData.bio}
                  onChange={(e) => updateField("bio", e.target.value)}
                  className="min-h-[120px]"
                />
                <p className="text-small text-ink-muted">
                  {formData.bio.length}/500 characters
                </p>
              </div>

              <div className="space-y-2">
                <Label>Languages</Label>
                <MultiSelect
                  options={languageOptions}
                  value={formData.languages}
                  onChange={(languages) => updateField("languages", languages)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="experience">Years of Experience</Label>
                  <Input
                    id="experience"
                    type="number"
                    value={formData.experienceYears}
                    onChange={(e) =>
                      updateField("experienceYears", parseInt(e.target.value))
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="region">Region</Label>
                  <Select
                    id="region"
                    value={formData.locationRegion}
                    onChange={(e) => updateField("locationRegion", e.target.value)}
                  >
                    {regionOptions.map((region) => (
                      <option key={region.value} value={region.value}>
                        {region.label}
                      </option>
                    ))}
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={formData.locationCity}
                    onChange={(e) => updateField("locationCity", e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vehicle Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Car className="h-5 w-5 text-brand-600" />
                Vehicle Information
              </CardTitle>
              <CardDescription>
                Details about your vehicle for travelers
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="make">Make</Label>
                  <Input
                    id="make"
                    value={formData.vehicleMake}
                    onChange={(e) => updateField("vehicleMake", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="model">Model</Label>
                  <Input
                    id="model"
                    value={formData.vehicleModel}
                    onChange={(e) => updateField("vehicleModel", e.target.value)}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="year">Year</Label>
                  <Input
                    id="year"
                    type="number"
                    value={formData.vehicleYear}
                    onChange={(e) =>
                      updateField("vehicleYear", parseInt(e.target.value))
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="color">Color</Label>
                  <Input
                    id="color"
                    value={formData.vehicleColor}
                    onChange={(e) => updateField("vehicleColor", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="capacity">Capacity</Label>
                  <Input
                    id="capacity"
                    type="number"
                    value={formData.vehicleCapacity}
                    onChange={(e) =>
                      updateField("vehicleCapacity", parseInt(e.target.value))
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Vehicle Features</Label>
                <MultiSelect
                  options={vehicleFeatureOptions}
                  value={formData.vehicleFeatures}
                  onChange={(features) => updateField("vehicleFeatures", features)}
                />
              </div>

              {/* Vehicle Photos */}
              <div className="space-y-2">
                <Label>Vehicle Photos</Label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <FileUpload
                    accept="image/*"
                    value={null}
                    onChange={() => {}}
                    description="Front view of your vehicle"
                  />
                  <FileUpload
                    accept="image/*"
                    value={null}
                    onChange={() => {}}
                    description="Interior of your vehicle"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Profile Preview */}
          <Card>
            <CardHeader>
              <CardTitle>Profile Preview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <Avatar
                  size="2xl"
                  fallback={formData.fullName}
                  src={avatarFile ? URL.createObjectURL(avatarFile) : undefined}
                  className="mx-auto"
                />
                <h3 className="mt-3 text-h4 text-navy-900">
                  {formData.fullName}
                </h3>
                <p className="text-small text-ink-muted">
                  {formData.locationCity}, {formData.locationRegion}
                </p>
              </div>

              <div className="flex flex-wrap gap-1 justify-center">
                {formData.languages.map((lang) => (
                  <Badge key={lang} variant="default" size="sm">
                    {languageOptions.find((l) => l.value === lang)?.label}
                  </Badge>
                ))}
              </div>

              <div className="border-t border-navy-200 pt-4 space-y-2 text-small">
                <div className="flex justify-between">
                  <span className="text-ink-muted">Experience</span>
                  <span className="text-ink">{formData.experienceYears} years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">Vehicle</span>
                  <span className="text-ink">
                    {formData.vehicleMake} {formData.vehicleModel}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">Capacity</span>
                  <span className="text-ink">{formData.vehicleCapacity} passengers</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tips */}
          <Card>
            <CardHeader>
              <CardTitle>Profile Tips</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-small text-ink-muted">
                <li className="flex gap-2">
                  <span className="text-brand-500">•</span>
                  Add a professional photo to increase trust
                </li>
                <li className="flex gap-2">
                  <span className="text-brand-500">•</span>
                  Write a detailed bio highlighting your experience
                </li>
                <li className="flex gap-2">
                  <span className="text-brand-500">•</span>
                  List all languages you can communicate in
                </li>
                <li className="flex gap-2">
                  <span className="text-brand-500">•</span>
                  Upload clear photos of your vehicle
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

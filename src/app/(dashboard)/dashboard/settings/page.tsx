"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar } from "@/components/ui/avatar";
import {
  User,
  Mail,
  Phone,
  Bell,
  Shield,
  Camera,
  Save,
  Globe,
} from "lucide-react";

// Mock user data
const mockUser = {
  name: "Ahmed Ali",
  email: "ahmed@example.com",
  phone: "+92 321 9876543",
  avatarUrl: null,
};

export default function SettingsPage() {
  const [name, setName] = useState(mockUser.name);
  const [phone, setPhone] = useState(mockUser.phone);
  const [isSaving, setIsSaving] = useState(false);

  // Notification preferences
  const [emailBookings, setEmailBookings] = useState(true);
  const [emailPromotions, setEmailPromotions] = useState(false);
  const [smsBookings, setSmsBookings] = useState(true);

  const handleSaveProfile = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSaving(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-h1 text-navy-900">Settings</h1>
        <p className="text-body text-ink-muted mt-1">
          Manage your account settings and preferences
        </p>
      </div>

      {/* Profile Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5 text-brand-600" />
            Profile Information
          </CardTitle>
          <CardDescription>
            Update your personal information
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Avatar */}
          <div className="flex items-center gap-4">
            <Avatar size="xl" fallback={name} src={mockUser.avatarUrl || undefined} />
            <Button variant="outline" size="sm">
              <Camera className="h-4 w-4" />
              Change Photo
            </Button>
          </div>

          {/* Form */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                value={mockUser.email}
                disabled
                className="bg-navy-50"
              />
              <p className="text-tiny text-ink-muted">
                Contact support to change email
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          <div className="flex justify-end">
            <Button onClick={handleSaveProfile} isLoading={isSaving}>
              <Save className="h-4 w-4" />
              Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Notification Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-brand-600" />
            Notification Preferences
          </CardTitle>
          <CardDescription>
            Choose how you want to receive notifications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Email Notifications */}
          <div>
            <h3 className="text-body font-medium text-ink flex items-center gap-2 mb-4">
              <Mail className="h-4 w-4 text-ink-muted" />
              Email Notifications
            </h3>
            <div className="space-y-4">
              <label className="flex items-center justify-between p-3 rounded-md border border-navy-200 cursor-pointer hover:bg-navy-50">
                <div>
                  <p className="text-body text-ink">Booking Updates</p>
                  <p className="text-small text-ink-muted">
                    Get notified about booking confirmations and changes
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={emailBookings}
                  onChange={(e) => setEmailBookings(e.target.checked)}
                  className="h-5 w-5 rounded border-navy-300 text-brand-600 focus:ring-brand-500"
                />
              </label>
              <label className="flex items-center justify-between p-3 rounded-md border border-navy-200 cursor-pointer hover:bg-navy-50">
                <div>
                  <p className="text-body text-ink">Promotions & Offers</p>
                  <p className="text-small text-ink-muted">
                    Receive special offers and promotional emails
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={emailPromotions}
                  onChange={(e) => setEmailPromotions(e.target.checked)}
                  className="h-5 w-5 rounded border-navy-300 text-brand-600 focus:ring-brand-500"
                />
              </label>
            </div>
          </div>

          {/* SMS Notifications */}
          <div>
            <h3 className="text-body font-medium text-ink flex items-center gap-2 mb-4">
              <Phone className="h-4 w-4 text-ink-muted" />
              SMS Notifications
            </h3>
            <div className="space-y-4">
              <label className="flex items-center justify-between p-3 rounded-md border border-navy-200 cursor-pointer hover:bg-navy-50">
                <div>
                  <p className="text-body text-ink">Booking Alerts</p>
                  <p className="text-small text-ink-muted">
                    Receive SMS alerts for important booking updates
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={smsBookings}
                  onChange={(e) => setSmsBookings(e.target.checked)}
                  className="h-5 w-5 rounded border-navy-300 text-brand-600 focus:ring-brand-500"
                />
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Language & Region */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-brand-600" />
            Language & Region
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="language">Language</Label>
              <select
                id="language"
                className="w-full h-10 rounded-md border border-navy-200 px-3 text-body focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                <option value="en">English</option>
                <option value="ur">Urdu</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <select
                id="currency"
                className="w-full h-10 rounded-md border border-navy-200 px-3 text-body focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                <option value="pkr">PKR - Pakistani Rupee</option>
                <option value="usd">USD - US Dollar</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-brand-600" />
            Security
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-md border border-navy-200">
            <div>
              <p className="text-body font-medium text-ink">Change Password</p>
              <p className="text-small text-ink-muted">
                Update your password regularly for better security
              </p>
            </div>
            <Button variant="outline">Change Password</Button>
          </div>
          <div className="flex items-center justify-between p-4 rounded-md border border-navy-200">
            <div>
              <p className="text-body font-medium text-ink">Two-Factor Authentication</p>
              <p className="text-small text-ink-muted">
                Add an extra layer of security to your account
              </p>
            </div>
            <Button variant="outline">Enable</Button>
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-red-200">
        <CardHeader>
          <CardTitle className="text-red-600">Danger Zone</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 rounded-md border border-red-200 bg-red-50">
            <div>
              <p className="text-body font-medium text-red-900">Delete Account</p>
              <p className="text-small text-red-700">
                Permanently delete your account and all data
              </p>
            </div>
            <Button variant="destructive">Delete Account</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/ui/badge";
import {
  ChevronLeft,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Car,
  FileText,
  Check,
  X,
  AlertTriangle,
  Download,
  ExternalLink,
} from "lucide-react";

type ProviderType = "driver" | "guide" | "both";

// Mock application data
const mockApplication = {
  id: "1",
  status: "pending" as const,
  personalInfo: {
    name: "Muhammad Imran",
    email: "imran@example.com",
    phone: "+92 300 1234567",
    cnic: "35201-1234567-9",
    dateOfBirth: "March 15, 1985",
    address: "House 123, Street 45, Lahore",
  },
  providerInfo: {
    type: "driver" as ProviderType,
    experience: 5,
    languages: ["Urdu", "English", "Punjabi"],
    bio: "I have been driving professionally for over 5 years, specializing in northern area trips. I know all the routes to Hunza, Skardu, and Fairy Meadows very well. Safety is my top priority and I ensure comfortable journeys for all my passengers.",
    regions: ["Gilgit-Baltistan", "Khyber Pakhtunkhwa", "Punjab"],
  },
  vehicle: {
    make: "Toyota",
    model: "Land Cruiser",
    year: 2020,
    color: "White",
    plateNumber: "LEH-1234",
    capacity: 7,
  },
  documents: {
    cnic: {
      status: "verified",
      url: "/documents/cnic.jpg",
    },
    license: {
      status: "verified",
      url: "/documents/license.jpg",
    },
    vehicleRegistration: {
      status: "verified",
      url: "/documents/registration.jpg",
    },
    photo: {
      status: "verified",
      url: "/documents/photo.jpg",
    },
  },
  submittedAt: "February 8, 2026",
};

export default function ApplicationDetailPage() {
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState("");

  const handleApprove = async () => {
    setIsProcessing(true);
    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    // TODO: Update application status in Supabase
    router.push("/admin/applications?action=approved");
  };

  const handleReject = async () => {
    if (!rejectReason.trim()) return;
    setIsProcessing(true);
    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    // TODO: Update application status in Supabase with reason
    router.push("/admin/applications?action=rejected");
  };

  const getDocumentStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "text-brand-600 bg-brand-50";
      case "pending":
        return "text-amber-600 bg-amber-50";
      case "rejected":
        return "text-red-600 bg-red-50";
      default:
        return "text-ink-muted bg-navy-50";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/admin/applications">
            <ChevronLeft className="h-4 w-4" />
            Back to Applications
          </Link>
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-h1 text-navy-900">Application Review</h1>
            <StatusBadge status={mockApplication.status} />
          </div>
          <p className="text-small text-ink-muted mt-1">
            Submitted on {mockApplication.submittedAt}
          </p>
        </div>

        {mockApplication.status === "pending" && (
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setShowRejectModal(true)}
              disabled={isProcessing}
            >
              <X className="h-4 w-4" />
              Reject
            </Button>
            <Button onClick={handleApprove} isLoading={isProcessing}>
              <Check className="h-4 w-4" />
              Approve
            </Button>
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-brand-600" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start gap-4 mb-6">
                <Avatar size="xl" fallback={mockApplication.personalInfo.name} />
                <div>
                  <p className="text-h3 text-navy-900">
                    {mockApplication.personalInfo.name}
                  </p>
                  <p className="text-body text-ink-muted">
                    {mockApplication.providerInfo.type === "driver"
                      ? "Driver"
                      : mockApplication.providerInfo.type === "guide"
                      ? "Guide"
                      : "Driver & Guide"}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-ink-muted" />
                  <div>
                    <p className="text-small text-ink-muted">Email</p>
                    <p className="text-body text-ink">
                      {mockApplication.personalInfo.email}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-ink-muted" />
                  <div>
                    <p className="text-small text-ink-muted">Phone</p>
                    <p className="text-body text-ink">
                      {mockApplication.personalInfo.phone}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <FileText className="h-4 w-4 text-ink-muted" />
                  <div>
                    <p className="text-small text-ink-muted">CNIC</p>
                    <p className="text-body text-ink">
                      {mockApplication.personalInfo.cnic}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-ink-muted" />
                  <div>
                    <p className="text-small text-ink-muted">Date of Birth</p>
                    <p className="text-body text-ink">
                      {mockApplication.personalInfo.dateOfBirth}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:col-span-2">
                  <MapPin className="h-4 w-4 text-ink-muted mt-0.5" />
                  <div>
                    <p className="text-small text-ink-muted">Address</p>
                    <p className="text-body text-ink">
                      {mockApplication.personalInfo.address}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Provider Details */}
          <Card>
            <CardHeader>
              <CardTitle>Provider Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-small text-ink-muted">Experience</p>
                  <p className="text-body text-ink">
                    {mockApplication.providerInfo.experience} years
                  </p>
                </div>
                <div>
                  <p className="text-small text-ink-muted">Languages</p>
                  <p className="text-body text-ink">
                    {mockApplication.providerInfo.languages.join(", ")}
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-small text-ink-muted">Service Regions</p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {mockApplication.providerInfo.regions.map((region) => (
                      <span
                        key={region}
                        className="px-2 py-1 rounded-md bg-navy-100 text-small text-ink"
                      >
                        {region}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-navy-200">
                <p className="text-small text-ink-muted mb-2">Bio</p>
                <p className="text-body text-ink">{mockApplication.providerInfo.bio}</p>
              </div>
            </CardContent>
          </Card>

          {/* Vehicle Information */}
          {mockApplication.providerInfo.type !== "guide" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Car className="h-5 w-5 text-brand-600" />
                  Vehicle Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <p className="text-small text-ink-muted">Make & Model</p>
                    <p className="text-body text-ink">
                      {mockApplication.vehicle.make} {mockApplication.vehicle.model}
                    </p>
                  </div>
                  <div>
                    <p className="text-small text-ink-muted">Year</p>
                    <p className="text-body text-ink">{mockApplication.vehicle.year}</p>
                  </div>
                  <div>
                    <p className="text-small text-ink-muted">Color</p>
                    <p className="text-body text-ink">{mockApplication.vehicle.color}</p>
                  </div>
                  <div>
                    <p className="text-small text-ink-muted">Plate Number</p>
                    <p className="text-body text-ink font-mono">
                      {mockApplication.vehicle.plateNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-small text-ink-muted">Capacity</p>
                    <p className="text-body text-ink">
                      {mockApplication.vehicle.capacity} passengers
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar - Documents */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Documents</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(mockApplication.documents).map(([key, doc]) => (
                <div
                  key={key}
                  className="flex items-center justify-between p-3 rounded-md border border-navy-200"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-ink-muted" />
                    <div>
                      <p className="text-body font-medium text-ink capitalize">
                        {key === "cnic"
                          ? "CNIC"
                          : key === "vehicleRegistration"
                          ? "Vehicle Registration"
                          : key.charAt(0).toUpperCase() + key.slice(1)}
                      </p>
                      <span
                        className={`text-tiny px-2 py-0.5 rounded ${getDocumentStatusColor(
                          doc.status
                        )}`}
                      >
                        {doc.status}
                      </span>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4" />
                Download All Documents
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Mail className="h-4 w-4" />
                Contact Applicant
              </Button>
            </CardContent>
          </Card>

          {/* Warning */}
          <Card className="border-amber-200 bg-amber-50">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-body font-medium text-amber-900">
                    Review Carefully
                  </p>
                  <p className="text-small text-amber-700 mt-1">
                    Verify all documents are authentic before approving. Approved
                    providers will appear on the platform immediately.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-md w-full">
            <CardHeader>
              <CardTitle>Reject Application</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-body text-ink-muted">
                Please provide a reason for rejection. This will be sent to the
                applicant.
              </p>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Enter rejection reason..."
                className="w-full h-32 rounded-md border border-navy-200 px-4 py-3 text-body placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
              />
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowRejectModal(false)}
                  disabled={isProcessing}
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  className="flex-1"
                  onClick={handleReject}
                  disabled={!rejectReason.trim()}
                  isLoading={isProcessing}
                >
                  Reject Application
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

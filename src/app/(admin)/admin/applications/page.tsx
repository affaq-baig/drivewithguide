"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  FileCheck,
  Eye,
  MapPin,
  Calendar,
  Car,
  Users,
} from "lucide-react";

type ApplicationStatus = "pending" | "approved" | "rejected";

interface Application {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: "driver" | "guide" | "both";
  location: string;
  experience: number;
  status: ApplicationStatus;
  submittedAt: string;
  documents: {
    cnic: boolean;
    license: boolean;
    photo: boolean;
  };
}

// Mock applications data
const mockApplications: Application[] = [
  {
    id: "1",
    name: "Muhammad Imran",
    email: "imran@example.com",
    phone: "+92 300 1234567",
    type: "driver",
    location: "Lahore",
    experience: 5,
    status: "pending",
    submittedAt: "Feb 8, 2026",
    documents: { cnic: true, license: true, photo: true },
  },
  {
    id: "2",
    name: "Fatima Zahra",
    email: "fatima@example.com",
    phone: "+92 321 9876543",
    type: "guide",
    location: "Islamabad",
    experience: 3,
    status: "pending",
    submittedAt: "Feb 7, 2026",
    documents: { cnic: true, license: false, photo: true },
  },
  {
    id: "3",
    name: "Bilal Khan",
    email: "bilal@example.com",
    phone: "+92 333 5555555",
    type: "both",
    location: "Gilgit",
    experience: 8,
    status: "pending",
    submittedAt: "Feb 6, 2026",
    documents: { cnic: true, license: true, photo: true },
  },
  {
    id: "4",
    name: "Sara Ahmed",
    email: "sara@example.com",
    phone: "+92 345 1111111",
    type: "driver",
    location: "Karachi",
    experience: 2,
    status: "approved",
    submittedAt: "Feb 3, 2026",
    documents: { cnic: true, license: true, photo: true },
  },
  {
    id: "5",
    name: "Usman Shah",
    email: "usman@example.com",
    phone: "+92 300 9999999",
    type: "guide",
    location: "Peshawar",
    experience: 1,
    status: "rejected",
    submittedAt: "Feb 1, 2026",
    documents: { cnic: true, license: false, photo: false },
  },
];

const tabs = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending", count: 3 },
  { id: "approved", label: "Approved" },
  { id: "rejected", label: "Rejected" },
];

export default function ApplicationsPage() {
  const [activeTab, setActiveTab] = useState("pending");

  const filteredApplications = mockApplications.filter((app) => {
    if (activeTab === "all") return true;
    return app.status === activeTab;
  });

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "driver":
        return "Driver";
      case "guide":
        return "Guide";
      case "both":
        return "Driver & Guide";
      default:
        return type;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "driver":
        return <Car className="h-4 w-4" />;
      case "guide":
        return <Users className="h-4 w-4" />;
      case "both":
        return (
          <span className="flex items-center gap-0.5">
            <Car className="h-3 w-3" />
            <Users className="h-3 w-3" />
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-h1 text-navy-900">Provider Applications</h1>
        <p className="text-body text-ink-muted mt-1">
          Review and manage provider applications
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-h3 text-amber-900">3</p>
                <p className="text-small text-amber-700">Pending Review</p>
              </div>
              <FileCheck className="h-8 w-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-h3 text-navy-900">1</p>
                <p className="text-small text-ink-muted">Approved Today</p>
              </div>
              <FileCheck className="h-8 w-8 text-brand-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-h3 text-navy-900">12</p>
                <p className="text-small text-ink-muted">This Month</p>
              </div>
              <Calendar className="h-8 w-8 text-navy-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-navy-200 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "px-4 py-2 text-body font-medium border-b-2 -mb-px transition-colors whitespace-nowrap flex items-center gap-2",
              activeTab === tab.id
                ? "border-brand-500 text-brand-600"
                : "border-transparent text-ink-muted hover:text-ink"
            )}
          >
            {tab.label}
            {tab.count !== undefined && tab.count > 0 && (
              <span className="inline-flex items-center justify-center h-5 min-w-[20px] px-1.5 rounded-full bg-amber-100 text-amber-700 text-tiny">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {filteredApplications.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <FileCheck className="h-12 w-12 mx-auto text-ink-faint" />
              <p className="mt-4 text-body text-ink-muted">
                No applications found
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredApplications.map((app) => (
            <Card key={app.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:justify-between">
                  {/* Applicant Info */}
                  <div className="flex items-start gap-4">
                    <Avatar size="lg" fallback={app.name} />
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-body font-medium text-ink">
                          {app.name}
                        </p>
                        <StatusBadge status={app.status} />
                      </div>
                      <p className="text-small text-ink-muted mt-1">
                        {app.email} • {app.phone}
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-small text-ink-muted">
                        <span className="flex items-center gap-1">
                          {getTypeIcon(app.type)}
                          {getTypeLabel(app.type)}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {app.location}
                        </span>
                        <span>{app.experience} years exp.</span>
                      </div>
                    </div>
                  </div>

                  {/* Documents & Actions */}
                  <div className="flex flex-col items-end gap-3">
                    {/* Document Status */}
                    <div className="flex items-center gap-2 text-tiny">
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded",
                          app.documents.cnic
                            ? "bg-brand-100 text-brand-700"
                            : "bg-red-100 text-red-700"
                        )}
                      >
                        CNIC
                      </span>
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded",
                          app.documents.license
                            ? "bg-brand-100 text-brand-700"
                            : "bg-red-100 text-red-700"
                        )}
                      >
                        License
                      </span>
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded",
                          app.documents.photo
                            ? "bg-brand-100 text-brand-700"
                            : "bg-red-100 text-red-700"
                        )}
                      >
                        Photo
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <p className="text-small text-ink-faint mr-2">
                        {app.submittedAt}
                      </p>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/admin/applications/${app.id}`}>
                          <Eye className="h-4 w-4" />
                          Review
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/ui/badge";
import {
  Users,
  FileCheck,
  Car,
  TrendingUp,
  AlertTriangle,
  ChevronRight,
  Calendar,
} from "lucide-react";

// Mock admin stats
const stats = {
  totalProviders: 45,
  pendingApplications: 8,
  activeBookings: 23,
  monthlyRevenue: 485000,
  reportsThisWeek: 2,
};

// Mock recent applications
const recentApplications = [
  {
    id: "1",
    name: "Muhammad Imran",
    type: "driver",
    submittedAt: "2 hours ago",
    location: "Lahore",
  },
  {
    id: "2",
    name: "Fatima Zahra",
    type: "guide",
    submittedAt: "5 hours ago",
    location: "Islamabad",
  },
  {
    id: "3",
    name: "Bilal Khan",
    type: "both",
    submittedAt: "1 day ago",
    location: "Gilgit",
  },
];

// Mock recent activity
const recentActivity = [
  { message: "New booking confirmed: Hunza Valley trip", time: "10 min ago" },
  { message: "Provider Hassan Khan updated profile", time: "1 hour ago" },
  { message: "New review submitted (5 stars)", time: "2 hours ago" },
  { message: "Provider application approved: Ali Raza", time: "3 hours ago" },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-h1 text-navy-900">Admin Dashboard</h1>
        <p className="text-body text-ink-muted mt-1">
          Overview of platform activity and pending tasks
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-brand-100">
                <Users className="h-6 w-6 text-brand-600" />
              </div>
              <div>
                <p className="text-h2 text-navy-900">{stats.totalProviders}</p>
                <p className="text-small text-ink-muted">Active Providers</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-amber-100">
                <FileCheck className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <p className="text-h2 text-navy-900">{stats.pendingApplications}</p>
                <p className="text-small text-ink-muted">Pending Applications</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-purple-100">
                <Car className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-h2 text-navy-900">{stats.activeBookings}</p>
                <p className="text-small text-ink-muted">Active Bookings</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-emerald-100">
                <TrendingUp className="h-6 w-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-h2 text-navy-900">
                  PKR {(stats.monthlyRevenue / 1000).toFixed(0)}K
                </p>
                <p className="text-small text-ink-muted">This Month</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Pending Applications */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileCheck className="h-5 w-5 text-amber-600" />
              Pending Applications
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/applications">
                View all
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentApplications.map((app) => (
                <div
                  key={app.id}
                  className="flex items-center justify-between p-3 rounded-md border border-navy-200 hover:bg-navy-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Avatar size="md" fallback={app.name} />
                    <div>
                      <p className="text-body font-medium text-ink">{app.name}</p>
                      <p className="text-small text-ink-muted">
                        {app.type === "both" ? "Driver & Guide" : app.type.charAt(0).toUpperCase() + app.type.slice(1)} • {app.location}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <StatusBadge status="pending" />
                    <p className="text-tiny text-ink-faint mt-1">{app.submittedAt}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-brand-600" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 pb-4 border-b border-navy-100 last:border-0 last:pb-0"
                >
                  <div className="h-2 w-2 rounded-full bg-brand-500 mt-2 shrink-0" />
                  <div>
                    <p className="text-body text-ink">{activity.message}</p>
                    <p className="text-small text-ink-muted">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reports Alert */}
      {stats.reportsThisWeek > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-red-100">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <p className="text-body font-medium text-red-900">
                    {stats.reportsThisWeek} new reports this week
                  </p>
                  <p className="text-small text-red-700">
                    Review user reports and take necessary action
                  </p>
                </div>
              </div>
              <Button variant="outline" asChild>
                <Link href="/admin/reports">Review Reports</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

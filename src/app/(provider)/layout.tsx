"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { VerificationBadge } from "@/components/ui/badge";
import {
  MapPin,
  LayoutDashboard,
  Calendar,
  BookOpen,
  User,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
} from "lucide-react";
import { useState } from "react";

const navigation = [
  { name: "Dashboard", href: "/provider", icon: LayoutDashboard },
  { name: "Bookings", href: "/provider/bookings", icon: BookOpen },
  { name: "Availability", href: "/provider/availability", icon: Calendar },
  { name: "Profile", href: "/provider/profile", icon: User },
  { name: "Settings", href: "/provider/settings", icon: Settings },
];

export default function ProviderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // TODO: Get actual provider data from context/store
  const provider = {
    name: "Hassan Khan",
    location: "Gilgit",
    avatarUrl: null,
    verificationStatus: "approved" as const,
  };

  return (
    <div className="min-h-screen bg-navy-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-navy-200 transform transition-transform duration-200 lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-between border-b border-navy-200 px-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-500">
                <MapPin className="h-5 w-5 text-white" />
              </div>
              <span className="text-h4 font-semibold text-navy-900">
                DriveWithGuide
              </span>
            </Link>
            <button
              className="lg:hidden p-1 text-ink-muted"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Provider info */}
          <div className="border-b border-navy-200 p-4">
            <div className="flex items-center gap-3">
              <Avatar
                size="lg"
                fallback={provider.name}
                src={provider.avatarUrl || undefined}
              />
              <div className="flex-1 min-w-0">
                <p className="text-body font-medium text-ink truncate">
                  {provider.name}
                </p>
                <p className="text-small text-ink-muted flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {provider.location}
                </p>
              </div>
            </div>
            <div className="mt-3">
              <VerificationBadge status={provider.verificationStatus} />
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-body font-medium transition-colors",
                    isActive
                      ? "bg-brand-50 text-brand-700"
                      : "text-ink-muted hover:bg-navy-50 hover:text-ink"
                  )}
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon className="h-5 w-5" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="border-t border-navy-200 p-3">
            <button className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-body font-medium text-ink-muted hover:bg-navy-50 hover:text-ink transition-colors">
              <LogOut className="h-5 w-5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-navy-200 bg-white px-4 lg:px-8">
          <button
            className="lg:hidden p-2 text-ink-muted"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="lg:hidden" />

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-tiny text-white">
                3
              </span>
            </Button>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

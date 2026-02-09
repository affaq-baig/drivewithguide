import { MapPin } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Become a Provider",
  description: "Join DriveWithGuide as a verified driver or guide",
};

export default function BecomeProviderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-navy-50">
      {/* Header */}
      <header className="border-b border-navy-200 bg-white">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-500">
              <MapPin className="h-5 w-5 text-white" />
            </div>
            <span className="text-h4 font-semibold text-navy-900">
              DriveWithGuide
            </span>
          </Link>

          <Link
            href="/login"
            className="text-small font-medium text-ink-muted hover:text-ink"
          >
            Already a provider? Sign in
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-4xl px-4 py-8">{children}</main>
    </div>
  );
}

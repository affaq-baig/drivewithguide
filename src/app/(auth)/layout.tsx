import { MapPin } from "lucide-react";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* Left panel - branding */}
      <div
        className="hidden lg:flex lg:w-1/2 bg-navy-900 p-12 flex-col justify-between"
        style={{ backgroundColor: '#0f172a' }}
      >
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-md" style={{ backgroundColor: '#14b8a6' }}>
            <MapPin className="h-6 w-6 text-white" />
          </div>
          <span className="text-h3 font-semibold text-white">DriveWithGuide</span>
        </Link>

        <div className="space-y-6">
          <blockquote className="text-h2 text-white leading-relaxed">
            &ldquo;The best way to explore Pakistan is with someone who knows
            every mountain pass and hidden valley.&rdquo;
          </blockquote>
          <div>
            <p className="text-body" style={{ color: '#cbd5e1' }}>
              Trusted by 5,000+ travelers
            </p>
          </div>
        </div>

        <div className="text-small" style={{ color: '#94a3b8' }}>
          &copy; {new Date().getFullYear()} DriveWithGuide. All rights reserved.
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          {/* Mobile logo */}
          <div className="lg:hidden mb-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-md" style={{ backgroundColor: '#14b8a6' }}>
                <MapPin className="h-5 w-5 text-white" />
              </div>
              <span className="text-h4 font-semibold" style={{ color: '#0f172a' }}>
                DriveWithGuide
              </span>
            </Link>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}

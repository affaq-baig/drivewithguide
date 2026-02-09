import Link from "next/link";
import Image from "next/image";

const footerLinks = {
  company: [
    { name: "About", href: "/about" },
    { name: "How It Works", href: "/how-it-works" },
    { name: "Safety", href: "/safety" },
    { name: "Contact", href: "/contact" },
  ],
  forTravelers: [
    { name: "Find Drivers", href: "/drivers" },
    { name: "Find Guides", href: "/guides" },
    { name: "Popular Destinations", href: "/destinations" },
    { name: "FAQs", href: "/faqs" },
  ],
  forProviders: [
    { name: "Become a Provider", href: "/become-provider" },
    { name: "Provider Resources", href: "/provider-resources" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/images/logo.jpeg"
                alt="DriveWithGuide"
                width={36}
                height={36}
                className="h-9 w-9 rounded-lg object-cover"
              />
              <span className="text-base font-semibold text-slate-900">
                DriveWithGuide
              </span>
            </Link>
            <p className="mt-4 text-sm text-slate-500 max-w-xs leading-relaxed">
              Connecting travelers with verified local drivers and guides across Pakistan.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Company</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-primary-600 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Travelers */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              For Travelers
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.forTravelers.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-primary-600 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Providers */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              For Providers
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.forProviders.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-primary-600 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 md:flex-row">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} DriveWithGuide. All rights reserved.
          </p>
          <div className="flex gap-6">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm text-slate-500 hover:text-primary-600 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import {
  Search,
  Calendar,
  CreditCard,
  MapPin,
  Shield,
  Star,
  MessageSquare,
  ChevronRight,
  Check,
} from "lucide-react";

const steps = [
  {
    number: 1,
    title: "Search & Compare",
    description:
      "Browse our verified drivers and guides. Filter by location, vehicle type, languages spoken, and ratings to find your perfect match.",
    icon: Search,
    details: [
      "View detailed profiles with photos and reviews",
      "Check vehicle specifications and features",
      "See availability calendars",
      "Compare pricing across providers",
    ],
  },
  {
    number: 2,
    title: "Book & Confirm",
    description:
      "Select your travel dates and pickup location. Review the booking summary and confirm your reservation.",
    icon: Calendar,
    details: [
      "Choose your preferred dates",
      "Specify pickup and drop-off locations",
      "Add special requests or notes",
      "Receive instant confirmation",
    ],
  },
  {
    number: 3,
    title: "Pay Securely",
    description:
      "Complete your payment through our secure platform. Your money is protected until your trip is complete.",
    icon: CreditCard,
    details: [
      "Multiple payment options",
      "Transparent pricing with no hidden fees",
      "Payment held securely until trip completion",
      "Easy refunds for cancellations",
    ],
  },
  {
    number: 4,
    title: "Travel & Track",
    description:
      "Meet your driver at the pickup point. Track your journey in real-time and share your location with loved ones.",
    icon: MapPin,
    details: [
      "Real-time GPS tracking",
      "Share trip status with family",
      "Direct communication with driver",
      "24/7 support available",
    ],
  },
];

const benefits = [
  {
    icon: Shield,
    title: "Verified Providers",
    description:
      "All drivers and guides go through a thorough verification process including background checks and document verification.",
  },
  {
    icon: Star,
    title: "Quality Guaranteed",
    description:
      "Our rating system ensures you're booking with top-rated providers who consistently deliver excellent service.",
  },
  {
    icon: MessageSquare,
    title: "Easy Communication",
    description:
      "Message your driver directly through our platform before and during your trip for seamless coordination.",
  },
];

export default function HowItWorksPage() {
  return (
    <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-b from-brand-50 to-white py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h1 className="text-display text-navy-900">How DriveWithGuide Works</h1>
            <p className="mt-4 text-lg text-ink-muted">
              Booking a trusted driver or guide in Pakistan is simple, secure,
              and straightforward. Here&apos;s how it works.
            </p>
          </div>
        </section>

        {/* Steps */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-16">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className={`flex flex-col gap-8 lg:flex-row lg:items-center ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-500 text-h3 font-semibold text-white">
                        {step.number}
                      </div>
                      <h2 className="text-h2 text-navy-900">{step.title}</h2>
                    </div>
                    <p className="text-body text-ink-muted mb-6">
                      {step.description}
                    </p>
                    <ul className="space-y-3">
                      {step.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-3 text-body text-ink"
                        >
                          <Check className="h-5 w-5 text-brand-500 shrink-0 mt-0.5" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Illustration placeholder */}
                  <div className="flex-1">
                    <div className="aspect-[4/3] rounded-lg bg-navy-100 flex items-center justify-center">
                      <step.icon className="h-24 w-24 text-navy-300" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="bg-navy-50 py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-h2 text-navy-900">Why Choose Us</h2>
              <p className="mt-2 text-body text-ink-muted">
                Travel with confidence knowing you&apos;re in safe hands
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {benefits.map((benefit) => (
                <Card key={benefit.title}>
                  <CardContent className="p-6 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-100">
                      <benefit.icon className="h-7 w-7 text-brand-600" />
                    </div>
                    <h3 className="mt-4 text-h4 text-navy-900">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-body text-ink-muted">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <h2 className="text-h2 text-navy-900">Ready to Start Your Journey?</h2>
            <p className="mt-4 text-body text-ink-muted">
              Find your perfect driver or guide today and experience Pakistan
              like never before.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" asChild>
                <Link href="/drivers">
                  Find Drivers
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/guides">
                  Find Guides
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
    </main>
  );
}

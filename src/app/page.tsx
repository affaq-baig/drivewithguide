import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Search,
  MapPin,
  Calendar,
  Users,
  Shield,
  Star,
  CheckCircle2,
  ArrowRight,
  Car,
  Compass,
  Clock,
  CreditCard,
  Route,
  ChevronRight,
  Mountain,
  Sparkles,
} from "lucide-react";

// Mock featured providers
const featuredProviders = [
  {
    id: "1",
    name: "Hassan Khan",
    type: "driver" as const,
    location: "Gilgit",
    rating: 4.9,
    reviews: 128,
    trips: 450,
    vehicle: "Toyota Land Cruiser",
    pricePerDay: 15000,
  },
  {
    id: "2",
    name: "Ali Raza",
    type: "guide" as const,
    location: "Hunza",
    rating: 4.8,
    reviews: 89,
    trips: 210,
    specialization: "Cultural Tours",
    pricePerDay: 8000,
  },
  {
    id: "3",
    name: "Karim Shah",
    type: "driver" as const,
    location: "Skardu",
    rating: 5.0,
    reviews: 67,
    trips: 180,
    vehicle: "Toyota Hilux",
    pricePerDay: 18000,
  },
  {
    id: "4",
    name: "Imran Ali",
    type: "driver" as const,
    location: "Islamabad",
    rating: 4.7,
    reviews: 156,
    trips: 320,
    vehicle: "Toyota Coaster",
    pricePerDay: 25000,
  },
];

const popularDestinations = [
  { name: "Hunza Valley", region: "Gilgit-Baltistan" },
  { name: "Skardu", region: "Gilgit-Baltistan" },
  { name: "Swat Valley", region: "KPK" },
  { name: "Fairy Meadows", region: "Gilgit-Baltistan" },
  { name: "Naran Kaghan", region: "KPK" },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
          {/* Decorative elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary-600/10 rounded-full blur-3xl" />
          </div>

          {/* Background pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />

          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left content */}
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6">
                  <Sparkles className="h-4 w-4 text-primary-400" />
                  <span className="text-sm font-medium text-primary-300">Trusted by 5,000+ travelers</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
                  Explore Pakistan with{" "}
                  <span className="text-primary-400">
                    verified
                  </span>{" "}
                  local guides
                </h1>
                <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed max-w-xl">
                  Find trusted drivers and knowledgeable guides for unforgettable journeys
                  through the Northern Areas — from Hunza to Skardu and beyond.
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                  <Button size="xl" className="shadow-lg shadow-primary-500/25" asChild>
                    <Link href="/drivers">
                      Find a Driver
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </Button>
                  <Button size="xl" variant="outline" className="bg-white/5 border-white/20 text-white hover:bg-white/10 backdrop-blur-sm" asChild>
                    <Link href="/guides">Find a Guide</Link>
                  </Button>
                </div>

                {/* Trust badges */}
                <div className="mt-12 pt-8 border-t border-white/10">
                  <div className="flex flex-wrap gap-8">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-500/20">
                        <CheckCircle2 className="h-5 w-5 text-primary-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">Background Verified</p>
                        <p className="text-xs text-slate-400">All providers checked</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/20">
                        <Star className="h-5 w-5 text-amber-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">4.8 Average Rating</p>
                        <p className="text-xs text-slate-400">From 2,000+ reviews</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right - Search card */}
              <div className="hidden lg:block">
                <Card className="p-8 shadow-2xl border-0 bg-white">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 shadow-lg shadow-primary-500/30">
                      <Mountain className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900">
                        Plan Your Journey
                      </h2>
                      <p className="text-sm text-slate-500">Find the perfect guide</p>
                    </div>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-2 block">
                        Where do you want to go?
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                        <select className="w-full h-12 pl-12 pr-4 rounded-xl border-2 border-slate-200 bg-white text-sm font-medium focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/10 appearance-none transition-all">
                          <option value="">Select destination</option>
                          {popularDestinations.map((dest) => (
                            <option key={dest.name} value={dest.name}>
                              {dest.name}, {dest.region}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-slate-700 mb-2 block">
                          Start Date
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                          <input
                            type="date"
                            className="w-full h-12 pl-12 pr-4 rounded-xl border-2 border-slate-200 bg-white text-sm font-medium focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/10 transition-all"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-700 mb-2 block">
                          End Date
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                          <input
                            type="date"
                            className="w-full h-12 pl-12 pr-4 rounded-xl border-2 border-slate-200 bg-white text-sm font-medium focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/10 transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-2 block">
                        Number of Travelers
                      </label>
                      <div className="relative">
                        <Users className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                        <select className="w-full h-12 pl-12 pr-4 rounded-xl border-2 border-slate-200 bg-white text-sm font-medium focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/10 appearance-none transition-all">
                          <option value="1">1 traveler</option>
                          <option value="2">2 travelers</option>
                          <option value="3">3 travelers</option>
                          <option value="4">4 travelers</option>
                          <option value="5">5+ travelers</option>
                        </select>
                      </div>
                    </div>

                    <Button size="xl" className="w-full shadow-lg shadow-primary-500/25">
                      <Search className="h-5 w-5" />
                      Search Providers
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Verified Professionals Section */}
        <section className="py-20 sm:py-28 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
              <div>
                <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-2">Our Network</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
                  Verified Professionals
                </h2>
                <p className="mt-3 text-lg text-slate-500 max-w-2xl">
                  Our network of trusted drivers and guides serving Northern Pakistan
                </p>
              </div>
              <Button variant="outline" size="lg" asChild>
                <Link href="/drivers">
                  View all
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProviders.map((provider) => (
                <Link
                  key={provider.id}
                  href={`/providers/${provider.id}`}
                  className="group"
                >
                  <Card className="overflow-hidden border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    {/* Image */}
                    <div className="aspect-[4/3] bg-gradient-to-br from-slate-100 to-slate-200 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent z-10" />
                      <div className="absolute bottom-3 left-3 z-20">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-sm text-xs font-semibold text-slate-700 shadow-sm">
                          {provider.type === "driver" ? (
                            <>
                              <Car className="h-3.5 w-3.5 text-primary-600" />
                              Driver
                            </>
                          ) : (
                            <>
                              <Compass className="h-3.5 w-3.5 text-primary-600" />
                              Guide
                            </>
                          )}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3 z-20">
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/95 backdrop-blur-sm text-xs font-semibold text-slate-900 shadow-sm">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          {provider.rating}
                        </span>
                      </div>
                      {/* Placeholder for actual image */}
                      <div className="w-full h-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                        <Car className="h-14 w-14 text-slate-400" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-slate-900 group-hover:text-primary-600 transition-colors">
                            {provider.name}
                          </h3>
                          <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {provider.location}
                          </p>
                        </div>
                      </div>

                      {provider.vehicle && (
                        <p className="text-sm text-slate-600 mt-3 font-medium">{provider.vehicle}</p>
                      )}

                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                        <div>
                          <span className="text-xl font-bold text-slate-900">
                            PKR {provider.pricePerDay.toLocaleString()}
                          </span>
                          <span className="text-sm text-slate-500">/day</span>
                        </div>
                        <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-50 text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all">
                          <ChevronRight className="h-5 w-5" />
                        </span>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us / Features */}
        <section className="py-20 sm:py-28 bg-slate-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-2">Why Choose Us</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
                A Complete Travel Ecosystem
              </h2>
              <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
                Everything you need for safe, reliable travel across Pakistan
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {/* Verified Profiles */}
              <Card className="p-6 border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white">
                <div className="w-14 h-14 rounded-2xl bg-primary-600 flex items-center justify-center mb-5 shadow-lg shadow-primary-500/20">
                  <Shield className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Verified Profiles</h3>
                <p className="text-slate-500 leading-relaxed">Every driver and guide undergoes thorough background verification</p>
              </Card>

              {/* Secure Payments */}
              <Card className="p-6 border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white">
                <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center mb-5 shadow-lg shadow-blue-500/20">
                  <CreditCard className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Secure Payments</h3>
                <p className="text-slate-500 leading-relaxed">Pay securely through our platform with full transaction protection</p>
              </Card>

              {/* Live Tracking */}
              <Card className="p-6 border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white">
                <div className="w-14 h-14 rounded-2xl bg-amber-500 flex items-center justify-center mb-5 shadow-lg shadow-amber-500/20">
                  <Route className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Live Tracking</h3>
                <p className="text-slate-500 leading-relaxed">Track your journey in real-time and share location with family</p>
              </Card>

              {/* 24/7 Support */}
              <Card className="p-6 border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white">
                <div className="w-14 h-14 rounded-2xl bg-violet-600 flex items-center justify-center mb-5 shadow-lg shadow-violet-500/20">
                  <Clock className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">24/7 Support</h3>
                <p className="text-slate-500 leading-relaxed">Round-the-clock customer support for any assistance you need</p>
              </Card>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 sm:py-28 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-2">Simple Process</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
                How It Works
              </h2>
              <p className="mt-4 text-lg text-slate-500">
                Book your trusted driver or guide in three simple steps
              </p>
            </div>

            <div className="grid gap-8 lg:gap-12 sm:grid-cols-3 max-w-5xl mx-auto">
              {/* Step 1 */}
              <div className="relative">
                <div className="hidden sm:block absolute top-10 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-primary-200 to-transparent" />
                <Card className="p-8 text-center border border-slate-200 shadow-sm bg-white relative z-10">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary-600 text-white text-2xl font-bold mb-6 shadow-lg shadow-primary-500/30">
                    01
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">Search & Compare</h3>
                  <p className="text-slate-500 leading-relaxed">Browse verified drivers and guides. Filter by destination, vehicle type, and ratings.</p>
                </Card>
              </div>

              {/* Step 2 */}
              <div className="relative">
                <div className="hidden sm:block absolute top-10 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-primary-200 to-transparent" />
                <Card className="p-8 text-center border border-slate-200 shadow-sm bg-white relative z-10">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary-600 text-white text-2xl font-bold mb-6 shadow-lg shadow-primary-500/30">
                    02
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">Book & Pay</h3>
                  <p className="text-slate-500 leading-relaxed">Select your dates, confirm details, and pay securely through our platform.</p>
                </Card>
              </div>

              {/* Step 3 */}
              <div className="relative">
                <Card className="p-8 text-center border border-slate-200 shadow-sm bg-white relative z-10">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary-600 text-white text-2xl font-bold mb-6 shadow-lg shadow-primary-500/30">
                    03
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">Travel & Track</h3>
                  <p className="text-slate-500 leading-relaxed">Meet your driver, track your journey in real-time, and enjoy your trip.</p>
                </Card>
              </div>
            </div>

            <div className="mt-16 text-center">
              <Button size="xl" className="shadow-lg shadow-primary-500/25" asChild>
                <Link href="/drivers">
                  Start Exploring
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* CTA for Providers */}
        <section className="py-20 sm:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-primary-400 uppercase tracking-wide mb-4">Join Our Network</p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                  Become a Driver or Guide
                </h2>
                <p className="mt-6 text-xl text-slate-300 leading-relaxed">
                  Join our platform and connect with travelers from around the world.
                  Drivers earn <span className="text-white font-semibold">PKR 15,000+</span> per day on average.
                </p>
                <div className="mt-8 flex flex-wrap gap-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-500/20">
                      <CheckCircle2 className="h-5 w-5 text-primary-400" />
                    </div>
                    <span className="text-slate-300">Free to join</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-500/20">
                      <CheckCircle2 className="h-5 w-5 text-primary-400" />
                    </div>
                    <span className="text-slate-300">Flexible schedule</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-500/20">
                      <CheckCircle2 className="h-5 w-5 text-primary-400" />
                    </div>
                    <span className="text-slate-300">Weekly payouts</span>
                  </div>
                </div>
              </div>
              <div className="shrink-0">
                <Button size="xl" className="bg-white text-slate-900 hover:bg-slate-100 shadow-xl" asChild>
                  <Link href="/become-provider">
                    Start Earning Today
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

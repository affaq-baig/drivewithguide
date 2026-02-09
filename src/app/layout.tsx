import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    default: "DriveWithGuide - Find Verified Drivers & Guides in Pakistan",
    template: "%s | DriveWithGuide",
  },
  description:
    "Connect with verified local drivers and guides for safe, authentic travel experiences across Pakistan. Book trusted transportation and guided tours.",
  keywords: [
    "Pakistan travel",
    "local drivers",
    "tour guides",
    "Hunza",
    "Gilgit",
    "Skardu",
    "Northern Pakistan",
    "travel booking",
    "Pakistan tourism",
    "adventure travel",
    "mountain trips",
  ],
  authors: [{ name: "DriveWithGuide" }],
  creator: "DriveWithGuide",
  publisher: "DriveWithGuide",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "DriveWithGuide",
    title: "DriveWithGuide - Find Verified Drivers & Guides in Pakistan",
    description:
      "Connect with verified local drivers and guides for safe, authentic travel experiences across Pakistan.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "DriveWithGuide - Travel Pakistan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DriveWithGuide - Find Verified Drivers & Guides in Pakistan",
    description:
      "Connect with verified local drivers and guides for safe, authentic travel experiences across Pakistan.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        {/* Skip link for keyboard navigation */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div id="main-content">
          {children}
        </div>
      </body>
    </html>
  );
}

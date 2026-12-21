import type React from "react";
import type { Metadata } from "next";
import { Newsreader, Archivo } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Providers from "./provider";
import { AppProvider } from "@/context/AppContext";
import { OfferBanner } from "@/components/offer-banner";
import { FloatingActions } from "@/components/layout/floating-actions";

// Display: an editorial serif with optical sizing. Body/UI: a sturdy grotesque.
const headingFont = Newsreader({
  subsets: ["latin"],
  variable: "--font-heading",
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

const bodyFont = Archivo({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Himalayan Ama | Luxury Apartment Rentals in Pokhara",
    template: "%s | Himalayan Ama"
  },
  description: "Experience premium living at Himalayan Ama. We offer luxury apartment rentals in the heart of Pokhara Waterfall, providing comfort, style, and authentic Nepalese hospitality.",
  keywords: [
    "luxury apartments Pokhara",
    "vacation rentals Nepal",
    "Himalayan Ama rentals",
    "short stay Pokhara",
    "long term rental Pokhara",
    "premium accommodation Nepal",
    "Pokhara Waterfall stay",
    "luxury residences Pokhara",
    "serviced apartments Nepal"
  ],
  category: "Accommodation",
  authors: [{ name: "Himalayan Ama", url: "https://himalayanaama.com" }],
  creator: "Himalayan Ama",
  publisher: "Himalayan Ama",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://himalayanaama.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Himalayan Ama | Luxury Apartment Rentals in Pokhara",
    description: "Experience premium living at Himalayan Ama. We offer luxury apartment rentals in the heart of Pokhara Waterfall.",
    url: "https://himalayanaama.com",
    siteName: "Himalayan Ama",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Himalayan Ama Luxury Apartments Pokhara",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Himalayan Ama | Luxury Apartment Rentals in Pokhara",
    description: "Experience premium living at Himalayan Ama. Luxury apartment rentals in the heart of Pokhara Waterfall.",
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
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen) inject attributes on <body>
          before React hydrates. This only ignores attribute diffs on <body> itself, not its children. */}
      <body
        className={`${bodyFont.variable} ${headingFont.variable} antialiased`}
        suppressHydrationWarning
      >
        <Providers>
          <AppProvider>
            <OfferBanner />
            <FloatingActions />
            <main
              style={{
                paddingTop: "var(--banner-height, 0px)",
                transition: "padding-top 0.5s ease"
              }}
            >
              {children}
            </main>
          </AppProvider>
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}

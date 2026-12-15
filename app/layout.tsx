import "./globals.css";
import { GeistSans } from "geist/font/sans";
import PerformanceMonitor from "@/components/PerformanceMonitor";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import DeferredAnalytics from "@/components/DeferredAnalytics";
import { defaultShareDescription, defaultShareImage, defaultShareTitle } from "@/lib/defaultShare";
import { siteJsonLd } from "@/lib/siteSchema";
import AosInit from "@/components/AosInit";
import SiteChrome from "@/components/SiteChrome";
import StaleCacheCleanup from "@/components/StaleCacheCleanup";

export const metadata = {
  title: "West Rose Media | Brand Photography + Event Coverage | Calgary, Vancouver, Toronto",
  description: "West Rose Media produces brand photography and video for established founders across Canada. Based in Calgary, serving Vancouver, Toronto, and beyond.",
  keywords: "Stephanie Rose, brand photographer Calgary, event photographer Vancouver, Toronto brand photography, personal branding photographer, mastermind content coverage, West Rose Media, ICON Brand Partnership, Canadian founders",
  authors: [{ name: "Stephanie Rose", url: "https://westrosemedia.com" }],
  creator: "Stephanie Rose",
  publisher: "West Rose Media",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://westrosemedia.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: defaultShareTitle,
    description: defaultShareDescription,
    url: 'https://westrosemedia.com',
    siteName: 'West Rose Media',
    images: [defaultShareImage],
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultShareTitle,
    description: defaultShareDescription,
    images: [defaultShareImage.url],
    creator: '@westrosemedia',
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: "/brand/favicon-maroon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/favicon-maroon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/brand/apple-touch-maroon.png", sizes: "180x180" }],
  },
};
// Force deployment update - latest changes

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`h-full w-full ${GeistSans.variable}`}>
      <head>
        <meta name="p:domain_verify" content="12b6f42affb7537b4f78a6f420394653" />
        <meta name="business-profile-verification" content="83BUQnS2ChDSEfe-1QTz_bMbtJwiDN5L2cURk4i4Vlo" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: siteJsonLd }} />
      </head>
      <body 
        className="min-h-screen w-full bg-[#020405] text-[#CCCCCE] font-sans antialiased"
        suppressHydrationWarning={true}
      >
        <AosInit />
        <StaleCacheCleanup />
        <SiteChrome>{children}</SiteChrome>

        <PerformanceMonitor />
        <Analytics />
        <SpeedInsights />
        {/* Defer non-critical analytics to load after user interaction */}
        <DeferredAnalytics />
      </body>
    </html>
  );
}
// Force deployment update - Mon Sep 29 15:18:35 MDT 2025

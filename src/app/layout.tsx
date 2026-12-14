import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Be_Vietnam_Pro } from "next/font/google";
import Script from "next/script";
import { GoogleTagManager } from "@/components/analytics/google-tag-manager";
import { GtmRouteListener } from "@/components/analytics/gtm-route-listener";
import { Providers } from "@/components/providers";
import { getSiteUrl, siteConfig } from "@/lib/seo";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-sans",
  subsets: ["latin", "vietnamese"],
  // 400 + 700 only: cuts one critical font file; semibold maps near 700.
  weight: ["400", "700"],
  display: "swap",
  preload: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: siteConfig.titleDefault,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  icons: {
    icon: [
      {
        url: "/brand/viettel-icon.png",
        type: "image/png",
        sizes: "192x192",
      },
    ],
    apple: [
      {
        url: "/apple-icon.png",
        type: "image/png",
        sizes: "180x180",
      },
    ],
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: siteConfig.titleDefault,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImagePath,
        width: 1200,
        height: 630,
        alt: siteConfig.titleDefault,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.titleDefault,
    description: siteConfig.description,
    images: [siteConfig.ogImagePath],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "UjDh2kE0xDcwc8w3vjO4y5Z2Z0-2-J9Yqc67IR6IZpw",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${beVietnam.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans">
        <GoogleTagManager />
        <Suspense fallback={null}>
          <GtmRouteListener />
        </Suspense>
        <Script id="taste-enter" strategy="lazyOnload">
          {`document.documentElement.classList.add('m-enter');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);document.documentElement.classList.add('mo-js');setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500);if(location.pathname==='/'){var h=document.documentElement;h.setAttribute('data-type','service');h.setAttribute('data-radius','soft');h.setAttribute('data-buttons','tonal');h.setAttribute('data-motion','');}`}
        </Script>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

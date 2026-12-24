import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CookieConsent } from "@/components/CookieConsent";
import { siteConfig } from "@/lib/site-config";
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from "@/lib/seo";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  applicationName: "Magni Digitech UK",
  title: {
    default: "Magni Digitech UK — Digital Marketing & Web Design Agency Edinburgh",
    template: "%s | Magni Digitech UK",
  },
  description:
    "Independent creative, digital marketing and technology agency serving Edinburgh, West Lothian, Scotland and the UK. Branding, websites, SEO, paid ads and automation.",
  authors: [{ name: "Magni Digitech UK", url: siteConfig.siteUrl }],
  creator: "Magni Digitech",
  publisher: "Magni Digitech",
  category: "Digital Marketing & Web Design",
  alternates: {
    canonical: siteConfig.siteUrl,
    languages: {
      "en-GB": siteConfig.siteUrl,
    },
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
      { url: "/favicon.ico", sizes: "any" },
      { url: "/brand/logo.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteConfig.siteUrl,
    siteName: "Magni Digitech UK",
    title: "Magni Digitech UK — Digital Marketing & Web Design Agency Edinburgh",
    description:
      "We build brands, digital experiences and better businesses across Edinburgh, Scotland and the UK.",
    images: [
      {
        url: `${siteConfig.siteUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Magni Digitech UK — Creative, Digital Marketing & Technology Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Magni Digitech UK — Digital Marketing & Web Design Agency Edinburgh",
    description:
      "We build brands, digital experiences and better businesses across Edinburgh, Scotland and the UK.",
    images: [`${siteConfig.siteUrl}/opengraph-image`],
  },
  verification: siteConfig.analytics.searchConsoleVerification
    ? { google: siteConfig.analytics.searchConsoleVerification }
    : undefined,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgJsonLd = buildOrganizationJsonLd();
  const webSiteJsonLd = buildWebSiteJsonLd();

  return (
    <html
      lang="en-GB"
      className={`${plusJakarta.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#111110]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#111110] focus:text-white focus:px-4 focus:py-2 focus:rounded-[4px]"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
        />
        <Providers>
          <SiteHeader />
          <main id="main-content" className="flex-1 pt-[72px]">
            {children}
          </main>
          <SiteFooter />
          <CookieConsent />
        </Providers>
      </body>
    </html>
  );
}

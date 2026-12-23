import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CookieConsent } from "@/components/CookieConsent";
import { siteConfig } from "@/lib/site-config";
import { buildOrganizationJsonLd } from "@/lib/seo";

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
  title: {
    default: "Magni Digitech UK — Creative, Digital Marketing & Technology Agency",
    template: "%s | Magni Digitech UK",
  },
  description:
    "Independent digital agency in Edinburgh, Scotland. We bring branding, websites, paid advertising, SEO, and technology together to help UK businesses grow.",
  alternates: {
    canonical: siteConfig.siteUrl,
    languages: {
      "en-GB": siteConfig.siteUrl,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteConfig.siteUrl,
    siteName: "Magni Digitech UK",
    title: "Magni Digitech UK — Creative, Digital Marketing & Technology Agency",
    description:
      "We build brands, digital experiences and better businesses across Edinburgh, Scotland and the UK.",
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

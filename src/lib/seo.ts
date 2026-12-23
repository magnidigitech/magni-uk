import type { Metadata } from "next";
import { siteConfig } from "./site-config";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path?: string;
  type?: "website" | "article";
  publishedTime?: string;
}

export function buildMetadata({
  title,
  description,
  path = "",
  type = "website",
  publishedTime,
}: BuildMetadataOptions): Metadata {
  const canonicalUrl = `${siteConfig.siteUrl}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en-GB": canonicalUrl,
      },
    },
    openGraph: {
      type,
      locale: "en_GB",
      url: canonicalUrl,
      siteName: `${siteConfig.brandName} UK`,
      title,
      description,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brandName,
    url: siteConfig.siteUrl,
    email: siteConfig.email,
    logo: `${siteConfig.siteUrl}/brand/logo.svg`,
    areaServed: {
      "@type": "Country",
      name: "United Kingdom",
    },
    sameAs: siteConfig.socials.map((s) => s.href),
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.siteUrl}${item.path}`,
    })),
  };
}

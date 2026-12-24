import type { Metadata } from "next";
import { siteConfig } from "./site-config";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path?: string;
  type?: "website" | "article";
  publishedTime?: string;
  keywords?: string[];
  image?: string;
}

export function buildMetadata({
  title,
  description,
  path = "",
  type = "website",
  publishedTime,
  keywords,
  image,
}: BuildMetadataOptions): Metadata {
  const canonicalUrl = `${siteConfig.siteUrl}${path}`;
  const ogImageUrl = image
    ? image.startsWith("http")
      ? image
      : `${siteConfig.siteUrl}${image}`
    : `${siteConfig.siteUrl}/opengraph-image`;

  return {
    title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en-GB": canonicalUrl,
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
    openGraph: {
      type,
      locale: "en_GB",
      url: canonicalUrl,
      siteName: `${siteConfig.brandName} UK`,
      title,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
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
    logo: `${siteConfig.siteUrl}/icons/icon-512.png`,
    foundingDate: "2024-10",
    areaServed: [
      { "@type": "City", name: "Edinburgh" },
      { "@type": "AdministrativeArea", name: "West Lothian" },
      { "@type": "Country", name: "Scotland" },
      { "@type": "Country", name: "United Kingdom" },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer enquiries",
      email: siteConfig.email,
      ...(siteConfig.phone ? { telephone: siteConfig.phone } : {}),
      areaServed: "GB",
      availableLanguage: ["en-GB"],
    },
    sameAs: siteConfig.socials.map((s) => s.href),
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${siteConfig.brandName} UK`,
    url: siteConfig.siteUrl,
    inLanguage: "en-GB",
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
    },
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

export function buildServiceJsonLd(options: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: options.name,
    serviceType: options.serviceType,
    description: options.description,
    url: `${siteConfig.siteUrl}${options.path}`,
    provider: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
    },
    areaServed: [
      { "@type": "City", name: "Edinburgh" },
      { "@type": "AdministrativeArea", name: "West Lothian" },
      { "@type": "Country", name: "Scotland" },
      { "@type": "Country", name: "United Kingdom" },
    ],
  };
}

export function buildFaqJsonLd(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildCaseStudyJsonLd(options: {
  title: string;
  description: string;
  path: string;
  image: string;
  client: string;
  industry: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: options.title,
    description: options.description,
    url: `${siteConfig.siteUrl}${options.path}`,
    image: `${siteConfig.siteUrl}${options.image}`,
    about: options.industry,
    creator: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
    },
    mentions: {
      "@type": "Organization",
      name: options.client,
    },
    inLanguage: "en-GB",
  };
}

export function buildArticleJsonLd(options: {
  title: string;
  description: string;
  path: string;
  image: string;
  publishedAt: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: options.title,
    description: options.description,
    url: `${siteConfig.siteUrl}${options.path}`,
    mainEntityOfPage: `${siteConfig.siteUrl}${options.path}`,
    image: `${siteConfig.siteUrl}${options.image}`,
    datePublished: options.publishedAt,
    dateModified: options.publishedAt,
    articleSection: options.category,
    inLanguage: "en-GB",
    author: {
      "@type": "Organization",
      name: `${siteConfig.brandName} UK`,
      url: siteConfig.siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.siteUrl}/icons/icon-512.png`,
      },
    },
  };
}

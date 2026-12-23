export const siteConfig = {
  brandName: "Magni Digitech",
  regionLabel: "United Kingdom",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://uk.magnidigitech.com",
  globalUrl: process.env.NEXT_PUBLIC_GLOBAL_SITE_URL || "https://magnidigitech.com",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "uk@magnidigitech.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
  locationShort: "Edinburgh, Scotland",
  locationFull:
    process.env.NEXT_PUBLIC_LEGAL_ADDRESS || "Edinburgh, Scotland, United Kingdom",
  legalEntityName:
    process.env.NEXT_PUBLIC_LEGAL_ENTITY_NAME || "Magni Digitech",
  companyNumber: process.env.NEXT_PUBLIC_LEGAL_COMPANY_NUMBER || "",
  vatNumber: process.env.NEXT_PUBLIC_LEGAL_VAT_NUMBER || "",
  socials: [
    { label: "Instagram", href: "https://instagram.com/magnidigitech" },
    { label: "LinkedIn", href: "https://linkedin.com/company/magnidigitech" },
    { label: "Facebook", href: "https://facebook.com/magnidigitech" },
    { label: "YouTube", href: "https://www.youtube.com/@MagniDigitech" },
  ],
  analytics: {
    ga4Id: process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || "",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
    clarityId: process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || "",
    searchConsoleVerification:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  },
} as const;

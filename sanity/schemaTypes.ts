/**
 * Sanity CMS Schema Definitions for Magni Digitech UK.
 * Import these types inside your Sanity Studio `sanity.config.ts`.
 * When Sanity credentials are unset in `.env.local`, the Next.js site
 * automatically falls back to the structured data in `src/data/*`.
 */

export const sanitySchemaTypes = [
  {
    name: "siteSettings",
    title: "Site Settings",
    type: "document",
    fields: [
      { name: "brandName", title: "Brand Name", type: "string" },
      { name: "email", title: "Contact Email", type: "string" },
      { name: "phone", title: "UK Telephone", type: "string" },
      { name: "location", title: "Location Label", type: "string" },
      { name: "legalEntityName", title: "Legal Entity Name", type: "string" },
      { name: "companyNumber", title: "Company Registration Number", type: "string" },
      { name: "vatNumber", title: "VAT Number", type: "string" },
      {
        name: "socialLinks",
        title: "Social Links",
        type: "array",
        of: [
          {
            type: "object",
            fields: [
              { name: "label", title: "Platform", type: "string" },
              { name: "href", title: "URL", type: "url" },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "navigationItem",
    title: "Navigation Item",
    type: "document",
    fields: [
      { name: "label", title: "Label", type: "string" },
      { name: "href", title: "Path or URL", type: "string" },
      { name: "order", title: "Order", type: "number" },
    ],
  },
  {
    name: "homepage",
    title: "Homepage Content",
    type: "document",
    fields: [
      { name: "eyebrow", title: "Hero Eyebrow", type: "string" },
      { name: "headline", title: "Hero Headline", type: "text" },
      { name: "subheadline", title: "Hero Description", type: "text" },
      { name: "introHeadline", title: "Intro Headline", type: "string" },
      { name: "introBody", title: "Intro Body", type: "text" },
    ],
  },
  {
    name: "service",
    title: "Service",
    type: "document",
    fields: [
      { name: "title", title: "Title", type: "string" },
      { name: "slug", title: "Slug", type: "slug", options: { source: "title" } },
      {
        name: "division",
        title: "Division",
        type: "string",
        options: { list: ["Creative", "Marketing", "Technology"] },
      },
      { name: "shortDescription", title: "Short Description", type: "text" },
      { name: "heroHeadline", title: "Hero Headline", type: "string" },
      { name: "heroDescription", title: "Hero Description", type: "text" },
      { name: "startingPriceNote", title: "Optional Price Note (GBP)", type: "string" },
      {
        name: "deliverables",
        title: "Deliverables",
        type: "array",
        of: [{ type: "string" }],
      },
      {
        name: "faqs",
        title: "FAQs",
        type: "array",
        of: [
          {
            type: "object",
            fields: [
              { name: "question", title: "Question", type: "string" },
              { name: "answer", title: "Answer", type: "text" },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "project",
    title: "Portfolio Project / Case Study",
    type: "document",
    fields: [
      { name: "title", title: "Project Title", type: "string" },
      { name: "slug", title: "Slug", type: "slug", options: { source: "title" } },
      { name: "client", title: "Client Name", type: "string" },
      { name: "industry", title: "Industry", type: "string" },
      { name: "country", title: "Country", type: "string" },
      { name: "year", title: "Year", type: "string" },
      { name: "liveUrl", title: "Live Website URL", type: "url" },
      { name: "coverImage", title: "Cover Image", type: "image", options: { hotspot: true } },
      { name: "summary", title: "Summary", type: "text" },
      { name: "overview", title: "Overview", type: "text" },
      { name: "challenge", title: "The Challenge", type: "text" },
      { name: "approach", title: "Our Approach", type: "text" },
      { name: "implementation", title: "Implementation", type: "text" },
      { name: "featured", title: "Featured on Homepage", type: "boolean" },
    ],
  },
  {
    name: "clientLogo",
    title: "Client Logo",
    type: "document",
    fields: [
      { name: "name", title: "Client Name", type: "string" },
      { name: "sector", title: "Sector", type: "string" },
      { name: "logo", title: "Approved Logo", type: "image" },
      { name: "authorised", title: "Authorised for Display", type: "boolean" },
    ],
  },
  {
    name: "testimonial",
    title: "Client Testimonial",
    type: "document",
    fields: [
      { name: "quote", title: "Approved Quote", type: "text" },
      { name: "author", title: "Client Name", type: "string" },
      { name: "role", title: "Position", type: "string" },
      { name: "organisation", title: "Organisation", type: "string" },
      { name: "approved", title: "Approved for Publication", type: "boolean" },
    ],
  },
  {
    name: "industry",
    title: "Industry",
    type: "document",
    fields: [
      { name: "name", title: "Industry Name", type: "string" },
      { name: "description", title: "Description", type: "text" },
      { name: "image", title: "Preview Image", type: "image" },
    ],
  },
  {
    name: "article",
    title: "Insight Article",
    type: "document",
    fields: [
      { name: "title", title: "Title", type: "string" },
      { name: "slug", title: "Slug", type: "slug", options: { source: "title" } },
      { name: "category", title: "Category", type: "string" },
      { name: "publishedAt", title: "Published Date", type: "date" },
      { name: "readTime", title: "Read Time", type: "string" },
      { name: "excerpt", title: "Excerpt", type: "text" },
      { name: "coverImage", title: "Cover Image", type: "image" },
      { name: "body", title: "Body Content", type: "array", of: [{ type: "block" }] },
    ],
  },
];

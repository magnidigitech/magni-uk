export interface InsightArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
}

export const insights: InsightArticle[] = [
  {
    slug: "how-much-does-a-business-website-cost-uk",
    title: "How much does a business website cost in the UK?",
    category: "Web Design",
    readTime: "6 min read",
    publishedAt: "2026-11-18",
    excerpt:
      "A transparent breakdown of what actually drives website investment in the UK—from scope and design craft to CMS editing, SEO foundations, and ongoing maintenance.",
    image: "/projects/easeland.jpg",
    imageAlt: "Modern desktop website layout displayed in a studio setting",
    sections: [
      {
        heading: "Why website quotes vary so widely",
        paragraphs: [
          "Ask three agencies in the UK for a website quote and you may receive three dramatically different figures. That gap rarely comes down to a single line item—it reflects differences in strategy, design originality, technical architecture, and what happens after launch.",
          "A template-based brochure site configured in a few days carries very different commercial goals and longevity than a bespoke, accessible, CMS-backed platform built to rank in search and convert enquiries over several years.",
        ],
      },
      {
        heading: "The main factors that shape your budget",
        paragraphs: [
          "Rather than fixating on arbitrary page counts, evaluate website scope around the decisions that genuinely affect quality and effort:",
        ],
        bullets: [
          "Information architecture and copywriting — whether messaging is ready or needs strategic shaping.",
          "Visual design depth — tailored art direction and responsive layouts versus adapting a pre-built theme.",
          "Technical complexity — simple enquiry forms versus e-commerce catalogues, bookings, CRM integrations, or custom portals.",
          "Content management — empowering your team to update pages, case studies, and articles safely.",
          "Search, speed, and accessibility — clean semantic code, Core Web Vitals tuning, and WCAG 2.2 AA readiness.",
        ],
      },
      {
        heading: "Planning sensibly before you request a quote",
        paragraphs: [
          "Before approaching a studio or agency, write down three things: what your website must achieve commercially, who needs to use it on mobile, and what your team will want to update regularly without calling a developer.",
          "Clarity upfront prevents scope creep, keeps proposals genuinely comparable, and ensures every pound invested goes towards outcomes that support your business.",
        ],
      },
    ],
  },
  {
    slug: "google-ads-or-meta-ads-for-local-businesses",
    title: "Google Ads or Meta Ads for local businesses?",
    category: "Paid Advertising",
    readTime: "5 min read",
    publishedAt: "2026-11-29",
    excerpt:
      "Both platforms can generate strong local enquiries—provided you match the channel to how your customers actually discover and choose a business.",
    image: "/projects/bahubali-cuisine.svg",
    imageAlt: "Hospitality brand creative displayed on laptop and tablet",
    sections: [
      {
        heading: "Intent versus discovery",
        paragraphs: [
          "The clearest way to decide between Google Ads and Meta Ads is to ask whether people are already searching for what you offer.",
          "Google Search captures existing demand. When someone in Edinburgh types a service need into Google, they already have a problem in mind and are actively comparing providers. Meta Ads (Facebook and Instagram) excel at creating demand—introducing your brand visually to local audiences before they actively search.",
        ],
      },
      {
        heading: "When each platform makes the most sense",
        paragraphs: [
          "Many local businesses waste early budget by trying to run every channel at once. Starting with the platform that matches your buying cycle is far more disciplined:",
        ],
        bullets: [
          "Google Search suits urgent, service-led queries such as healthcare clinics, trades, professional services, and B2B specialists.",
          "Meta Ads suit visual hospitality, retail, lifestyle, events, and local offers where photography or short-form video tells the story quickly.",
          "Combining both works best once conversion tracking is verified—using Google for high-intent capture and Meta for local familiarity and retargeting.",
        ],
      },
      {
        heading: "Focus on tracking before increasing spend",
        paragraphs: [
          "Clicks and impressions are easy to report, yet they rarely pay the bills. Before scaling either channel, confirm that enquiry forms, key clicks, and landing pages work smoothly on mobile and respect visitor cookie preferences.",
        ],
      },
    ],
  },
  {
    slug: "how-edinburgh-businesses-generate-more-enquiries-online",
    title: "How Edinburgh businesses can generate more enquiries online",
    category: "Local SEO & Growth",
    readTime: "6 min read",
    publishedAt: "2026-12-10",
    excerpt:
      "Practical improvements across local search, website clarity, and enquiry friction that help Scottish businesses turn existing website visitors into real conversations.",
    image: "/projects/st-anns-college.jpg",
    imageAlt: "Editorial web design preview resting on a warm limestone desk",
    sections: [
      {
        heading: "Start with clarity before chasing more traffic",
        paragraphs: [
          "Increasing visitor numbers rarely fixes a website that fails to answer basic buyer questions. Within the first few seconds on mobile, a prospective customer in Edinburgh or West Lothian should immediately understand what you offer, who you help, and how to get in touch.",
          "Clear headlines, natural British English copy, and real examples of your work almost always outperform aggressive pop-ups or vague marketing slogans.",
        ],
      },
      {
        heading: "Build genuine local search foundations",
        paragraphs: [
          "Strong local visibility comes from consistency and usefulness rather than repeating city names awkwardly across every paragraph:",
        ],
        bullets: [
          "Keep your core service pages focused, accurate, and genuinely helpful to UK buyers.",
          "Maintain consistent contact details and an up-to-date Google Business Profile where applicable.",
          "Ensure fast mobile loading, logical headings, and descriptive page titles.",
          "Earn trust through transparent background information and verified, approved portfolio examples.",
        ],
      },
      {
        heading: "Make starting a conversation effortless",
        paragraphs: [
          "Long, intimidating contact forms deter busy decision-makers, while a single vague text box leaves your team chasing missing details. A concise, well-structured enquiry flow—paired with a direct email option—respects the visitor's time and sets up a much better first conversation.",
        ],
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return insights.find((a) => a.slug === slug);
}

export type ServiceDivision = "Creative" | "Marketing" | "Technology";

export interface ServiceItem {
  slug: string;
  title: string;
  division: ServiceDivision;
  shortDescription: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroDescription: string;
  problems: string[];
  offerings: Array<{ title: string; description: string }>;
  deliverables: string[];
  process: Array<{ step: string; title: string; description: string }>;
  faqs: Array<{ question: string; answer: string }>;
  relatedProjectSlugs: string[];
  relatedServiceSlugs: string[];
}

export const serviceDivisions: Array<{
  number: string;
  name: ServiceDivision;
  summary: string;
  items: string[];
  previewProjectSlug: string;
  primaryHref: string;
}> = [
  {
    number: "01",
    name: "Creative",
    summary:
      "Distinctive visual identities, art direction, and content crafted to earn attention and build lasting commercial trust.",
    items: [
      "Brand strategy",
      "Visual identity",
      "Graphic design",
      "Photography",
      "Video production",
      "Content creation",
      "Motion graphics",
    ],
    previewProjectSlug: "bahubali-indian-cuisine",
    primaryHref: "/services/branding",
  },
  {
    number: "02",
    name: "Marketing",
    summary:
      "Commercially disciplined campaigns across search, social, and paid media designed to generate qualified enquiries.",
    items: [
      "Social media management",
      "Meta advertising",
      "Google advertising",
      "Search engine optimisation",
      "Lead generation",
      "Email marketing",
      "Marketing strategy",
      "Analytics and reporting",
    ],
    previewProjectSlug: "my-kirana-store",
    primaryHref: "/services/paid-advertising",
  },
  {
    number: "03",
    name: "Technology",
    summary:
      "Fast, maintainable websites, online stores, custom software, and pragmatic automation built around business workflows.",
    items: [
      "Website design",
      "Website development",
      "E-commerce development",
      "Custom software development",
      "CRM integration",
      "AI and workflow automation",
      "Website maintenance",
    ],
    previewProjectSlug: "restobird",
    primaryHref: "/services/web-design-development",
  },
];

export const services: ServiceItem[] = [
  {
    slug: "branding",
    title: "Branding & Visual Identity",
    division: "Creative",
    shortDescription: "Strategy-led brand systems, typography, and visual direction that give growing businesses unmistakable clarity.",
    heroEyebrow: "Creative · Branding",
    heroHeadline: "Build a brand people recognise and trust.",
    heroDescription:
      "Whether launching in the UK market or sharpening an established business, we craft cohesive visual identities rooted in clear commercial positioning.",
    problems: [
      "Your website, social channels, and print materials look like they belong to different companies.",
      "Prospective customers struggle to tell what makes you different from local competitors.",
      "You have outgrown an early DIY logo and need a confident system that scales across digital and physical touchpoints.",
    ],
    offerings: [
      { title: "Brand Positioning & Strategy", description: "Clear audience definition, tone of voice, and competitive differentiation before a single colour is chosen." },
      { title: "Visual Identity Systems", description: "Logo refinements, colour palettes, typographic hierarchy, and layout rules built for consistency." },
      { title: "Brand Guidelines", description: "Practical documentation your team, printers, and external partners can actually follow." },
      { title: "Launch Collateral", description: "Social templates, pitch decks, signage concepts, and digital assets ready for rollout." },
    ],
    deliverables: [
      "Discovery & positioning summary",
      "Primary & secondary logo suite (SVG, PNG, PDF)",
      "Colour, typography & spacing system",
      "Digital brand guidelines document",
      "Social & presentation templates",
    ],
    process: [
      { step: "01", title: "Audit & Positioning", description: "Review existing equity, competitors, and customer perceptions across your sector." },
      { step: "02", title: "Creative Direction", description: "Present grounded visual directions showing how the identity lives in real-world contexts." },
      { step: "03", title: "System Build", description: "Refine the chosen direction into a flexible, repeatable identity system." },
      { step: "04", title: "Handover", description: "Deliver organised master files and clear usage guidelines for day-to-day teams." },
    ],
    faqs: [
      { question: "Can you refresh our brand without replacing our existing logo?", answer: "Yes. Often the smartest move is preserving recognised equity while elevating typography, colour discipline, photography, and layout standards." },
      { question: "How long does a branding project typically take?", answer: "Focused identity refreshes usually take three to five weeks, while full strategy-and-identity programmes run six to eight weeks depending on stakeholder reviews." },
      { question: "Do we receive editable source files?", answer: "Always. Upon completion you receive clean vector master files and web-ready exports." },
    ],
    relatedProjectSlugs: ["bahubali-indian-cuisine", "easeland"],
    relatedServiceSlugs: ["content-production", "web-design-development", "social-media-marketing"],
  },
  {
    slug: "content-production",
    title: "Content Production",
    division: "Creative",
    shortDescription: "Editorial copywriting, short-form video, campaign graphics, and structured creative assets built for real channels.",
    heroEyebrow: "Creative · Content",
    heroHeadline: "Original content crafted to hold attention.",
    heroDescription:
      "We produce sharp written copy, visual campaign creatives, and short-form video concepts tailored to the platforms your customers actually use.",
    problems: [
      "Inconsistent posting and hurried graphics weaken an otherwise strong business reputation.",
      "Stock photography makes your website and adverts blend invisibly into competitor feeds.",
      "Your team has stories worth sharing but no structured production rhythm to turn them into assets.",
    ],
    offerings: [
      { title: "Website & Campaign Copywriting", description: "Clear British English messaging structured for comprehension and conversion." },
      { title: "Short-Form Video & Reels", description: "Scripted, paced vertical video concepts designed for Instagram, YouTube Shorts, and paid social." },
      { title: "Editorial Campaign Design", description: "Art-directed social carousels, ad variations, and seasonal promotional assets." },
      { title: "Content Calendars", description: "Practical monthly plans tied directly to product launches, enquiries, and seasonal demand." },
    ],
    deliverables: [
      "Monthly creative roadmap",
      "Approved ad & social creative sets",
      "Short-form video scripts & edits",
      "Conversion-focused web copy",
    ],
    process: [
      { step: "01", title: "Message Architecture", description: "Clarify core themes, offers, and proof points your audience cares about." },
      { step: "02", title: "Production Sprint", description: "Design, write, and edit assets in focused batches for quality and speed." },
      { step: "03", title: "Review & Refine", description: "Structured feedback rounds ensuring brand accuracy and tone consistency." },
      { step: "04", title: "Publish & Learn", description: "Track engagement signals and feed winning formats back into the next cycle." },
    ],
    faqs: [
      { question: "Is content written in British English?", answer: "Yes. Every piece of UK-facing copy, headline, and metadata is written in natural British English." },
      { question: "Can content production integrate with our paid advertising?", answer: "Yes—in fact, pairing creative testing directly with Meta and Google campaigns delivers stronger performance than treating them separately." },
    ],
    relatedProjectSlugs: ["bahubali-indian-cuisine", "my-kirana-store"],
    relatedServiceSlugs: ["social-media-marketing", "branding", "paid-advertising"],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    division: "Marketing",
    shortDescription: "Strategic channel management, community growth, and content systems that turn attention into enquiries.",
    heroEyebrow: "Marketing · Social Media",
    heroHeadline: "Consistent presence backed by commercial intent.",
    heroDescription:
      "We manage social channels with editorial taste and clear objectives—building credibility, local reach, and measurable demand over time.",
    problems: [
      "Posting sporadically without a clear theme keeps engagement flat and wastes internal time.",
      "High vanity views do not translate into messages, bookings, or website visits.",
      "Competitors are consistently visible to local customers across Edinburgh and Scotland.",
    ],
    offerings: [
      { title: "Channel Strategy", description: "Platform selection, content pillars, and realistic posting cadences aligned to your audience." },
      { title: "Creative & Scheduling", description: "Cohesive graphics, copywriting, captions, and consistent publishing across core networks." },
      { title: "Community Management", description: "Thoughtful responses and inbox routing that reinforce trust and responsiveness." },
      { title: "Performance Reporting", description: "Plain-English monthly reviews focusing on reach, saves, link clicks, and enquiry signals." },
    ],
    deliverables: [
      "Channel audit & strategy deck",
      "Monthly content calendar",
      "Branded visual & video posts",
      "Monthly performance report",
    ],
    process: [
      { step: "01", title: "Audit", description: "Evaluate existing profiles, audience fit, and local competitor activity." },
      { step: "02", title: "Pillars & Tone", description: "Define repeatable formats that educate, reassure, and prompt action." },
      { step: "03", title: "Execute", description: "Batch-produce, schedule, and manage ongoing channel activity." },
      { step: "04", title: "Optimise", description: "Double down on themes and hooks that earn genuine engagement." },
    ],
    faqs: [
      { question: "Which platforms do you manage?", answer: "We focus on the platforms relevant to your buyers—typically Instagram, LinkedIn, Facebook, and YouTube." },
      { question: "Do you guarantee follower numbers?", answer: "No credible agency guarantees arbitrary follower counts. We focus on relevant audience growth, consistent brand presence, and commercial enquiries." },
    ],
    relatedProjectSlugs: ["bahubali-indian-cuisine", "my-kirana-store"],
    relatedServiceSlugs: ["content-production", "paid-advertising", "branding"],
  },
  {
    slug: "paid-advertising",
    title: "Paid Advertising",
    division: "Marketing",
    shortDescription: "Disciplined Google Ads and Meta Ads campaigns built around lead quality, clear tracking, and transparent reporting.",
    heroEyebrow: "Marketing · Paid Media",
    heroHeadline: "Paid acquisition built for real enquiries.",
    heroDescription:
      "We plan, launch, and refine Google Search and Meta advertising campaigns focused on commercial outcomes rather than inflated click counts.",
    problems: [
      "Ad spend disappears quickly with few qualified enquiries to show for it.",
      "Conversion tracking is incomplete, making it impossible to tell which campaigns actually pay back.",
      "Generic ad copy and weak landing pages inflate cost-per-lead.",
    ],
    offerings: [
      { title: "Google Search & Local Ads", description: "High-intent search campaigns capturing people actively looking for your services in Edinburgh and across the UK." },
      { title: "Meta Ads (Facebook & Instagram)", description: "Creative-led campaigns for local awareness, offers, retargeting, and lead generation." },
      { title: "Conversion Tracking", description: "Proper GA4, tag management, and privacy-respecting event setup before scaling budgets." },
      { title: "Landing Page Alignment", description: "Ensuring ad messaging flows seamlessly into focused pages built to convert enquiries." },
    ],
    deliverables: [
      "Account structure & keyword plan",
      "Ad copy & creative variations",
      "Conversion tracking configuration",
      "Weekly optimisation & monthly review",
    ],
    process: [
      { step: "01", title: "Tracking & Offer Review", description: "Audit analytics, funnel leaks, and the clarity of your primary offer." },
      { step: "02", title: "Campaign Build", description: "Structure tightly themed ad groups, geographic targeting, and tailored creatives." },
      { step: "03", title: "Controlled Testing", description: "Launch cleanly, filter irrelevant search terms, and iterate on creative hooks." },
      { step: "04", title: "Scale What Works", description: "Reallocate budget toward the audiences and keywords driving genuine leads." },
    ],
    faqs: [
      { question: "Is ad spend included in your management fee?", answer: "No. Media spend is paid directly to Google or Meta from your own ad account so you always retain full ownership and transparency." },
      { question: "Should we start with Google Ads or Meta Ads?", answer: "Google Ads excels when customers are already searching for your service. Meta Ads excels for visual discovery, local awareness, and retargeting. We recommend based on your offer and budget." },
    ],
    relatedProjectSlugs: ["easeland", "my-kirana-store"],
    relatedServiceSlugs: ["seo", "social-media-marketing", "web-design-development"],
  },
  {
    slug: "seo",
    title: "Search Engine Optimisation",
    division: "Marketing",
    shortDescription: "Technical SEO, local search visibility across Edinburgh & Scotland, and helpful content structured for long-term growth.",
    heroEyebrow: "Marketing · SEO",
    heroHeadline: "Earn visibility where high-intent buyers search.",
    heroDescription:
      "We strengthen technical foundations, local relevance, and editorial content so your business builds compounding organic visibility across the UK.",
    problems: [
      "Competitors consistently outrank you for core services in Edinburgh, West Lothian, or Scotland.",
      "Technical issues, slow pages, or weak internal linking hold back otherwise good content.",
      "Previous SEO work delivered vague reports filled with vanity metrics instead of qualified search traffic.",
    ],
    offerings: [
      { title: "Technical SEO Foundations", description: "Crawlability, Core Web Vitals, canonical URLs, structured data, and index hygiene." },
      { title: "Local SEO", description: "Google Business Profile optimisation, local citations, and natural regional relevance without doorway pages." },
      { title: "On-Page & Content Strategy", description: "Search-intent mapping, service-page refinement, and genuinely useful editorial articles." },
      { title: "Transparent Reporting", description: "Clear Search Console visibility covering rankings, impressions, clicks, and enquiry actions." },
    ],
    deliverables: [
      "Technical SEO & Core Web Vitals audit",
      "Keyword & search-intent map",
      "On-page metadata & schema updates",
      "Editorial content roadmap & reporting",
    ],
    process: [
      { step: "01", title: "Technical Baseline", description: "Fix indexing blockers, speed bottlenecks, and structural issues first." },
      { step: "02", title: "Intent Architecture", description: "Align service pages and guides directly to real UK buyer queries." },
      { step: "03", title: "Authority & Content", description: "Publish clear, accurate resources and strengthen internal linking." },
      { step: "04", title: "Measure & Iterate", description: "Monitor Search Console trends and refine high-opportunity pages." },
    ],
    faqs: [
      { question: "How long does SEO take to show meaningful movement?", answer: "Technical fixes and local profile improvements can help within weeks, while competitive organic rankings typically build steadily over three to six months." },
      { question: "Do you create dozens of duplicated city pages?", answer: "No. We avoid thin, duplicated location pages and instead focus on genuinely helpful service pages and natural regional relevance." },
    ],
    relatedProjectSlugs: ["st-anns-college-for-women", "chalapathi-institute-of-pharmaceutical-sciences"],
    relatedServiceSlugs: ["web-design-development", "paid-advertising", "content-production"],
  },
  {
    slug: "web-design-development",
    title: "Web Design & Development",
    division: "Technology",
    shortDescription: "Bespoke, editorial websites engineered with Next.js and TypeScript for speed, accessibility, and commercial conversion.",
    heroEyebrow: "Technology · Websites",
    heroHeadline: "Websites built to represent your best work.",
    heroDescription:
      "We design and engineer fast, accessible, responsive websites that look effortless, explain your value clearly, and convert visitors into enquiries.",
    problems: [
      "Your current website feels dated, slow on mobile, or fails to reflect the real quality of your business.",
      "Updating pages or publishing articles requires fragile plugins or constant developer intervention.",
      "Visitors browse without taking action because navigation, hierarchy, and calls to action are unclear.",
    ],
    offerings: [
      { title: "Editorial UI & UX Design", description: "Custom visual systems tailored to your brand—never recycled templates or generic layouts." },
      { title: "Modern Full-Stack Engineering", description: "Built on clean, maintainable architectures including Next.js, TypeScript, and Tailwind CSS." },
      { title: "CMS Integration", description: "Structured content editing so your team can update copy, projects, and articles safely." },
      { title: "Performance & Accessibility", description: "Core Web Vitals optimisation, responsive images, semantic HTML, and WCAG 2.2 AA principles." },
    ],
    deliverables: [
      "Sitemap & wireframes",
      "Bespoke desktop & mobile UI design",
      "Production-ready codebase",
      "CMS schema & editing handover",
      "Technical SEO & analytics setup",
    ],
    process: [
      { step: "01", title: "Discovery & Structure", description: "Align on commercial goals, user journeys, and required content." },
      { step: "02", title: "Design System", description: "Craft typography, layout rhythms, and interactive prototypes." },
      { step: "03", title: "Build & Integrate", description: "Engineer responsive templates, CMS connections, and enquiry flows." },
      { step: "04", title: "QA & Launch", description: "Test across viewports, check accessibility, optimise speed, and launch cleanly." },
    ],
    faqs: [
      { question: "Will I be able to edit text and images myself?", answer: "Yes. We connect structured CMS workflows so routine updates never require touching source code." },
      { question: "Are websites built to perform well on mobile?", answer: "Every layout is designed and tested from 360px mobile viewports up to 1920px wide desktop screens." },
    ],
    relatedProjectSlugs: ["st-anns-college-for-women", "easeland", "chalapathi-institute-of-pharmaceutical-sciences"],
    relatedServiceSlugs: ["ecommerce-development", "seo", "branding"],
  },
  {
    slug: "ecommerce-development",
    title: "E-Commerce Development",
    division: "Technology",
    shortDescription: "Fast, conversion-focused online stores designed for effortless product discovery and reliable checkout.",
    heroEyebrow: "Technology · E-Commerce",
    heroHeadline: "Online stores built for repeat customers.",
    heroDescription:
      "We build clear, fast-loading e-commerce experiences that make browsing, filtering, and purchasing straightforward on every device.",
    problems: [
      "Shoppers abandon carts on mobile because checkout steps are slow or confusing.",
      "Large product catalogues feel cramped and hard to search.",
      "Store administration slows down order fulfilment and inventory updates.",
    ],
    offerings: [
      { title: "Storefront UX & Design", description: "Product pages and collection layouts designed around clarity, trust, and quick scanning." },
      { title: "Catalogue & Search Architecture", description: "Logical taxonomy, filters, and mobile-friendly navigation for growing inventories." },
      { title: "Checkout & Payment Integration", description: "Smooth, reliable payment flows supporting modern UK expectations." },
      { title: "Conversion & Speed Tuning", description: "Lean scripts, optimised product imagery, and clear shipping/returns communication." },
    ],
    deliverables: [
      "Storefront UX architecture",
      "Responsive product & cart templates",
      "Payment & shipping configuration",
      "Admin training & launch checklist",
    ],
    process: [
      { step: "01", title: "Catalogue Planning", description: "Structure categories, attributes, and fulfilment rules." },
      { step: "02", title: "Storefront Design", description: "Design crisp browsing, product, and checkout views." },
      { step: "03", title: "Development & Testing", description: "Integrate payments, test edge cases, and optimise mobile speed." },
      { step: "04", title: "Go Live & Improve", description: "Monitor checkout drop-offs and refine based on real customer behaviour." },
    ],
    faqs: [
      { question: "Can you build bespoke storefronts as well as platform stores?", answer: "Yes. We recommend the right technical approach based on catalogue size, budget, and operational needs." },
      { question: "Do you handle mobile checkout optimisation?", answer: "Yes—mobile usability and fast checkout are central to every e-commerce build." },
    ],
    relatedProjectSlugs: ["my-kirana-store", "bahubali-indian-cuisine"],
    relatedServiceSlugs: ["web-design-development", "paid-advertising", "seo"],
  },
  {
    slug: "software-development",
    title: "Custom Software Development",
    division: "Technology",
    shortDescription: "Practical web applications, internal tools, and CRM integrations built around how your business actually operates.",
    heroEyebrow: "Technology · Software",
    heroHeadline: "Software shaped around your real workflow.",
    heroDescription:
      "When off-the-shelf tools stop fitting, we design and build dependable web applications, portals, and integrations that reduce manual friction.",
    problems: [
      "Critical operations live across fragile spreadsheets and disconnected apps.",
      "Manual data entry consumes hours every week and introduces costly errors.",
      "Off-the-shelf SaaS subscriptions force your team into clunky workarounds.",
    ],
    offerings: [
      { title: "Web Applications & Portals", description: "Secure, responsive software tailored to customer or internal operational workflows." },
      { title: "API & CRM Integrations", description: "Connecting enquiries, bookings, billing, and communications into one reliable pipeline." },
      { title: "Database Architecture", description: "Clean relational schemas designed for accuracy, speed, and long-term maintainability." },
      { title: "Ongoing Support", description: "Documentation, monitoring, and structured enhancements as your needs evolve." },
    ],
    deliverables: [
      "Technical specification & architecture",
      "Relational database schema",
      "Tested full-stack application",
      "Deployment & handover documentation",
    ],
    process: [
      { step: "01", title: "Workflow Mapping", description: "Document current bottlenecks, roles, and data flows." },
      { step: "02", title: "Architecture", description: "Design a lean, maintainable stack and data model." },
      { step: "03", title: "Iterative Delivery", description: "Ship working milestones with regular review cycles." },
      { step: "04", title: "Deploy & Support", description: "Roll out safely with testing, backups, and clear ownership." },
    ],
    faqs: [
      { question: "Do we own the source code?", answer: "Yes. Project deliverables and repository ownership are clearly defined before development begins." },
      { question: "Can you integrate with existing tools?", answer: "Yes, we regularly connect modern web apps with CRMs, email providers, booking tools, and third-party APIs." },
    ],
    relatedProjectSlugs: ["restobird", "easeland"],
    relatedServiceSlugs: ["ai-automation", "web-design-development", "ecommerce-development"],
  },
  {
    slug: "ai-automation",
    title: "AI & Workflow Automation",
    division: "Technology",
    shortDescription: "Pragmatic automation for lead routing, follow-ups, reporting, and repetitive operational tasks.",
    heroEyebrow: "Technology · Automation",
    heroHeadline: "Remove repetitive work without losing the human touch.",
    heroDescription:
      "We identify high-friction processes across marketing and operations and build dependable automations that save time while keeping your team in control.",
    problems: [
      "Enquiries wait too long for an initial reply because someone has to sort them manually.",
      "Staff spend hours copying information between forms, emails, spreadsheets, and CRMs.",
      "You hear plenty about AI hype but want grounded automations that actually improve reliability.",
    ],
    offerings: [
      { title: "Enquiry & Lead Routing", description: "Instant validation, database logging, CRM sync, and tailored acknowledgement emails." },
      { title: "Internal Workflow Automation", description: "Automated notifications, document generation, and status updates across existing tools." },
      { title: "AI-Assisted Operations", description: "Carefully scoped summarisation, triage, and drafting tools with human review built in." },
      { title: "Privacy-First Architecture", description: "Clear data boundaries ensuring customer information is handled responsibly." },
    ],
    deliverables: [
      "Automation opportunity audit",
      "Configured workflows & integrations",
      "Error handling & alert setup",
      "Team guide & maintenance notes",
    ],
    process: [
      { step: "01", title: "Identify Friction", description: "Spot repetitive tasks where automation delivers immediate, measurable time savings." },
      { step: "02", title: "Prototype Safely", description: "Build and test a controlled workflow with clear fallbacks." },
      { step: "03", title: "Integrate", description: "Connect seamlessly with your forms, email, CRM, and databases." },
      { step: "04", title: "Monitor", description: "Keep automations dependable with clear logging and human oversight." },
    ],
    faqs: [
      { question: "Will AI replace customer conversations?", answer: "No. We design automations to handle routing, admin, and timely acknowledgements so your team can focus on real conversations." },
      { question: "How is customer data protected?", answer: "We minimise data sharing, avoid sending personal enquiry details to unnecessary third-party tools, and align workflows to your privacy notice." },
    ],
    relatedProjectSlugs: ["restobird", "st-anns-college-for-women"],
    relatedServiceSlugs: ["software-development", "web-design-development", "paid-advertising"],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((s) => s.slug === slug);
}

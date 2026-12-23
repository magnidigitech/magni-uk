export interface StatItem {
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  context: string;
}

/**
 * Verified historical international portfolio metrics (India & Canada).
 * Explicitly contextualised so they are never misrepresented as UK-only claims.
 */
export const portfolioResults: StatItem[] = [
  {
    value: 30,
    suffix: "+",
    label: "Clients served",
    context: "Across international client engagements delivered since October 2024.",
  },
  {
    value: 6.17,
    suffix: "M+",
    decimals: 2,
    label: "Social media views in 90 days",
    context: "Recorded across historical international campaign activity.",
  },
  {
    value: 523,
    suffix: "",
    label: "Leads from one education campaign",
    context: "Single education sector acquisition campaign delivered internationally.",
  },
  {
    value: 25,
    suffix: "K+",
    label: "Followers on a managed account",
    context: "Audience milestone recorded for a managed international social account.",
  },
];

export interface IndustryItem {
  name: string;
  description: string;
  projectSlug: string;
  image: string;
}

export const industries: IndustryItem[] = [
  {
    name: "Hospitality & restaurants",
    description: "Websites, menus, culinary storytelling, and local discovery built for diners on mobile.",
    projectSlug: "bahubali-indian-cuisine",
    image: "/projects/bahubali-cuisine.svg",
  },
  {
    name: "Healthcare",
    description: "Clear, reassuring digital platforms that help patients find services and make enquiries confidently.",
    projectSlug: "chalapathi-institute-of-pharmaceutical-sciences",
    image: "/projects/chalapathi-pharmacy.jpg",
  },
  {
    name: "Education",
    description: "Structured institutional websites, CMS workflows, and admissions-focused acquisition campaigns.",
    projectSlug: "st-anns-college-for-women",
    image: "/projects/st-anns-college.jpg",
  },
  {
    name: "Real estate",
    description: "Editorial property discovery experiences designed for buyer clarity and trust.",
    projectSlug: "easeland",
    image: "/projects/easeland.jpg",
  },
  {
    name: "Retail & e-commerce",
    description: "Fast online stores and product discovery systems built for repeat household purchases.",
    projectSlug: "my-kirana-store",
    image: "/projects/my-kirana-store.svg",
  },
  {
    name: "Fashion & lifestyle",
    description: "Visual identity, campaign creative, and social storytelling with editorial restraint.",
    projectSlug: "bahubali-indian-cuisine",
    image: "/projects/bahubali-cuisine.svg",
  },
  {
    name: "Professional services",
    description: "Authoritative digital positioning and lead-generation websites for B2B and advisory firms.",
    projectSlug: "easeland",
    image: "/projects/easeland.jpg",
  },
  {
    name: "Technology",
    description: "Product marketing websites, operational interfaces, and scalable frontend systems.",
    projectSlug: "restobird",
    image: "/projects/restobird.svg",
  },
  {
    name: "Local businesses",
    description: "Practical websites, local search visibility, and focused paid campaigns across Edinburgh and beyond.",
    projectSlug: "my-kirana-store",
    image: "/projects/my-kirana-store.svg",
  },
];

export const approachSteps = [
  {
    number: "01",
    title: "Discover",
    description: "We learn about your business, customers and objectives.",
  },
  {
    number: "02",
    title: "Plan",
    description: "We develop a strategy around your priorities and budget.",
  },
  {
    number: "03",
    title: "Create",
    description: "We bring the strategy to life through design, content and technology.",
  },
  {
    number: "04",
    title: "Launch",
    description: "We deliver, test and launch your project.",
  },
  {
    number: "05",
    title: "Improve",
    description: "We review performance and make improvements based on results.",
  },
];

/**
 * Approved client testimonials only.
 * Kept empty by default until genuine, authorised quotes are supplied in CMS/data,
 * so the homepage gracefully hides the testimonials section rather than inventing quotes.
 */
export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  organisation: string;
}

export const verifiedTestimonials: TestimonialItem[] = [];

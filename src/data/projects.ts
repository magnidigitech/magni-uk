export interface ProjectItem {
  slug: string;
  title: string;
  client: string;
  industry: string;
  country: string;
  year: string;
  liveUrl: string;
  services: string[];
  summary: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  layoutHint?: "wide" | "tall" | "standard";
  overview: string;
  challenge: string;
  approach: string;
  implementation: string;
  technologies: string[];
  deliverables: string[];
  outcomes: Array<{ label: string; note: string }>;
  note: string;
}

export const projects: ProjectItem[] = [
  {
    slug: "st-anns-college-for-women",
    title: "St. Ann's College for Women",
    client: "St. Ann's College for Women",
    industry: "Education",
    country: "India",
    year: "2025",
    liveUrl: "https://stannscollegeforwomen.ac.in",
    services: ["Website Development", "CMS Architecture", "Information Design"],
    summary:
      "A structured institutional website and content management system built to serve prospective students, faculty, and academic departments.",
    image: "/projects/st-anns-college.jpg",
    imageAlt:
      "Editorial preview of the St. Ann's College for Women institutional website presented on a laptop",
    featured: true,
    layoutHint: "wide",
    overview:
      "St. Ann's College for Women required a dependable digital presence capable of organising academic programmes, admissions information, departmental updates, and campus notices into a clear, accessible structure.",
    challenge:
      "Higher-education websites serve diverse audiences at once—prospective students, parents, current scholars, and faculty. The site needed clear navigation pathways and a maintainable backend so institutional staff could publish updates reliably.",
    approach:
      "We prioritised clear information architecture, readable editorial hierarchy, and mobile-first page templates, pairing them with a straightforward content management workflow tailored to non-technical administrators.",
    implementation:
      "Developed with modular page layouts, structured department directories, announcement publishing, and responsive performance across desktop and mobile devices.",
    technologies: ["Custom CMS", "Responsive Web Architecture", "SEO Foundations"],
    deliverables: [
      "Institutional website design",
      "Department & programme templates",
      "Content management system",
      "Mobile optimisation",
    ],
    outcomes: [
      {
        label: "Live institutional platform",
        note: "Publicly accessible at stannscollegeforwomen.ac.in supporting academic and admissions discovery.",
      },
      {
        label: "Streamlined content publishing",
        note: "Structured CMS architecture enabling staff to update notices and departmental pages directly.",
      },
    ],
    note: "International portfolio project delivered for an educational institution in India. Case study imagery is presented as an editorial mockup; approved live screenshots can be supplied via CMS.",
  },
  {
    slug: "chalapathi-institute-of-pharmaceutical-sciences",
    title: "Chalapathi Institute of Pharmaceutical Sciences",
    client: "Chalapathi Institute of Pharmaceutical Sciences",
    industry: "Education",
    country: "India",
    year: "2025",
    liveUrl: "https://chalapathipharmacy.ac.in",
    services: ["Institutional Website", "UX Structure", "Performance Optimisation"],
    summary:
      "A clear, authoritative academic web platform presenting pharmaceutical programmes, research credentials, and campus resources.",
    image: "/projects/chalapathi-pharmacy.jpg",
    imageAlt:
      "Editorial presentation of the Chalapathi Institute of Pharmaceutical Sciences website",
    featured: true,
    layoutHint: "standard",
    overview:
      "Chalapathi Institute of Pharmaceutical Sciences needed a modernised institutional website that reflects its academic rigour and makes key accreditation, research, and admissions information easy to locate.",
    challenge:
      "Academic institutions often accumulate dense policy documents and multi-level menus that obscure vital student journeys. The challenge was bringing order and clarity without losing institutional depth.",
    approach:
      "We established a restrained typographic system, crisp content grouping, and predictable page patterns so visitors can scan faculty profiles, courses, and notices quickly on any device.",
    implementation:
      "Built as a fast, responsive institutional site with semantic HTML structure, accessible contrast ratios, and clear calls to action for admissions enquiries.",
    technologies: ["Responsive Frontend", "Semantic HTML & SEO", "Structured Navigation"],
    deliverables: [
      "UX & sitemap architecture",
      "Institutional UI system",
      "Programme & research pages",
      "Technical SEO baseline",
    ],
    outcomes: [
      {
        label: "Live academic presence",
        note: "Publicly accessible at chalapathipharmacy.ac.in serving students and stakeholders.",
      },
      {
        label: "Clearer discovery pathways",
        note: "Streamlined hierarchy separating admissions, academics, and institutional updates.",
      },
    ],
    note: "International portfolio project delivered in India. Performance metrics will be added only where independently verified and approved for publication.",
  },
  {
    slug: "bahubali-indian-cuisine",
    title: "Bahubali Indian Cuisine",
    client: "Bahubali Indian Cuisine",
    industry: "Hospitality",
    country: "Canada",
    year: "2025",
    liveUrl: "https://bahubali.ca",
    services: ["Restaurant Website", "Brand Presentation", "Local Discovery"],
    summary:
      "A warm, appetite-led digital presence designed to showcase menu offerings and guide local diners from search to table.",
    image: "/projects/bahubali-cuisine.svg",
    imageAlt:
      "Editorial presentation of the Bahubali Indian Cuisine restaurant website on laptop and tablet",
    featured: true,
    layoutHint: "tall",
    overview:
      "Bahubali Indian Cuisine needed a distinctive, mobile-friendly restaurant website in Canada that captures the hospitality of the dining experience while making menus, opening hours, and contact actions effortless to reach.",
    challenge:
      "Most restaurant visitors browse on mobile while hungry and ready to decide. Slow PDF menus and cluttered layouts cost local hospitality businesses real bookings and takeaway orders.",
    approach:
      "We paired rich culinary presentation with crisp, fast-loading menu sections and prominent location and ordering pathways built for thumb-friendly mobile browsing.",
    implementation:
      "Engineered responsive templates optimised for rapid mobile loading, local search visibility, and straightforward menu maintenance.",
    technologies: ["Responsive Web Design", "Local SEO Schema", "Mobile-First UI"],
    deliverables: [
      "Restaurant website design",
      "Mobile-first menu experience",
      "Local search foundations",
      "Contact & ordering pathways",
    ],
    outcomes: [
      {
        label: "Live Canadian hospitality site",
        note: "Serving diners online at bahubali.ca.",
      },
      {
        label: "Mobile-first dining journey",
        note: "Immediate access to menu highlights, venue details, and dining enquiries.",
      },
    ],
    note: "International portfolio project delivered for a hospitality brand in Canada.",
  },
  {
    slug: "my-kirana-store",
    title: "My Kirana Store",
    client: "My Kirana Store",
    industry: "E-commerce",
    country: "Canada",
    year: "2025",
    liveUrl: "https://mykiranastore.ca",
    services: ["E-commerce Development", "Storefront UX", "Product Architecture"],
    summary:
      "An online grocery shopping experience built for straightforward product browsing, category discovery, and smooth mobile checkout.",
    image: "/projects/my-kirana-store.svg",
    imageAlt:
      "Editorial mockup of My Kirana Store online grocery platform on smartphone and tablet",
    featured: true,
    layoutHint: "standard",
    overview:
      "My Kirana Store brings everyday groceries and speciality essentials online for customers across Canada, requiring a storefront that stays fast and easy to navigate even across a broad product catalogue.",
    challenge:
      "Grocery e-commerce succeeds on speed and repeat convenience. Shoppers need clear categorisation, readable pricing, and a friction-free cart journey on smaller screens.",
    approach:
      "We focused on clean product cards, intuitive category grouping, and uncluttered checkout flows tailored to repeat household ordering.",
    implementation:
      "Delivered a responsive online grocery storefront supporting structured product browsing, search, and mobile checkout workflows.",
    technologies: ["E-commerce Architecture", "Catalogue UX", "Responsive Storefront"],
    deliverables: [
      "Online storefront design",
      "Category & search structure",
      "Mobile cart & checkout UX",
      "Store administration setup",
    ],
    outcomes: [
      {
        label: "Live e-commerce storefront",
        note: "Operating online for Canadian grocery shoppers at mykiranastore.ca.",
      },
      {
        label: "Structured catalogue browsing",
        note: "Clear category hierarchy supporting repeat shopping behaviour.",
      },
    ],
    note: "International portfolio project delivered for an e-commerce retailer in Canada.",
  },
  {
    slug: "easeland",
    title: "EaseLand",
    client: "EaseLand",
    industry: "Real Estate",
    country: "India",
    year: "2025",
    liveUrl: "https://easeland.in",
    services: ["Digital Platform", "Property Discovery UX", "Web Development"],
    summary:
      "A property discovery and digital real estate platform engineered for clarity, trust, and confident buyer enquiries.",
    image: "/projects/easeland.jpg",
    imageAlt:
      "Editorial showcase of the EaseLand property discovery platform on a desktop display",
    featured: true,
    layoutHint: "wide",
    overview:
      "EaseLand simplifies how prospective buyers explore property listings online, uniting listing clarity with clean visual presentation and direct enquiry pathways.",
    challenge:
      "Real estate portals often overwhelm visitors with cluttered badges and fragmented listing details, reducing trust in high-value purchasing decisions.",
    approach:
      "We stripped back visual noise to let property photography, core specifications, and location context lead each listing, supported by clear enquiry actions.",
    implementation:
      "Built as a scalable digital platform with structured property layouts, responsive filtering experiences, and enquiry capture workflows.",
    technologies: ["Web Platform Development", "Property Listing Architecture", "Responsive UI"],
    deliverables: [
      "Platform UI & UX direction",
      "Listing discovery templates",
      "Responsive web development",
      "Enquiry capture flow",
    ],
    outcomes: [
      {
        label: "Live property platform",
        note: "Publicly available at easeland.in for digital property discovery.",
      },
      {
        label: "Trust-focused presentation",
        note: "Editorial listing layouts designed to reduce clutter and support enquiries.",
      },
    ],
    note: "International portfolio project delivered in India.",
  },
  {
    slug: "restobird",
    title: "RestoBird",
    client: "RestoBird",
    industry: "Hospitality Technology",
    country: "International",
    year: "2025",
    liveUrl: "https://restobird.com",
    services: ["Product Platform", "UI/UX Design", "Web Development"],
    summary:
      "A restaurant operations platform focused on helping hospitality teams streamline daily workflows through calm, usable software.",
    image: "/projects/restobird.svg",
    imageAlt:
      "Editorial presentation of the RestoBird hospitality operations platform on a tablet",
    featured: true,
    layoutHint: "standard",
    overview:
      "RestoBird is a hospitality technology platform designed to support restaurant operations with straightforward digital workflows suited to fast-moving service environments.",
    challenge:
      "Hospitality software has to be immediately legible under service pressure. Complex menus or cluttered dashboards slow down front-of-house and management teams.",
    approach:
      "We emphasised clear visual hierarchy, high-contrast touch targets, and concise workflows that communicate status and actions at a glance.",
    implementation:
      "Delivered a cohesive web presence and interface direction aligned to the day-to-day operational needs of modern restaurants.",
    technologies: ["Web Application UX", "Responsive Product UI", "Platform Architecture"],
    deliverables: [
      "Product positioning & web UI",
      "Hospitality workflow design",
      "Responsive tablet & desktop views",
      "Scalable component patterns",
    ],
    outcomes: [
      {
        label: "Live hospitality technology product",
        note: "Publicly accessible at restobird.com.",
      },
      {
        label: "Operational clarity",
        note: "Interface direction focused on fast comprehension during busy service periods.",
      },
    ],
    note: "International hospitality technology portfolio project.",
  },
];

export const verifiedClients = [
  { name: "St. Ann's College for Women", sector: "Education" },
  { name: "Chalapathi Institute of Pharmaceutical Sciences", sector: "Education" },
  { name: "Andhra Prime Hospital", sector: "Healthcare" },
  { name: "Bahubali Indian Cuisine", sector: "Hospitality" },
  { name: "My Kirana Store", sector: "E-commerce" },
  { name: "EaseLand", sector: "Real Estate" },
  { name: "RestoBird", sector: "Hospitality Tech" },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}

# Magni Digitech UK — Implementation Plan

## Phases
1. **Research & Architecture** *(complete)*
   - Inspect `magni/` reference repository without modifying it.
   - Extract original vector `logo.svg` (`#C2302A` / `#FFCC29`).
   - Document `BRAND_AUDIT.md`, `DESIGN_SYSTEM.md`, `IMPLEMENTATION_PLAN.md`.
2. **Next.js Scaffold & Core System**
   - Next.js App Router, TypeScript, Tailwind CSS v4, `motion`, `lucide-react`, `zod`, `pg`, `resend`, `@sanity/client`.
   - Copy unmodified `logo.svg` into `public/brand/logo.svg`.
   - Design system tokens in `src/app/globals.css`, fonts via `next/font/google`.
   - Structured data layer (`src/data/*`) with local fallback when Sanity credentials are absent.
3. **Shared Shell & Navigation**
   - Sticky header with original logo, centred links (Work, Services mega menu, About, Insights), region selector (United Kingdom / Global), `Let's Talk ↗` CTA, and full-screen mobile menu.
   - Spacious editorial footer with legal links, cookie preferences trigger, social links, region selector, and configurable legal entity details.
   - Privacy-first cookie consent banner (`Accept`, `Reject`, `Manage Preferences`) gating optional GA4/GTM/Meta Pixel/Clarity scripts.
4. **Homepage (11 Sections)**
   - Editorial Hero + curated visual showcase of real Magni Digitech projects
   - Selected Clients monochrome strip
   - Agency Introduction
   - Asymmetric Featured Work showcase (6 projects)
   - Interactive Editorial Services (3 divisions: Creative, Marketing, Technology)
   - Verified International Results (`30+`, `6.17M+`, `523`, `25K+` with context)
   - Industries interactive showcase
   - Our Approach (5 steps)
   - Testimonials (gracefully hidden until verified approved quotes are supplied in CMS/data)
   - Insights (3 British English original articles)
   - Full-width Crimson Final CTA
5. **All Inner Pages**
   - `/about` (founder-led story: Venkata Vivek Ghanta, transparent India/Canada background, Edinburgh presence)
   - `/services` + 9 individual `/services/[slug]` pages with unique content, FAQs, process, related projects, enquiry form
   - `/work` (filterable portfolio) + `/work/[slug]` (editorial case studies)
   - `/industries`
   - `/insights` + `/insights/[slug]` (3 original British English articles)
   - `/contact`
   - `/start-a-project` (5-step multi-step enquiry form with validation, state persistence, spam protection, DB + email API integration)
   - `/privacy-policy`, `/cookie-policy`, `/terms` (clearly marked drafts pending legal review)
   - Custom `not-found.tsx` (404)
6. **Backend, CMS, DB & Email**
   - Sanity CMS schemas (`sanity/schemas/*` + `sanity/schemaTypes.ts` + `src/lib/sanity.ts`)
   - PostgreSQL schema & migration (`db/schema.sql`) + `src/lib/db.ts`
   - Resend email templates & sender (`src/lib/email.ts`)
   - Zod validation schemas (`src/lib/validation.ts`) + rate limiter (`src/lib/rate-limit.ts`)
   - API routes: `POST /api/enquiries`, `POST /api/contact`
   - SEO: `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, JSON-LD helpers
   - `.env.example`, `README.md`, `LAUNCH_CHECKLIST.md`
7. **Verification & Visual QA**
   - `npx tsc --noEmit`, `npm run lint`, `npm run build`
   - Run dev server locally and inspect desktop + mobile in browser subagent.
   - Refine any visual or layout issues found.

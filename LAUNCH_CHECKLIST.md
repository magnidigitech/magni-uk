# Magni Digitech UK — Pre-Launch Checklist

## Brand & Content Assets Still Required
- [ ] Approved high-resolution desktop & mobile screenshots for all 6 portfolio projects (replacing current editorial mockups/SVG previews in `public/projects/`).
- [ ] Approved client logo files (SVG/PNG) for monochrome client strip.
- [ ] Verified, written client testimonials (section is gracefully hidden until added).
- [ ] UK business telephone number (set `NEXT_PUBLIC_CONTACT_PHONE` when ready).
- [ ] Confirm exact contracting legal entity name, registered address, company number (if applicable), and VAT number in `.env`.
- [ ] Formal legal review of `/privacy-policy`, `/cookie-policy`, and `/terms` (currently clearly labelled as drafts).

## Infrastructure & Integrations
- [ ] Provision production PostgreSQL database and apply `db/schema.sql`.
- [ ] Verify sending domain in Resend and configure `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `ENQUIRY_NOTIFICATION_EMAIL`.
- [ ] Create Sanity project (optional) and register schemas from `sanity/schemaTypes.ts`.
- [ ] Configure `NEXT_PUBLIC_GA4_MEASUREMENT_ID`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_META_PIXEL_ID`, and `NEXT_PUBLIC_CLARITY_PROJECT_ID` as required.
- [ ] Confirm `uk@magnidigitech.com` mailbox routing and reply-to handling.

## SEO & Launch
- [ ] Point `uk.magnidigitech.com` DNS to hosting target and verify SSL certificate.
- [ ] Submit `https://uk.magnidigitech.com/sitemap.xml` in Google Search Console.
- [ ] Verify reciprocal `hreflang` only if equivalent global UK/India pages exist.
- [ ] Run post-launch Lighthouse audit against live HTTPS domain.

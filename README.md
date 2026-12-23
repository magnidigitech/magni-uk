# Magni Digitech UK (`uk.magnidigitech.com`)

Production-ready Next.js App Router website for **Magni Digitech UK**, preserving the original Magni Digitech brand logo (`#C2302A` / `#FFCC29`) from the reference repository (`magni/`, kept completely untouched).

## Stack
- **Framework:** Next.js 15 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 + CSS custom properties (`src/app/globals.css`)
- **Typography:** Plus Jakarta Sans (display) & Inter (body) via `next/font/google`
- **Motion:** Motion for React (`prefers-reduced-motion` compliant)
- **Icons:** Lucide React
- **Validation:** Zod (server-side & schema definitions)
- **Database:** PostgreSQL (`pg` + `db/schema.sql`)
- **Email:** Resend (`src/lib/email.ts`)
- **CMS:** Sanity schemas (`sanity/schemaTypes.ts`) with automatic local fallback (`src/data/*`)

## Local Development
```bash
cp .env.example .env.local
npm install
npm run dev
```
Visit `http://localhost:3000`.

### Quality Checks
```bash
npm run typecheck
npm run lint
npm run build
```

## Database Setup (PostgreSQL)
```bash
psql "$DATABASE_URL" -f db/schema.sql
```
Both `/api/enquiries` and `/api/contact` degrade gracefully during local development when `DATABASE_URL` or `RESEND_API_KEY` are unset, returning validation and structured status responses without exposing secrets.

## Deployment
### Vercel
1. Connect repository to Vercel.
2. Add environment variables from `.env.example`.
3. Add custom domain `uk.magnidigitech.com` and configure DNS `CNAME` record only after explicit approval.

### Self-Hosted VPS (Node.js + Reverse Proxy)
1. Install Node.js 20+.
2. Set production environment variables in `.env.local`.
3. Run `npm ci && npm run build`.
4. Start with `npm run start` behind Nginx or Caddy with automatic HTTPS/TLS for `uk.magnidigitech.com`.

## Subdomain & SSL Notes
- Canonical domain: `https://uk.magnidigitech.com`
- Global domain link: `https://magnidigitech.com`
- Do not modify existing DNS records or live Indian website without explicit sign-off.

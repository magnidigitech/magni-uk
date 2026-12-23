# Magni Digitech UK — Design System

## 1. Visual Direction
Editorial, spacious, light-theme dominant, commercially sharp. Built to stand beside leading UK creative & digital agencies without borrowing layouts or falling into generic SaaS/AI templates.

## 2. Colour Tokens (`src/app/globals.css`)
| Token | Value | Usage |
| --- | --- | --- |
| `--bg` | `#FFFFFF` | Primary page canvas |
| `--bg-subtle` | `#F6F5F1` | Warm editorial stone alternating bands & preview frames |
| `--bg-muted` | `#ECEAE3` | Hairline dividers, image placeholder frames |
| `--ink` | `#111110` | Primary typography, high-contrast buttons |
| `--ink-secondary` | `#4A4945` | Body paragraphs, supporting copy (WCAG AA+) |
| `--ink-tertiary` | `#6E6C66` | Captions, metadata, labels (WCAG AA+) |
| `--line` | `rgba(17, 17, 16, 0.10)` | Subtle structural separators |
| `--line-strong` | `rgba(17, 17, 16, 0.22)` | Active borders, form controls |
| `--brand-red` | `#C2302A` | Original logo crimson — primary accent, final CTA section, key hover indicators |
| `--brand-red-dark` | `#9E2520` | Crimson hover state |
| `--brand-gold` | `#FFCC29` | Original logo gold — high-contrast accent on crimson/ink surfaces only |

## 3. Typography Scale (Fluid `clamp()`)
- **Display Font:** `Plus Jakarta Sans` (`--font-display`)
- **Body Font:** `Inter` (`--font-body`)
- **Hero H1:** `clamp(2.75rem, 6.2vw, 6.5rem)` · line-height `0.98` · tracking `-0.035em`
- **Section H2:** `clamp(2rem, 4.2vw, 4rem)` · line-height `1.04` · tracking `-0.03em`
- **Subheading H3:** `clamp(1.375rem, 2.2vw, 2rem)` · line-height `1.18` · tracking `-0.02em`
- **Body Large:** `clamp(1.0625rem, 1.3vw, 1.25rem)` · line-height `1.6`
- **Body Regular:** `1rem` · line-height `1.65`
- **Small / Meta:** `0.8125rem`–`0.9375rem`

## 4. Grid & Spacing
- Max container width: `1440px` (`max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12`)
- 12-column desktop grid, 8-column tablet, 4-column mobile
- Section vertical padding: `py-20 md:py-28 lg:py-36`
- Radii: disciplined `0px`–`6px` on editorial cards and media frames (avoiding pill-heavy SaaS bloat); subtle rounded buttons where appropriate.

## 5. Motion Principles
- Library: `motion/react` (Framer Motion v12)
- Easing: `[0.19, 1, 0.22, 1]` (crisp deceleration, zero bounce)
- Respects `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">`
- Purposeful only: hero text reveal, image reveal/hover scale, arrow translation on CTAs, accordion expansion, count-up verified numbers, smooth sticky header state.
- Zero scroll hijacking, zero forced preloader screens, zero custom cursor gimmicks.

# The Houz Hospitality Group — Luxury Showcase Website

## Original Problem Statement
Build a minimal, ultra-luxury showcase-only website (no booking/reservation) for a Maharashtra-based hospitality group with 6 restaurants. Pure black & gold design, custom EtherealDemo display font, serif headings + Inter body. Full-screen auto-sliding hero, restaurant detail pages with menu/food galleries + Google Maps, owner story + brand timeline, contact form that emails inquiries via Resend.

## Architecture
- **Frontend:** React 19 + React Router 7 + Tailwind + shadcn/ui (Dialog for lightbox, Sonner for toasts)
- **Backend:** FastAPI + Motor (MongoDB) + Resend SDK (`resend>=2.0.0`)
- **Email:** Resend → `thehouzhospitalitygroup@gmail.com` (requires `RESEND_API_KEY` in `backend/.env`)
- **Maps:** Free Google Maps iframe embed (no API key required)
- **Custom font:** `EtherealDemo-Black.otf` (user-supplied) loaded from `src/fonts/`

## User Personas
- **Diner / brand admirer** — browsing the group's six restaurants for ambience, menu, location.
- **Press / private dining lead** — submitting an inquiry through the contact form.
- **Founders** — receiving notifications at `thehouzhospitalitygroup@gmail.com` via Resend.

## Core Requirements (Static)
1. Strict black + gold palette (no other colors).
2. Auto-sliding hero with 6 restaurant slides (5.5s, prev/next arrows, dot indicators).
3. Our Restaurants list + individual detail pages (address, ambience gallery, menu lightbox, food categories Brunch/Dinner/Cocktails/Desserts, embedded Google Map).
4. Our Story page (owners, timeline, founder direct emails).
5. Contact form sending email to `thehouzhospitalitygroup@gmail.com`.
6. Fully responsive (mobile/tablet/desktop).

## Implemented (2026-02)
- 4 routes + 6 restaurant detail pages.
- Hero slider with auto-advance, manual controls, gold dot indicators, mobile-tuned text & touch targets.
- Restaurants grid + detail pages with Gallery (renamed from Inside the house), 4 food category galleries (16 images), per-restaurant Instagram CTA, embedded dark-styled Google Maps iframe.
- **Vertical scrolling menu reader** (`MenuScroll` component) — 5 menu images per restaurant, IntersectionObserver-driven active page highlight, gold hairline frame on active image, fade/scale animation, side dot navigation on desktop, page counter.
- **Quick Links** section on every restaurant detail page — three other houzes + nav links + Instagram link.
- Our Story: owner cards w/ direct emails (`ashkhabia@gmail.com`, `prakher.agarwal@gmail.com`), 6-milestone timeline, dual "Reach the founders" emails section.
- Contact form (POST `/api/contact`) → Stores in MongoDB `contact_inquiries`, sends via Resend if key configured.
- Logo image + "HOSPITALITY GROUP" wordmark in navbar + footer (no duplicate "THE HOUZ" — the logo art carries it).
- Mobile hamburger menu, full mobile/tablet polish — no horizontal overflow at 390 / 768 / 1024 / 1440.
- Backend tests pass (7/7 pytest); frontend E2E 100% on iteration 3.

## Prioritized Backlog (Next)
- **P0** — User to supply `RESEND_API_KEY` (sign up at resend.com → API Keys) so contact form actually sends email. In Resend testing mode, ensure the recipient is the same address used for signup, OR verify a sending domain.
- **P1** — Replace all placeholder Unsplash images with the user's professional photography for each of the 6 restaurants (hero, ambience, brunch, dinner, cocktails, desserts) and menu scans.
- **P1** — Replace owner placeholder photos with real founder portraits + final bio copy.
- **P1** — Replace EtherealDemo demo font with the licensed full version (current is a demo; we removed period punctuation from headings to avoid the designer's watermark glyph).
- **P2** — Real social links in footer (Instagram / Facebook / Twitter).
- **P2** — SEO meta tags, OG image, sitemap.
- **P2** — Admin view of submitted inquiries (currently visible only via `GET /api/contact`).

## API Surface
- `GET /api/health`
- `POST /api/contact` `{full_name, email, phone, subject?, message}` → `{status, id, email_sent, email_error}`
- `GET /api/contact` → list of stored inquiries (no auth — recommend adding before going live)

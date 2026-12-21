# Project memory

## Product intent & audience

- H3E is an e-learning platform serving a French-speaking audience.
- Sections: Formations, Bibliotheque, Evenements, Ambassadeurs (network, formerly labeled "Alumni"), Partenaires, Donateur, Marketplace, contact, FAQ, plus a distinct external LMS link.
- Audiences: learners, ambassadors (ex-alumni), partners, donors, marketplace visitors.
- Admin users manage content (CRUD) for Formations, Evenements, Partenaires, Marketplace, Donateurs, Banner Video via a protected dashboard.

## Brand personality & voice

- French-language UI throughout.
- Premium, production-quality feel — not cookie-cutter.
- Educational, trustworthy, community-oriented.

## Visual design & UX direction

- Palette: vivid purple (top bar, buttons, gradients, active links), petrol blue (nav/header background), white text/links; magenta as high-contrast accent for special CTAs.
- Typography: Poppins (headings) + Inter (body); 8px spacing system.
- Header: purple top contact bar, petrol blue main nav, responsive mobile menu. Nav ends with FAQ followed by a visually distinct LMS button (magenta, icon, tooltip « Accéder à la plateforme ») in desktop and mobile menus; opens in a new tab.
- Footer uses official logo image (same as header), no text/monogram mark; no tagline.
- Home banner: video-only hero — all overlay text intentionally removed. Fixed responsive-height container (420/520/640px) with `object-cover` to prevent overflow.
- Motion: animated gradients, hover animations, fade-ins; image cards use subtle zoom-on-hover.
- Components: Button (Slot/asChild), Card, Badge, Input, Accordion, Logo, Header, Footer, reusable admin form component with image upload + preview.
- lucide-react icons; `@/` path alias for `src/` imports (per `.bolt/prompt`).

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind + Supabase; 10+ pages with React Router incl. 404.
- Font `@import` moved to HTML head to fix CSS import-ordering warning.
- Supabase schema live: formations (incl. `image_url`), evenements (incl. `image_url`), partenaires, marketplace/alumni, donateurs (incl. donation levels), banner videos; seeded from previous hardcoded data.
- Branding rename (user-requested): all visible "Alumni" labels replaced with "Ambassadeurs" in menus and UI text; internal routes/links kept unchanged to avoid breaking navigation.
- Contact page hours set to Mon–Fri, 8h–16h.
- Auth: Supabase Auth; admin access via email whitelist table. "Admin" link in footer (Support column). First-time password setup on login page (min 6 chars, confirmation, auto-login); signup gated by whitelist — no open registration. No credentials stored in code or memory.
- RLS: public read, write restricted to whitelisted admins.
- Supabase Storage: single public-read/admin-write bucket. `banner-videos/` for hero video (MP4/WebM, ~100 MB max, enable/disable with cleanup). `courses/` for formation and event images (JPG/PNG/WebP, 5 Mo max): upload on create, replace on edit (old file auto-deleted), removed on delete; previews in admin form and list.
- Public pages (Formations, Evenements, Partenaires, Marketplace, Donateur) and home "Formations populaires" read from database via shared fetch utility; gradient fallback when no image.
- Evenements now have illustrative images like formations: upload field « Photo illustrative » in admin tab with preview, auto-replace on edit, auto-delete on remove; public Événements page shows image atop the "À la une" event and each card, with gradient fallback when absent.
- LMS is an external link, intentionally styled unlike other nav items. URL (user-updated): `https://educationh3e.com/lms` — applied to both desktop and mobile header buttons.

## Open questions & assumptions

- Should routes, database tables, and code identifiers be renamed from "alumni" to "ambassadeurs" too, or only visible labels? (Currently labels-only.)
- Auto-created admin account confirmation flow pending user feedback.
- Marketplace cart persistence and checkout flow not specified.
- Contact form still front-end only; needs backend for message storage.
- Donation payment integration (provider, currency) not chosen.
- Bibliotheque page still uses static data — not yet wired to database or admin dashboard.
- Exact hex values for purple/petrol-blue/magenta may need formal Tailwind config definition.
- Confirm banner video-only hero is final; verify playback behavior (autoplay/loop/muted).
- Event images reuse the `courses/` storage folder — confirm acceptable or migrate to a dedicated `events/` folder.
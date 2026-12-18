# Project memory

## Product intent & audience

- H3E is an e-learning platform serving a French-speaking audience.
- Sections: Formations, Bibliotheque, Evenements, alumni network, Partenaires, Donateur, Marketplace (profils alumni), contact, FAQ, plus a distinct external LMS link.
- Audiences: learners, alumni, partners, donors, marketplace visitors.
- Admin users manage content (CRUD) for Formations, Evenements, Partenaires, Marketplace (Alumni), Donateurs, Banner Video via a protected dashboard.

## Brand personality & voice

- French-language UI throughout.
- Premium, production-quality feel — not cookie-cutter.
- Educational, trustworthy, community-oriented.
- Assistant responds in French when user writes in French.

## Visual design & UX direction

- Palette: vivid purple (top bar, buttons, gradients, active links), petrol blue (nav/header background), white text/links; magenta used as high-contrast accent for special CTAs.
- Typography: Poppins (headings) + Inter (body); 8px spacing system.
- Header: purple top contact bar (contact info + social links), petrol blue main nav with white logo/links, responsive mobile menu. Nav order ends with FAQ followed by a visually distinct LMS button (magenta, icon, differs from standard links) in both desktop and mobile menus; opens in a new tab.
- Footer uses official logo image (same as header), no text/monogram mark; no tagline.
- Home banner: video-only hero — all overlay text intentionally removed. Video fills a fixed responsive-height container (420px mobile / 520px tablet / 640px desktop) using `object-cover` to prevent overflow/horizontal scroll.
- Motion: animated gradients, hover animations, fade-in transitions; image cards use subtle zoom-on-hover.
- Components: Button (Slot/asChild), Card, Badge, Input, Accordion, Logo, Header, Footer, reusable admin form component; admin form supports image upload with preview.
- lucide-react icons; `@/` path alias for `src/` imports (per `.bolt/prompt`).

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind + Supabase; 10+ pages with React Router incl. 404.
- Font `@import` moved to HTML head to fix CSS import-ordering warning.
- Supabase schema live: tables for formations (incl. `image_url`), evenements, partenaires, marketplace/alumni, donateurs (incl. donation levels), banner videos; seeded from previous hardcoded data.
- Auth: Supabase Auth; admin access via email whitelist table. "Admin" link in footer (Support column). First-time password setup on login page (min 6 chars, confirmation, auto-login); signup gated by whitelist — no open registration. No password values stored in code or memory.
- RLS: public read, write restricted to whitelisted admin accounts.
- Supabase Storage: single public-read/admin-write bucket. `banner-videos/` for hero video (MP4/WebM, ~100 MB max, enable/disable with storage cleanup). `courses/` for formation images (JPG/PNG/WebP, 5 Mo max): upload on create, replace on edit (old file auto-deleted), removed on delete; image preview in admin form and admin list.
- Public pages (Formations, Evenements, Partenaires, Marketplace, Donateur) and home "Formations populaires" read from database; shared data-fetch utility. Formation photos shown on public cards and home; gradient fallback when no image.
- LMS is an external link (`https://eductaionh3e.com`) styled as a standalone CTA, intentionally unlike other nav items.
- No extra UI/icon packages beyond defaults.

## Open questions & assumptions

- Admin must complete first-time password setup via the login page; auto-created account confirmation pending user feedback.
- LMS URL spelling as provided (`eductaionh3e.com` — likely typo for "educationh3e.com") to confirm with user.
- Marketplace cart persistence and checkout flow not specified.
- Contact form still front-end only; needs backend for message storage.
- Donation payment integration (provider, currency) not chosen.
- Bibliotheque page still uses static data — not yet wired to database or admin dashboard.
- Exact hex values for purple/petrol-blue/magenta may need formal Tailwind config definition.
- Confirm banner video-only hero is final direction; video playback behavior (autoplay/loop/muted) to verify.
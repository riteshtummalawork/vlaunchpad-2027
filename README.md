# V-LaunchPad 2027 — 6th Edition Official Website

Official static web platform for **V-LaunchPad 2027 — 6th Edition**, the national-level entrepreneurship and startup pitching summit hosted by **VIT-AP University** (VIT-AP School of Business & IIEC).

---

## Tech Stack

- **React 19 + TypeScript**
- **Vite 6** (route-based code splitting & manual vendor chunking)
- **Tailwind CSS v4** + Centralised CSS Custom Properties (`src/styles/tokens.css`)
- **React Router v7** (clean static-hosting-compatible routes)
- **Three.js / React Three Fiber** (`LaunchExperience3D` with WebGL & reduced-motion SVG fallbacks)
- **GSAP** & **Framer Motion** (accessible, `prefers-reduced-motion`-safe motion)
- **Lucide React** icons

---

## Development & Build Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

Run the Playwright automated responsive & route QA audit after building:

```bash
npm run test:qa
```

---

## Updating Content Without Editing Components

All event content, dates, registration links, team members, speakers, sponsors, and media paths live in `src/data/`:

| File | Purpose |
| --- | --- |
| `src/data/event.ts` | Event title, `eventDateISO` (drives countdown or `Coming Soon`), venue, visibility toggles, verified stats |
| `src/data/links.ts` | External registration URL & `isOpen` flag, official emails, social channels, official logo paths |
| `src/data/navigation.ts` | Top navigation dropdowns and footer columns |
| `src/data/competition.ts` | 6-stage startup journey, 5 venture tracks, eligibility, rules, and judging criteria |
| `src/data/schedule.ts` | Milestone dates and Summit Day agenda |
| `src/data/speakers.ts` | Keynote speakers, jury panel, and mentors |
| `src/data/sponsors.ts` | Sponsor categories and partner logos |
| `src/data/team.ts` | Leadership, faculty coordinators, and student committees |
| `src/data/previousEditions.ts` | Editions 1–5 history, verified stats, posters, winners, and 2027 highlight |
| `src/data/gallery.ts` | Edition & category filterable gallery items (images & videos) |
| `src/data/faqs.ts` | Categorised FAQ entries |

### Adding Official Assets

Drop high-resolution official logos, posters, and photographs into `public/assets/` following `public/assets/ASSETS_README.md`. Never recolour, crop, or distort official VIT-AP, VSB, IIEC, or sponsor logos.

---

## Static Hosting & Deployment Guide

Run `npm run build` to generate the production `dist/` directory.

### 1. Vercel
- Connect the repository or upload via `vercel --prod`.
- Build command: `npm run build` | Output directory: `dist`.
- SPA routing and security headers are pre-configured in `vercel.json`.

### 2. Netlify
- Build command: `npm run build` | Publish directory: `dist`.
- SPA rewrites and security headers are pre-configured in `netlify.toml` and `public/_redirects`.

### 3. Cloudflare Pages
- Build command: `npm run build` | Output directory: `dist`.
- `public/_redirects` automatically configures SPA routing (`/* /index.html 200`).

### 4. GoDaddy Shared Hosting (cPanel / Apache)
1. Run `npm run build`.
2. Upload the **contents** of `dist/` (including the hidden `.htaccess` file) into `public_html/` via cPanel File Manager or SFTP.
3. Ensure "Show Hidden Files" is enabled in cPanel so `.htaccess` is present; it handles direct-URL routing (`mod_rewrite`) and security headers.

### 5. GitHub Pages
- Deploy the contents of `dist/` to the `gh-pages` branch (or via GitHub Actions).
- `public/404.html` + the inline restore script in `index.html` ensure direct links to sub-routes work cleanly on GitHub Pages.
- If deploying under a subpath (e.g., `/repo-name/`), set `base: '/repo-name/'` in `vite.config.ts` and `pathSegmentsToKeep = 1` in `public/404.html`.

### 6. AWS Hosting (S3 + CloudFront or AWS Amplify) & Domain Migration
When migrating to AWS and the official university domain (e.g. `https://vlaunchpad.vitap.ac.in`):
1. **Build Variables**: Set `VITE_SITE_URL`, `VITE_SUPABASE_URL`, and `VITE_SUPABASE_PUBLISHABLE_KEY`, then run `npm run build` to output `dist/`.
2. **SPA Routing on AWS**:
   - **AWS Amplify**: Add a single rewrite rule (`</^[^.]+$|\.(?!(css|gif|ico|jpg|jpeg|js|png|svg|txt|webp|woff2?|xml|json)$)([^.]+$)/>` -> `/index.html` `200 Rewrite`).
   - **S3 + CloudFront**: Configure CloudFront **Custom Error Responses** for `403` and `404` -> `/index.html` with HTTP status `200` (or set S3 Static Website Error Document to `404.html`, which restores SPA paths automatically).
3. **Domain Metadata**: Update canonical/Open Graph URLs in `index.html`, `public/sitemap.xml`, `public/robots.txt`, and `public/CNAME` (remove `CNAME` outside GitHub Pages).
4. **Auth Allowlists (Critical for Login & Google OAuth)**:
   - **Supabase Dashboard (`Authentication -> URL Configuration`)**: Update **Site URL** and add `https://<your-domain>/**` to **Redirect URLs**.
   - **Google Cloud Console (`Credentials -> OAuth 2.0 Client`)**: Add `https://<your-domain>` to **Authorized JavaScript origins** (keep `https://avpornwqeiqufiyaynhe.supabase.co/auth/v1/callback` in Redirect URIs).

### Connecting the Official Domain (`vlaunchpad.in`)
1. Point the apex `@` A record (or ALIAS/ANAME) and `www` CNAME record at your chosen host's DNS targets (Netlify, Vercel, Cloudflare Pages, or GoDaddy hosting IP).
2. Enable automatic TLS/SSL (HTTPS) and set `https://vlaunchpad.in` as the primary canonical domain.

---

## Team Workflow & Branch Protection

- **Protected `main` Branch**: Contributors work on feature branches (e.g. `feat/sponsors-update`) and open Pull Requests into `main`.
- **Automatic Conflict & Build Checks**: `.github/workflows/pr-check.yml` checks every pushed branch for merge conflicts against `main` and runs `npm run lint` + `npm run build` on Pull Requests.
- **Owner Review**: `.github/CODEOWNERS` assigns `@riteshtummalawork` automatically as required reviewer before any change merges into `main` and triggers live deployment.

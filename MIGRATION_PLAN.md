# GEBOR.net Migration: Joomla → Astro Static Site

## Context
gebor.net is a Bulgarian construction company website (est. 1992), built on Joomla CMS around 2013. The site has ~10 pages in 3 languages (BG, DE, EN) and is rarely updated. Goal: migrate to a modern, fully static site hosted free on GitHub Pages + Cloudflare — matching the user's existing dimbrox.com setup.

## Tech Stack
- **SSG:** Astro (chosen by user)
- **Styling:** Tailwind CSS — navy/amber corporate palette, Inter + Montserrat fonts
- **i18n:** Astro built-in i18n routing (`/bg/`, `/de/`, `/en/`, `prefixDefaultLocale: true`)
- **Contact form:** Web3Forms (free, no backend needed, HTML form POST)
- **Hero slider:** Swiper (~40KB, `client:load` island on home page only)
- **Gallery lightbox:** GLightbox (~10KB, `client:visible` on gallery only)
- **Hosting:** GitHub Pages via GitHub Actions + Cloudflare DNS/CDN
- **No backend, no database, no CMS**

## Implementation Phases

### Phase 1: Project Scaffolding
1. `npm create astro@latest -- --template minimal`
2. Add integrations: `@astrojs/tailwind`, `@astrojs/sitemap`, `swiper`, `glightbox`
3. Configure `astro.config.mjs`: site URL, i18n (bg default, de, en), tailwind, sitemap, `output: static`
4. Configure Tailwind: color palette, fonts
5. Create `BaseLayout.astro` with dynamic `lang`, Google Fonts, SEO head

### Phase 2: i18n System
1. UI translation files: `src/i18n/{bg,de,en}.json` — nav labels, footer text, form labels
2. Route map: `src/i18n/routes.ts` — single source of truth for all URLs (preserving Joomla slugs for SEO)
3. Utilities: `src/utils/i18n.ts` — `getLocaleFromUrl()`, `t()`, `getLocalizedUrl()`, `getAlternateUrls()`
4. `LanguageSwitcher.astro` — BG | DE | EN links using route map

### Phase 3: Shared Components
- `Header.astro` — logo, primary nav (5 items), secondary nav (5 items), mobile hamburger, language switcher
- `Footer.astro` — copyright, Facebook + LinkedIn (drop defunct Google+), quick nav, contact summary
- `SEO.astro` — title, meta, OG tags, hreflang, canonical, JSON-LD (LocalBusiness)
- `HeroSlider.astro` — Swiper with fade, autoplay
- `ContactForm.astro` — Web3Forms POST, honeypot spam protection
- `GoogleMap.astro` — lazy iframe embed
- `Gallery.astro` — CSS grid + GLightbox
- `ProjectCard.astro`, `TeamMember.astro`

### Phase 4: Content Migration
1. User exports content from Joomla admin panel
2. Convert to Markdown (prose pages) + JSON (team, references, equipment, gallery metadata)
3. Download images from Joomla, organize into `public/images/` subdirectories
4. ~15 Markdown files (5 prose pages × 3 langs) + 9 JSON files + 1 gallery JSON

### Phase 5: Page Implementation
- **Page templates** in `src/components/pages/` — 10 templates (Home, About, Services, Portfolio, Construction, Team, References, Equipment, Gallery, Contact) with `locale` prop
- **30 thin page wrappers** in `src/pages/{bg,de,en}/` — each ~5 lines importing the template
- Root `index.astro` — redirect to `/bg/` (with optional `navigator.language` detection)
- `404.astro` — styled error page

### Phase 6: SEO & Performance
- `@astrojs/sitemap` auto-generates sitemap
- Hreflang on all pages + `x-default` → `/bg/`
- JSON-LD: LocalBusiness, BreadcrumbList, Organization
- `robots.txt` with sitemap URL
- Astro `<Image>` for WebP/srcset, lazy loading throughout
- Target: Lighthouse 90+ across the board

### Phase 7: Deployment
- GitHub Actions workflow: build on push to `main`, deploy to GitHub Pages
- `public/CNAME` with `gebor.net`
- Cloudflare: CNAME → `<username>.github.io`, proxy on, SSL Full (strict)

### Phase 8: Testing & Launch
- All 30 pages render correctly
- Language switcher works across all pages
- Contact form submits via Web3Forms
- Gallery lightbox + hero slider functional
- Mobile responsive
- All images load, Google Map displays
- Hreflang/meta/sitemap correct
- SSL verified after DNS cutover

## URL Route Map (preserving Joomla slugs for SEO)

| Page | BG | DE | EN |
|------|-----|-----|-----|
| Home | `/bg/` | `/de/` | `/en/` |
| About | `/bg/za-drujestvoto` | `/de/ueber-uns` | `/en/about-us` |
| Services | `/bg/consult` | `/de/beratung` | `/en/services` |
| Portfolio | `/bg/portfolio` | `/de/portfolio-de` | `/en/portfolio-en` |
| Construction | `/bg/ustoichivo-razvitie` | `/de/nachhaltige-entwicklung` | `/en/sustainable-development` |
| Team | `/bg/ekip` | `/de/mitarbeiter` | `/en/team` |
| References | `/bg/referencii` | `/de/referenzen` | `/en/references` |
| Equipment | `/bg/mechanizaciq` | `/de/ausruestung` | `/en/equipment` |
| Gallery | `/bg/gallery` | `/de/bildgalerie` | `/en/gallery` |
| Contact | `/bg/kontakt-bg` | `/de/kontakt-de` | `/en/contact` |

## Key Files
- `astro.config.mjs` — i18n routing, integrations, site URL
- `src/i18n/routes.ts` — URL route map (single source of truth)
- `src/layouts/BaseLayout.astro` — HTML shell, lang attr, SEO, header/footer
- `src/utils/i18n.ts` — translation + URL utilities
- `.github/workflows/deploy.yml` — CI/CD pipeline

## Verification
1. `npm run dev` — test all 30 pages locally, check language switcher
2. `npm run build && npm run preview` — verify static output
3. Submit test contact form via Web3Forms
4. Run Lighthouse on key pages (home, gallery, contact)
5. After deploy: verify HTTPS, CNAME, DNS resolution, all pages live

# Rising Tide Timber Frames — Website

Built on the **beacon-base-astro-template**, upgraded 2026-12-09 to Astro 7 + Tailwind CSS 4.3 + MDX. Deploys to Netlify (moved off GitHub Pages).

## Project context (read first)

- **Family favor build** for Sean's relative, owner of a timber frame shop in Reading, PA. Not a Beacon Local client sale: no SOW or pitch framing. Build standards are the same as client sites.
- **Never invent facts.** No made-up testimonials, prices, timelines, credentials, counts or claims. The March 2026 draft had placeholder copy; anything not confirmed by the owner is listed in `TODO.md` under "Confirm with the owner". Mark gaps as pending instead of filling them.
- **Content direction** is in `content-plan.md`: competitor grades, where to beat them (hand-cut proof, installed prices, project case studies, Berks permit facts, excuse-first FAQ, named people and real dates), and the owner interview questions. Background audit: `c:\sourceeacon-workspace\outreach\consultsising-tide-timber-frames.md`.
- **Writing rules** (from Sean's global instructions): no em dashes; no generic or hype copy; test every sentence with "could a competitor paste this unchanged?"
- **Live site** risingtidetimberframes.com is still the old WordPress site until the DNS cutover (see `TODO.md` Launch).

## Workflow

- Netlify project `rising-tide-timber` (team Riverstone). `master` deploys production; `staging` deploys to https://staging--rising-tide-timber.netlify.app.
- Make changes on `staging`, have them reviewed there, then merge to `master` to go live.
- Staging is noindex automatically: `SEOHead.astro` turns on noindex when Netlify's `CONTEXT` is `branch-deploy` or `deploy-preview`. Never change that default to opt-out.
- `public/_redirects` sends the bare `rising-tide-timber.netlify.app` to the domain. If the Netlify project is ever renamed, update that line.
- Commit when asked. Don't push commits that don't change the site (TODO, notes, docs); they go out with the next real change.
- **Astro is pinned `~7.3.8` on purpose.** Astro 7.4.x requires rolldown 1.3.4, whose Windows arm64 binary is blocked by Smart App Control on Sean's laptop. Don't bump Astro or work around the block; there's a TODO to retry later. If `npm install` leaves a broken rolldown binding, delete `node_modules` and `package-lock.json` and reinstall.
- Netlify builds on Node 22 (`netlify.toml`).

## Quick Start
```bash
npm install
npm run dev      # Dev server
npm run build    # Production build
npm run preview  # Preview production build
```

## Architecture
- **Astro 7** (pinned `~7.3.8`; see TODO for why not 7.4) — Static site generator, no SSR. Node >= 22.12
- **Tailwind CSS 4** — via `@tailwindcss/vite` plugin, configured in `@theme` block in `global.css`
- **MDX** — for blog posts
- **Sitemap** — auto-generated

## Key Files
| File | Purpose |
|------|---------|
| `src/config/site.ts` | **Single source of truth** — all business data, services, FAQ, testimonials, navigation |
| `src/styles/global.css` | Brand colors/fonts in `@theme` block, all component classes |
| `src/layouts/BaseLayout.astro` | Master layout — SEO, breadcrumbs, header/footer |
| `src/components/seo/JsonLd.astro` | Schema.org structured data (HomeAndConstructionBusiness) |
| `src/components/seo/SEOHead.astro` | Meta tags, OG, fonts (Playfair Display + Source Sans 3) |
| `astro.config.mjs` | Site URL, integrations |

## Pages
- `/` — Homepage (hero, trust bar, about, services, why us, process, testimonials, areas, FAQ, CTA)
- `/about/` — Company story, mission, differentiators
- `/services/` — Services overview with process and wood species
- `/services/timber-frame-residences/` — Custom homes
- `/services/roof-trusses/` — Truss types and styles
- `/services/barns/` — Barn types and heritage
- `/services/pavilions/` — Outdoor structures
- `/portfolio/` — Project gallery with category filtering
- `/contact/` — Contact form (Netlify Forms) + info panel
- `/areas-served/` — Service area details
- `/blog/` — Blog listing + individual posts
- `/404.astro` — 404 page

## Editing Content
1. **Business data** → Edit `src/config/site.ts`
2. **Colors/fonts** → Edit `@theme` in `src/styles/global.css` + font imports in `SEOHead.astro`
3. **Blog posts** → Add `.md`/`.mdx` files to `src/content/blog/`
4. **Pages** → Edit files in `src/pages/`

## Deployment
Configured for **Netlify** (static hosting). See `netlify.toml`.

## Brand
- **Primary**: `#8B6914` (warm timber gold)
- **Accent**: `#2C4A3E` (forest green)
- **Dark**: `#1C1C1C` (charcoal)
- **Fonts**: Playfair Display (headings), Source Sans 3 (body)

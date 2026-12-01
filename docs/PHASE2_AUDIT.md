# Phase 2 — Production Readiness Audit

**Project:** Adhavan T S B portfolio  
**Date:** 1 December 2026  
**Scope:** Preserve the Phase 1 visual identity while auditing responsiveness, interactions, performance, fallbacks, SEO and deployment readiness.

The homepage design, 3D artwork and content structure are unchanged. Phase 2 work was limited to delivery quality: smaller responsive images, self-hosted fonts, reduced 3D geometry, accessibility fixes, metadata, and verification.

## 1. Result summary

- Production build passes with no TypeScript or runtime errors.
- All functional checks pass on desktop, tablet and mobile.
- No page-level horizontal overflow at 1440, 834 or 390px.
- Reduced-motion, no-WebGL and low-core devices receive the static SVG poster.
- No console errors were recorded during QA.
- All internal anchors resolve; no `href="#"` dead links.
- LCP improved from **4,296ms to 2,856ms** in the local headless Chrome run after self-hosting fonts.
- Remaining work is content/domain related: placeholder contact details, sample project/role copy, canonical URLs and license confirmation. See [Placeholders](#9-placeholders-to-replace).

## 2. Build and bundle

`npm run build` runs `tsc --noEmit && vite build`.

| Output | Raw | Gzip |
| --- | ---: | ---: |
| `dist/index.html` | 3.59 kB | 1.04 kB |
| `dist/assets/index-*.css` | 27.27 kB | 6.98 kB |
| `dist/assets/index-*.js` | 333.79 kB | 109.64 kB |
| `dist/assets/OrbScene-*.js` (lazy) | 929.29 kB | 245.23 kB |

- Vite reports one warning: the lazy `OrbScene` chunk is larger than 500 kB. This is expected because it contains Three.js and the R3F renderer. It is not part of the initial bundle and only loads on capable desktop devices.
- No other build warnings. No `.env` file or secrets are required.
- The geometry reductions below lowered GPU work but did not materially change the bundle size; the Three.js runtime dominates that chunk.

## 3. Performance audit

Measured on a production preview (`vite preview`) in headless Chrome via Playwright at 1440×1000. These are local lab numbers, not field data, and vary between runs.

| Metric | Result |
| --- | ---: |
| DOMContentLoaded | 314ms |
| Load | 316ms |
| LCP | 2,856ms |
| LCP element | `P.hero-eyebrow` |
| CLS | 0 |
| Long tasks | 6, totaling 3,997ms |
| Document transfer | 1,344 B |
| Styles + fonts + hero image | 459,328 B across 4 requests |
| JavaScript | 352,398 B across 2 requests |
| Lazy orb chunk | 243,502 B, requested at 2,036ms, 274ms duration |

Largest requests:

| Resource | Transfer | Start | Duration |
| --- | ---: | ---: | ---: |
| `mountain-lake-bg.jpg` (2400w) | 365,602 B | 54ms | 93ms |
| `OrbScene-*.js` | 243,502 B | 2,036ms | 274ms |
| Main JS | 108,896 B | 54ms | 146ms |
| `inter-latin.woff2` | 48,556 B | 54ms | 59ms |
| `cormorant-garamond-latin.woff2` | 37,940 B | 53ms | 46ms |
| CSS | 7,230 B | 54ms | 75ms |

### Optimisations applied

- Self-hosted Cormorant Garamond and Inter Latin variable fonts; preloaded both; removed the Google Fonts CSS and preconnects.
- Added a 1200×750 mobile background (63,449 B) and kept the 2400×1500 desktop image (365,302 B). The hero now uses `<img srcSet sizes>` with media-specific preloads.
- Kept `OrbScene` as a separate lazy chunk behind `React.lazy` + `Suspense`.
- Reduced sphere segments from 96 to 64, inner sphere 32 to 24, orbit tori 220 to 128, beam cylinder 40 to 32, platform cylinders 72 to 56, platform tori 180 to 128.
- Capped device pixel ratio at 1.5 (was 1.6) and disabled the stencil buffer.
- Released the WebGL probe context after capability detection.
- The scene pauses when offscreen or when the tab is hidden.

### LCP trade-off

The LCP element is the hero eyebrow, which is part of the GSAP opacity entrance. Self-hosting and preloading the fonts removed the external font request and cut the measured LCP by about one third. Pushing LCP lower would mean removing the opacity animation from the first text block or using `font-display: optional`; both change the approved visual behaviour, so they were not applied. The 3D scene is not on the critical path.

## 4. Responsive and fallback matrix

| Viewport | Document width | Height | Live canvas | Poster | Hero image | Mobile toggle |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| Desktop 1440×1000 | 1440 | 5,340 | 1 | 0 | 2400w | hidden |
| Tablet 834×1112 | 834 | 6,318 | 0 | 1 | 1200w | visible |
| Mobile 390×844 | 390 | 6,427 | 0 | 1 | 1200w | visible |

- `scrollWidth === clientWidth` at every tested width. There is no page-level horizontal overflow.
- The naive child-element overflow audit flags `.hero-bg` because of its 1.02 decorative scale; `.hero` clips it. It also flags feature cards inside the intentional horizontal card scroller.
- Tablet and mobile use the static SVG orb because the live scene requires a viewport of at least 860px.
- The mobile card row scrolls horizontally with snap points and a visible next card.

Fallback checks:

| Condition | Canvas | Poster | Notes |
| --- | ---: | ---: | --- |
| `prefers-reduced-motion: reduce` | 0 | 1 | 17/17 reveal elements visible immediately |
| WebGL unavailable | 0 | 1 | Capability probe returns poster |
| `hardwareConcurrency: 2` | 0 | 1 | Low-core heuristic returns poster |

## 5. Functional test matrix

| Area | Check | Result |
| --- | --- | --- |
| Anchors | 6 nav links, 5 feature cards, hero CTAs, footer back-to-top | Pass — 0 dead anchors, 0 missing targets |
| Nav active state | About click | Pass — About active, section top 92px |
| Hero CTA | Enter AI Lab | Pass — AI Lab active, section top 92px |
| Nav active state | Scroll to page bottom | Pass — Contact active |
| AI Lab | Select second workflow and run | Pass — Complete, 3/3 steps, output text, 4 simulated labels |
| Project modal | Open first case study | Pass — native dialog, `aria-labelledby` and `aria-describedby` present |
| Project modal | Escape | Pass — closes and returns focus to the opening button |
| Contact | Email, GitHub, LinkedIn, resume | Pass — mailto and links present; external links use `noopener noreferrer` and new-tab labels |
| Mobile drawer | Open, inspect links, choose Projects | Pass — 7 links, `aria-expanded` toggles, drawer closes, section top 92px |
| Reduced motion | Load with reduced motion | Pass — no canvas, poster shown, content visible |
| WebGL off | Load with WebGL blocked | Pass — poster shown |
| Low-core device | Load with 2 logical cores | Pass — poster shown |
| Console | Desktop, tablet, mobile, fallback runs | Pass — 0 errors |

## 6. SEO, metadata and sharing

- Title, description, author, robots, Open Graph and Twitter tags are in `index.html`.
- Social image: `public/images/og-image.jpg`, 1200×630, JPEG, 74,004 B, generated from the credited photo and original vector/procedural elements.
- JSON-LD `Person` includes name, job title, description and Chennai/IN address.
- `public/site.webmanifest` provides name, standalone display, theme colours and 192/512 icons.
- `public/robots.txt` allows indexing.
- Favicon: SVG plus 32px PNG and 180px Apple touch icon.
- **Pending:** `canonical`, `og:url` and absolute `og:image`/`twitter:image` URLs. These need the final domain and cannot be invented locally.

## 7. Accessibility review

Fixed in Phase 2:

- Nav links use `aria-current="location"` for the current section.
- Escape closes the mobile drawer and returns focus to the toggle.
- Resizing above the mobile breakpoint closes the drawer.
- AI Lab workflow group has an accessible name; console exposes `aria-busy`; output is an atomic polite live region.
- Project dialog is described by its overview; external links have descriptive labels.
- Social and resume links use `noopener noreferrer` and state that they open in a new tab.
- Project open buttons name the project in their accessible label.

Existing: skip link, semantic section headings, visible focus rings, keyboard-operable cards, native dialog focus handling, reduced-motion support.

Not performed: a manual screen-reader pass or a full WCAG audit. The mobile drawer does not lock background scroll; this is a minor UX limitation, not a blocker.

## 8. Vercel deployment

1. Push the project to GitHub, GitLab or Bitbucket.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`. Install command: `npm install`. Node.js 20 or newer.
4. No environment variables are required.
5. Deploy. The site is a single page with in-page anchors, so no SPA rewrite rule is needed.
6. After the first deploy, replace the relative social image with the live URL in `index.html`:
   - `og:image` and `twitter:image`: `https://your-domain/images/og-image.jpg`
   - add `<link rel="canonical" href="https://your-domain/">`
   - add `<meta property="og:url" content="https://your-domain/">`
   - optionally add `url` to the JSON-LD `Person`
7. Redeploy and verify `/images/og-image.jpg`, `/site.webmanifest`, `/robots.txt` and the favicon on the live domain.
8. Test the share card with a social preview debugger before announcing the site.

## 9. Placeholders to replace

| Placeholder | Location | Action |
| --- | --- | --- |
| `adhavan@example.com` | `src/data/portfolio.ts` → `profile.email`; contact and mailto links | Replace with the real address |
| `https://github.com/` | `profile.socials` | Replace with the real profile URL |
| `https://www.linkedin.com/` | `profile.socials` | Replace with the real profile URL |
| `adhavan-resume-placeholder.pdf` | `public/files/`; `profile.resumeUrl` | Replace the PDF and update the URL if renamed |
| Four sample projects | `src/data/portfolio.ts` → `projects` | Replace with verified projects; add real URLs or leave empty to hide the link |
| Two sample roles | `src/data/portfolio.ts` → `experience` | Replace with verified roles and dates |
| Relative `og:image` / missing canonical | `index.html` | Set absolute production URLs and `canonical`/`og:url` |
| Photo license | `ASSET_CREDITS.md` | Reconfirm the Unsplash License for the intended commercial use |
| Social preview image | `public/images/og-image.jpg` | Regenerate with `npm run social-assets` after final copy is in place |

The name, role, location, headline, availability and about copy come from the supplied reference/kit. Confirm they are accurate before publishing. No metrics, employers, awards, testimonials or client logos are claimed.

## 10. Phase 2 files changed

- `index.html` — SEO, manifest, icon links, font and responsive-image preloads, JSON-LD.
- `src/components/Hero.tsx` — responsive `<img>` background with `srcSet`.
- `src/components/OrbScene.tsx` — reduced geometry, DPR cap, stencil off.
- `src/lib/motion.ts` — WebGL probe context release.
- `src/components/Navbar.tsx` — `aria-current`, Escape focus return, resize close.
- `src/components/AILab.tsx` — group label, busy state, atomic live output.
- `src/components/ProjectModal.tsx` — described-by, safe external link.
- `src/components/Projects.tsx` — descriptive open-button labels.
- `src/components/Contact.tsx`, `src/components/Experience.tsx` — safe external links and labels.
- `src/styles/global.css` — self-hosted `@font-face` declarations; existing visual tokens unchanged.
- `package.json` — `social-assets` and `qa` scripts.
- New: `public/fonts/`, `public/icons/`, `public/images/mountain-lake-bg-1200.jpg`, `public/images/og-image.jpg`, `public/site.webmanifest`, `public/robots.txt`.
- New scripts: `scripts/generate-social-assets.mjs`, `scripts/phase2-qa.mjs`.
- Docs: `README.md`, `ASSET_CREDITS.md`, `docs/PHASE2_AUDIT.md`, `docs/phase2-qa.json`.

## 11. Verification commands

```bash
npm install
npm run build
npm run preview
npm run qa
npm run screenshots
```

`npm run qa` expects the production preview at `http://localhost:4173`. `npm run screenshots` defaults to the dev server at `http://localhost:5173`; set `BASE_URL=http://localhost:4173` to capture the production build instead.

## 12. Known limitations

- Performance numbers are from local headless Chrome, not Lighthouse field data or a throttled mobile profile.
- The live 3D scene has not been profiled on a physical low-end phone; the capability heuristic and poster fallback are the mitigation.
- The `OrbScene` chunk warning is expected and accepted because the artwork is intentionally Three.js-based.
- LCP is still around 2.9s locally; lowering it further would require changing the approved entrance animation or font-display behaviour.
- Canonical/social URLs await a real domain.
- No manual screen-reader or cross-browser device-lab pass was performed.

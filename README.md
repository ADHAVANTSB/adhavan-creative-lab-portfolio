# Adhavan T S B — AI Engineer Portfolio

A responsive portfolio built from the supplied reference: a cinematic mountain-lake hero, a procedurally rendered energy orb inside a faceted polyhedron, five glass section cards, case-study modals and a simulated AI Lab.

![Desktop homepage](screenshots/desktop-home.png)

![Mobile homepage](screenshots/mobile-home.png)

The production-readiness audit, measured performance results and functional test matrix are in [`docs/PHASE2_AUDIT.md`](docs/PHASE2_AUDIT.md).

## Stack

- React 19 + TypeScript + Vite
- Three.js + `@react-three/fiber` for the hero orb
- GSAP for the hero entrance
- Lucide React for line icons
- Self-hosted Cormorant Garamond and Inter variable fonts
- Plain CSS with design tokens in `src/styles/global.css`

## Run locally

Requirements: Node.js 20+ and npm. Tested with Node 22.

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. If that port is busy, run `npx vite --port 5174`.

Production build and local preview:

```bash
npm run build
npm run preview
```

`npm run build` runs the TypeScript check first, then Vite. Output goes to `dist/`.

## Editing content

All editable copy lives in one file: `src/data/portfolio.ts`.

| Key | What it controls |
| --- | --- |
| `profile` | Name, role, headline, location, email, availability, resume URL and social links |
| `navigation` | Top-nav labels and section targets. Targets must match the section IDs in the components |
| `featureCards` | The five glass cards at the bottom of the hero |
| `about` | About heading, narrative paragraphs and focus areas |
| `lab` | AI Lab heading, disclaimer and simulated workflows |
| `projectsSection`, `projects` | Project grid copy and case-study content |
| `skills` | Skill chips in the About panel |
| `experienceSection`, `experience` | Timeline heading and sample roles |
| `contact` | Contact heading and blurb |
| `disclaimer` | Footer placeholder notice |

The current projects, roles and descriptions are deliberately marked as samples. Replace them with verified work before publishing. Do not add metrics, employers, awards or testimonials you cannot support.

### Social, email and resume links

- Email: `profile.email` (used for the `mailto:` links).
- Social links: `profile.socials` — each entry has `label`, `url` and `icon` (`github` or `linkedin`).
- Resume: `profile.resumeUrl`, currently `/files/adhavan-resume-placeholder.pdf`.
- Replace the placeholder PDF at `public/files/adhavan-resume-placeholder.pdf`, or point `resumeUrl` at a hosted PDF.

Lucide does not ship brand icons in the installed version, so GitHub and LinkedIn are represented by neutral line icons (`Code2` and `BriefcaseBusiness`) in `src/components/Contact.tsx`. If you add another social network, extend `SocialIcon` and the icon map there.

### Replacing the background photo

1. Replace `public/images/mountain-lake-bg.jpg` (2400px wide) and its 1200px mobile variant `public/images/mountain-lake-bg-1200.jpg`.
2. Keep the filenames so the preloads in `index.html`, the `srcSet` in `src/components/Hero.tsx` and the CSS continue to work. If you rename them, update all three places.
3. The hero background is `.hero-bg` in `src/styles/global.css`; the navy overlay and gradients are `.hero-overlay`.
4. Update `ASSET_CREDITS.md` with the new author, source page, direct URL and license.
5. Re-run `npm run social-assets` if you want the social preview to use the new photo.

The supplied photo is a real Unsplash landscape, not AI-generated artwork. See `ASSET_CREDITS.md`.

### 3D orb and fallback

- `src/components/OrbScene.tsx` builds the sphere, faceted shell, orbit rings, particles, beam and platform with Three.js geometry and shaders. It is lazy-loaded.
- `src/components/OrbPoster.tsx` is the static SVG fallback.
- `src/lib/motion.ts` chooses the live scene only when the visitor has no reduced-motion preference, the viewport is at least 860px wide, the device reports at least 4 logical cores and WebGL is available. Everyone else gets the poster.
- The scene pauses when it is offscreen or the tab is hidden.

To change the orb colours, edit the shader strings and light colours in `OrbScene.tsx`. To change the fallback, edit the gradients and geometry in `OrbPoster.tsx`.

## SEO and metadata

- Page title, description, Open Graph, Twitter and JSON-LD Person metadata: `index.html`.
- Open Graph image: `public/images/og-image.jpg` (1200×630). Regenerate it after changing the name, headline, photo or contact details with `npm run social-assets`.
- Favicon: `public/favicon.svg`, with PNG fallbacks in `public/icons/` and a web app manifest at `public/site.webmanifest`.
- After deploying, set `og:image` and `twitter:image` to absolute URLs on your domain, and add `canonical`/`og:url` if you want them. Relative image paths are only reliable in local previews.

## Deployment

No environment variables or API keys are required.

### Vercel

1. Push the project to a Git repository.
2. Import the repository in Vercel.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy.

### Netlify

1. Push the project to a Git repository, or run the CLI from this folder.
2. Build command: `npm run build`. Publish directory: `dist`.
3. CLI option: `npx netlify deploy --prod --dir=dist`.

Both hosts serve the site as a static single page; the nav uses in-page anchors, so no rewrite rules are needed.

## Screenshots

The images above are generated from the running site:

```bash
npm run dev
npm run screenshots
```

`scripts/capture.mjs` uses the local Chrome installation and writes `screenshots/desktop-home.png` (1440×1000) and `screenshots/mobile-home.png` (390×844). Set `CHROME_PATH` if Chrome is installed elsewhere, or `BASE_URL` if the dev server is not on `http://localhost:5173`.

For the full functional, responsive and performance check, run a production preview and then the QA script:

```bash
npm run build
npm run preview
npm run qa
```

`npm run qa` writes `docs/phase2-qa.json` and updates the desktop, tablet and mobile screenshots. It also runs reduced-motion, no-WebGL and low-core fallback checks.

## Accessibility and performance notes

- Semantic sections and headings, a skip link, visible focus rings and keyboard-operable cards, nav, workflow tabs and project modals.
- The project case study uses the native `<dialog>` element, so Escape and focus handling come from the browser.
- `prefers-reduced-motion` disables the GSAP entrance, the reveal transitions and the live 3D scene.
- The Three.js scene is a separate lazy chunk. The initial page can render and remain usable while it loads, and the poster is shown if it fails.
- Fonts are self-hosted, preloaded and limited to the Latin subset, removing the third-party Google Fonts request.
- The hero background is preloaded, served as 1200px or 2400px depending on viewport, and compressed. The orb is capped at a modest device pixel ratio and uses reduced geometry on all devices.

## Project structure

```text
public/
  favicon.svg
  files/adhavan-resume-placeholder.pdf
  fonts/                    self-hosted Cormorant Garamond and Inter WOFF2
  icons/                    PNG favicon and app icons
  images/mountain-lake-bg.jpg
  images/mountain-lake-bg-1200.jpg
  images/og-image.jpg
  robots.txt
  site.webmanifest
docs/PHASE2_AUDIT.md        performance, functional QA and deployment report
reference/                  supplied reference screenshot
screenshots/                desktop, tablet and mobile captures
scripts/capture.mjs         screenshot helper
scripts/generate-social-assets.mjs  OG image and icon generator
scripts/phase2-qa.mjs       functional, responsive and fallback QA
src/
  components/               Navbar, Hero, OrbScene, FeatureCards, About, AILab, Projects, Experience, Contact, Footer
  data/portfolio.ts         all editable content
  lib/motion.ts             reduced-motion and device capability checks
  styles/global.css         design tokens and responsive layout
  App.tsx
  main.tsx
index.html
package.json
tsconfig.json
vite.config.ts
```

The starter kit folders (`reference/`, `data/`, `docs/`, `assets/`) are retained for provenance. The app reads content from `src/data/portfolio.ts`, not from `data/portfolio.dummy.json`.

## Before publishing

- [ ] Replace `adhavan@example.com`, the generic GitHub/LinkedIn URLs and the placeholder resume.
- [ ] Replace the sample projects, roles and descriptions with verified content.
- [ ] Regenerate `og-image.jpg` after the final content is in place, then set absolute social image URLs and add `canonical`/`og:url`.
- [ ] Confirm the background photo license for your intended use and update `ASSET_CREDITS.md`.
- [ ] Check the site on a real low-end phone; the poster fallback should be used.

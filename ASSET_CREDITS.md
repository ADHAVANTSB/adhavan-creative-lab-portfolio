# Asset credits and usage notes

## Landscape photograph

- **Author:** Takashi Miyazaki
- **Photo:** “A night view of a lake with a mountain in the background” (Lake Kawaguchi, Japan)
- **Photo page:** https://unsplash.com/photos/a-night-view-of-a-lake-with-a-mountain-in-the-background-R6me1o4eWxg
- **Direct image:** https://images.unsplash.com/photo-1673794784636-2e69436d3eee?auto=format&fit=crop&fm=jpg&q=85&w=2400
- **License:** Unsplash License — https://unsplash.com/license
- **Local files:** `public/images/mountain-lake-bg.jpg` (2400px-wide JPEG) and `public/images/mountain-lake-bg-1200.jpg` (1200px mobile variant), downloaded 30 November 2026
- **Modifications:** resized for web, then darkened, slightly desaturated and overlaid with navy gradients in CSS to support the hero text and 3D artwork. The 1200px variant is used on viewports 860px and narrower.

The Unsplash License allows free use, including commercially, without required attribution. Attribution is included here because the photographer deserves it. The license does not allow selling unmodified copies of the photo or using it to build a competing image service. Confirm the current license terms before commercial launch.

## Procedural 3D artwork

The orb, faceted polyhedron, orbit rings, particles, beam, halo and platform in the hero are generated in code with Three.js geometry and GLSL shaders in `src/components/OrbScene.tsx`. The static mobile/reduced-motion fallback in `src/components/OrbPoster.tsx` is an original inline SVG. No AI-generated raster artwork is used.

## Icons

- **Lucide React** — https://lucide.dev/license
- Licensed under the ISC License.
- Brand icons for GitHub and LinkedIn are not included in the installed Lucide version; neutral line icons are used instead. They are decorative and do not imply endorsement.

## Fonts

- **Cormorant Garamond** by Christian Thalmann — SIL Open Font License 1.1. Self-hosted Latin variable font at `public/fonts/cormorant-garamond-latin.woff2` (weights 300–500).
- **Inter** by Rasmus Andersson — SIL Open Font License 1.1. Self-hosted Latin variable font at `public/fonts/inter-latin.woff2` (weights 300–600).
- Both font files were downloaded from Google Fonts on 1 December 2026 and are served locally; the site makes no third-party font request.
- License text: https://openfontlicense.org

## Reference and generated placeholders

- `reference/portfolio-reference-original.png` was supplied by the portfolio owner as a private visual reference. It is not shipped as a production asset.
- `public/images/og-image.jpg` is a generated 1200×630 social preview built from the credited landscape photo, the site’s serif type and an original procedural orb SVG. It is not an AI-generated image. Regenerate it with `npm run social-assets` after changing the content or photo.
- `public/favicon.svg` is an original SVG prism mark created for this project. `public/icons/` contains PNG sizes generated from that mark for the favicon and web app manifest.
- `public/files/adhavan-resume-placeholder.pdf` is a generated one-page placeholder, not a real résumé.
- All names, roles, project descriptions, experience entries and contact details in `src/data/portfolio.ts` are sample content unless replaced by the owner. No real metrics, employers, awards or testimonials are claimed.

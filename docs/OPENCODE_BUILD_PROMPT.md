# OpenCode build brief — faithful recreation of the supplied portfolio reference

You are building a polished, responsive AI Engineer portfolio for a friend. The supplied screenshot is the visual source of truth:
`reference/portfolio-reference-original.png`.

## Non-negotiable visual target
Recreate the reference as closely as possible, not as a generic portfolio:
- Full-viewport cinematic hero with a deep navy/indigo mountain-lake photograph.
- Top navigation: small geometric logo + name on the left; Home, About, AI Lab, Projects, Experience, Contact in the centre/right; rounded Connect button on the far right.
- Left hero copy: small uppercase role eyebrow, large elegant serif name, two-line supporting statement, two pill CTAs ("Enter AI Lab" and "About Me").
- Right/centre hero artwork: a luminous violet-blue energy sphere enclosed in a transparent faceted geometric polyhedron, thin orbital rings, fine star particles and a hovering circular platform. It should look like a carefully art-directed 3D scene, not an AI-generated illustration.
- Bottom row: five evenly sized translucent glass cards (About, AI Lab, Projects, Experience, Contact), each with a simple line icon, short title and concise description.
- Palette: near-black navy, midnight blue, cool indigo, electric cyan highlights, restrained violet glow, white text.
- Subtle thin borders, backdrop blur, restrained bloom, generous negative space. Avoid excessive gradients, noisy neon, oversized UI, and generic dashboard styling.

## Authenticity requirement
Do NOT use AI-generated raster artwork. Use:
1. A real landscape photograph from the image sources listed in `assets/photo-sources/PHOTO_SOURCES.md`.
2. Build the glowing orb/polyhedron/orbit/platform procedurally with Three.js / React Three Fiber geometry, shader materials, points and curves. The visual should be crisp and editable.
3. UI icons should be Lucide SVG icons. Do not use emoji as icons.
4. No fake stock portrait. Use a portrait only if the owner supplies one; otherwise omit it.

## Recommended implementation
- Vite + React + TypeScript.
- Three.js + @react-three/fiber + @react-three/drei for the central 3D artwork.
- GSAP for a restrained entrance sequence and section transitions; CSS for hover/focus states.
- CSS Modules or plain modular CSS with design tokens. Avoid adding a heavy UI kit.
- Lucide React icons.
- Use the dummy content from `data/portfolio.dummy.json`; all text must be data-driven so replacing dummy data is easy.

## Required interactions
- Navigation scrolls smoothly to real sections and updates active state.
- "Enter AI Lab" opens/scrolls to a real AI Lab section with interactive workflow cards (clearly label simulated demos as simulations).
- "About Me" scrolls to About.
- Each bottom glass card is clickable and keyboard accessible.
- Connect opens the contact section or mailto link.
- Project cards reveal a detail panel/modal with overview, stack, role, architecture and links.
- Orb reacts gently to pointer movement; orbital rings rotate slowly; particles drift subtly.
- Respect `prefers-reduced-motion`; pause or reduce animation on low-power/mobile devices.
- Mobile: retain the composition using a static/poster orb fallback; never force a heavy WebGL scene on low-end devices.

## Layout and responsive behavior
- Desktop first: hero approximately 68–72vh, navigation in a centred max-width container, cards in a single row.
- Tablet: hero artwork moves behind/above the text as needed; cards wrap.
- Mobile: compact nav, stacked copy and artwork, cards become a horizontally scrollable row or two-column grid.
- Ensure text contrast, focus rings, keyboard navigation, semantic headings and accessible buttons.

## Code quality
- Components: `Navbar`, `Hero`, `OrbScene`, `FeatureCards`, `About`, `AILab`, `Projects`, `Experience`, `Contact`, `Footer`.
- Put all editable portfolio content in one JSON/TS data module.
- Keep 3D scene isolated and lazy-loaded; provide an attractive CSS fallback if WebGL is unavailable.
- Add SEO metadata, Open Graph placeholder, favicon placeholder and README setup steps.
- No fabricated metrics, client logos, awards, employers or testimonials.
- Add `.env.example` only if a real service needs secrets. Never hardcode API keys.
- Use working placeholder routes/anchors; no dead buttons.

## Deliverables
1. A working local project that runs with `npm install` and `npm run dev`.
2. `npm run build` must pass.
3. `README.md` explaining setup, editing dummy data, replacing the background, replacing social/resume links, and deploying to Vercel/Netlify.
4. `ASSET_CREDITS.md` with the selected photo author, source page, direct image URL and license notes.
5. Screenshot of the finished desktop homepage and one mobile layout.
6. A short implementation summary listing files changed and any remaining TODOs.

First inspect the reference image and this kit. Then implement the homepage faithfully before expanding the lower sections. Do not change the visual direction without asking.

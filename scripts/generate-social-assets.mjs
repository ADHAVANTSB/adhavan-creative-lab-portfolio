import { chromium } from 'playwright-core'
import { mkdirSync, readFileSync } from 'node:fs'

const chrome =
  process.env.CHROME_PATH ||
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'

const browser = await chromium.launch({
  executablePath: chrome,
  headless: true,
  args: ['--force-color-profile=srgb', '--hide-scrollbars'],
})

// Open Graph card: licensed hero photo, navy overlay and the prism identity.
const photo = readFileSync('public/images/mountain-lake-bg.jpg').toString('base64')
const og = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
})
await og.setContent(
  `<!doctype html>
  <html lang="en">
    <head>
      <meta charset="utf-8" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Inter:wght@300;400;500&display=swap" rel="stylesheet" />
      <style>
        * { box-sizing: border-box; }
        html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; }
        body { position: relative; background: #040814; color: #f8faff; }
        .photo {
          position: absolute; inset: 0;
          background: url(data:image/jpeg;base64,${photo}) center 56% / cover no-repeat;
          filter: saturate(.9) contrast(1.04) brightness(.86);
          transform: scale(1.02);
        }
        .shade {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse at 78% 42%, rgba(99,102,241,.26), transparent 52%),
            linear-gradient(90deg, rgba(3,7,19,.96) 0%, rgba(3,7,19,.82) 42%, rgba(4,9,24,.28) 76%, rgba(3,6,18,.5) 100%),
            linear-gradient(180deg, rgba(3,6,18,.72) 0%, transparent 34%, rgba(4,8,20,.7) 100%);
        }
        main {
          position: relative; z-index: 2;
          height: 100%; padding: 62px 72px;
          display: flex; flex-direction: column; justify-content: center;
          max-width: 860px;
        }
        .brand {
          position: absolute; top: 54px; left: 72px;
          display: flex; align-items: center; gap: 12px;
          font: 500 14px/1 Inter, Arial, sans-serif;
          letter-spacing: .22em; text-transform: uppercase; color: #c7d4f2;
        }
        .brand svg { width: 30px; height: 30px; }
        .eyebrow {
          margin: 34px 0 0;
          font: 500 13px/1 Inter, Arial, sans-serif;
          letter-spacing: .26em; text-transform: uppercase; color: #a5b4fc;
        }
        h1 {
          margin: 20px 0 0;
          font-family: "Cormorant Garamond", Georgia, serif;
          font-size: 92px; font-weight: 400; line-height: .94;
          letter-spacing: -.025em; color: #f8faff;
          text-shadow: 0 0 60px rgba(165,180,252,.2);
        }
        .headline {
          margin: 30px 0 0; max-width: 690px;
          font: 300 24px/1.55 Inter, Arial, sans-serif;
          color: rgba(224,232,250,.82);
        }
        .meta {
          margin: 40px 0 0;
          font: 400 14px/1 Inter, Arial, sans-serif;
          letter-spacing: .08em; color: rgba(185,198,230,.72);
        }
        .orb { position: absolute; z-index: 1; right: 58px; top: 50%; width: 300px; height: 300px; transform: translateY(-50%); opacity: .9; }
      </style>
    </head>
    <body>
      <div class="photo"></div>
      <div class="shade"></div>
      <div class="orb" aria-hidden="true">
        <svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="halo" cx="50%" cy="50%" r="50%">
              <stop offset="0" stop-color="#8b5cf6" stop-opacity=".42"/>
              <stop offset=".55" stop-color="#6366f1" stop-opacity=".12"/>
              <stop offset="1" stop-color="#22d3ee" stop-opacity="0"/>
            </radialGradient>
            <radialGradient id="orb" cx="42%" cy="38%" r="62%">
              <stop offset="0" stop-color="#e9d5ff"/>
              <stop offset=".25" stop-color="#a78bfa"/>
              <stop offset=".62" stop-color="#4f46e5"/>
              <stop offset="1" stop-color="#11134a"/>
            </radialGradient>
            <linearGradient id="line" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#b4e6ff"/>
              <stop offset="1" stop-color="#818cf8"/>
            </linearGradient>
          </defs>
          <circle cx="150" cy="150" r="140" fill="url(#halo)"/>
          <g fill="none" stroke="url(#line)" opacity=".62">
            <path d="M150 18 268 232H32Z" stroke-width="1.4"/>
            <path d="M150 18v214M32 232l118-104 118 104" stroke-width=".8" opacity=".7"/>
            <path d="M94 124h112M150 80l-56 44 56 44 56-44-56-44Z" stroke-width=".7" opacity=".5"/>
          </g>
          <circle cx="150" cy="150" r="58" fill="url(#orb)"/>
          <circle cx="150" cy="150" r="58" fill="none" stroke="#c4b5fd" stroke-opacity=".55"/>
          <ellipse cx="150" cy="150" rx="108" ry="30" fill="none" stroke="#9fd8ff" stroke-opacity=".45" stroke-width="1" transform="rotate(-18 150 150)"/>
          <ellipse cx="150" cy="150" rx="124" ry="38" fill="none" stroke="#818cf8" stroke-opacity=".28" stroke-width=".8" transform="rotate(24 150 150)"/>
          <circle cx="258" cy="122" r="2.2" fill="#e0f8ff"/>
          <circle cx="42" cy="196" r="1.8" fill="#c4b5fd"/>
          <circle cx="225" cy="226" r="1.5" fill="#a5f3fc"/>
        </svg>
      </div>
      <main>
        <div class="brand">
          <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#dbeafe"/>
                <stop offset=".5" stop-color="#8b9cff"/>
                <stop offset="1" stop-color="#67e8f9"/>
              </linearGradient>
            </defs>
            <path d="M32 8 57 54H7L32 8Z" fill="rgba(99,102,241,.12)" stroke="url(#g)" stroke-width="2"/>
            <path d="M32 8v46M7 54l25-23 25 23" fill="none" stroke="url(#g)" stroke-width="1.3" opacity=".65"/>
            <circle cx="32" cy="35" r="2.4" fill="#dbeafe"/>
          </svg>
          <span>Portfolio</span>
        </div>
        <p class="eyebrow">AI Engineer / Full Stack Developer</p>
        <h1>Adhavan T S B</h1>
        <p class="headline">Building AI-driven products, scalable web applications and data solutions.</p>
        <p class="meta">Chennai, India · AI engineering &amp; product development</p>
      </main>
    </body>
  </html>`,
  { waitUntil: 'domcontentloaded' },
)
await og.evaluate(() =>
  Promise.race([
    document.fonts.ready,
    new Promise((resolve) => setTimeout(resolve, 1500)),
  ]),
)
await og.screenshot({
  path: 'public/images/og-image.jpg',
  type: 'jpeg',
  quality: 90,
})
await og.close()

// PNG app icons derived from the same prism mark.
mkdirSync('public/icons', { recursive: true })
const svg = readFileSync('public/favicon.svg', 'utf8')
for (const [name, size] of [
  ['favicon-32.png', 32],
  ['apple-touch-icon.png', 180],
  ['icon-192.png', 192],
  ['icon-512.png', 512],
]) {
  const page = await browser.newPage({
    viewport: { width: size, height: size },
    deviceScaleFactor: 1,
  })
  await page.setContent(
    `<!doctype html><html><head><style>
      html,body{margin:0;width:100%;height:100%;background:#060b1b}
      svg{display:block;width:100%;height:100%}
    </style></head><body>${svg}</body></html>`,
  )
  await page.screenshot({ path: `public/icons/${name}` })
  await page.close()
}

await browser.close()
console.log('Generated public/images/og-image.jpg and public/icons/*.png')

import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'

const baseUrl = process.env.BASE_URL || 'http://localhost:5173'
const chrome =
  process.env.CHROME_PATH ||
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'

mkdirSync('screenshots', { recursive: true })

const browser = await chromium.launch({
  executablePath: chrome,
  headless: true,
  args: ['--force-color-profile=srgb', '--hide-scrollbars'],
})

async function capture(name, viewport, options = {}) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    ...options,
  })
  const page = await context.newPage()
  await page.goto(baseUrl, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(2600)
  await page.screenshot({ path: `screenshots/${name}.png` })
  await context.close()
}

await capture('desktop-home', { width: 1440, height: 1000 })
await capture(
  'mobile-home',
  { width: 390, height: 844 },
  { isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
)

await browser.close()
console.log('Screenshots written to screenshots/')

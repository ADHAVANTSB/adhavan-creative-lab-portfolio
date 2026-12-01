import { chromium } from 'playwright-core'
import { mkdirSync, writeFileSync } from 'node:fs'

const baseUrl = process.env.BASE_URL || 'http://localhost:4173'
const chrome =
  process.env.CHROME_PATH ||
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const outDir = 'screenshots'
mkdirSync(outDir, { recursive: true })

const browser = await chromium.launch({
  executablePath: chrome,
  headless: true,
  args: ['--force-color-profile=srgb', '--hide-scrollbars'],
})

const report = { baseUrl, desktop: {}, tablet: {}, mobile: {}, fallback: {} }

function watch(page) {
  const errors = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  return errors
}

async function settle(page) {
  await page.waitForLoadState('networkidle')
  await page.evaluate(() => Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 3000))]))
  await page.waitForTimeout(2600)
}

async function layout(page) {
  return page.evaluate(() => {
    const doc = document.documentElement
    const overflow = [...document.querySelectorAll('body *')]
      .filter((el) => {
        const r = el.getBoundingClientRect()
        return r.width > 0 && (r.right > doc.clientWidth + 1 || r.left < -1)
      })
      .slice(0, 8)
      .map((el) => ({
        tag: el.tagName,
        cls: String(el.className).slice(0, 60),
        right: Math.round(el.getBoundingClientRect().right),
      }))
    return {
      viewport: [window.innerWidth, window.innerHeight],
      clientWidth: doc.clientWidth,
      scrollWidth: doc.scrollWidth,
      scrollHeight: doc.scrollHeight,
      overflow,
      canvasCount: document.querySelectorAll('canvas').length,
      posterCount: document.querySelectorAll('.orb-poster').length,
      heroImage: document.querySelector('.hero-bg')?.currentSrc || '',
      toggleVisible: (() => {
        const el = document.querySelector('.nav-toggle')
        return el ? getComputedStyle(el).display !== 'none' : false
      })(),
      deadAnchors: [...document.querySelectorAll('a[href="#"]')].length,
      missingTargets: [...document.querySelectorAll('a[href^="#"]')]
        .map((a) => a.getAttribute('href'))
        .filter((href) => href && href !== '#' && !document.querySelector(href)),
    }
  })
}

async function perf(page) {
  return page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0]
    const resources = performance.getEntriesByType('resource')
    const byType = {}
    for (const entry of resources) {
      const type = entry.initiatorType || 'other'
      byType[type] ??= { count: 0, bytes: 0 }
      byType[type].count += 1
      byType[type].bytes += entry.transferSize || 0
    }
    const orb = resources.find((entry) => entry.name.includes('OrbScene'))
    const largest = [...resources]
      .sort((a, b) => (b.transferSize || 0) - (a.transferSize || 0))
      .slice(0, 6)
      .map((entry) => ({
        name: entry.name.split('/').pop(),
        type: entry.initiatorType,
        bytes: entry.transferSize || 0,
        start: Math.round(entry.startTime),
        duration: Math.round(entry.duration),
      }))
    return {
      domContentLoaded: Math.round(nav.domContentLoadedEventEnd),
      load: Math.round(nav.loadEventEnd),
      transferBytes: nav.transferSize || 0,
      resources: byType,
      orbChunk: orb
        ? {
            bytes: orb.transferSize || 0,
            duration: Math.round(orb.duration),
          }
        : null,
      lcp: Math.round(window.__perf?.lcp || 0),
      lcpElement: window.__perf?.lcpElement || '',
      largestResources: largest,
      cls: Number((window.__perf?.cls || 0).toFixed(4)),
      longTasks: window.__perf?.longTasks?.length || 0,
      longTaskMs: Math.round(
        (window.__perf?.longTasks || []).reduce((sum, entry) => sum + entry.duration, 0),
      ),
    }
  })
}

async function active(page) {
  return page.evaluate(
    () => document.querySelector('.nav-link[aria-current="location"]')?.textContent?.trim() || '',
  )
}

async function sectionTop(page, id) {
  return page.evaluate(
    (section) => Math.round(document.getElementById(section)?.getBoundingClientRect().top || 0),
    id,
  )
}

async function waitForActive(page, label) {
  await page.waitForFunction(
    (expected) =>
      document.querySelector('.nav-link[aria-current="location"]')?.textContent?.trim() ===
      expected,
    label,
    { timeout: 4000 },
  )
}

// Desktop
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } })
  const page = await context.newPage()
  await page.addInitScript(() => {
    window.__perf = { lcp: 0, lcpElement: '', cls: 0, longTasks: [] }
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        window.__perf.lcp = entry.startTime
        const el = entry.element
        window.__perf.lcpElement = el
          ? `${el.tagName}.${String(el.className)}`
          : entry.url || ''
      }
    }).observe({ type: 'largest-contentful-paint', buffered: true })
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) window.__perf.cls += entry.value
      }
    }).observe({ type: 'layout-shift', buffered: true })
    new PerformanceObserver((list) => {
      window.__perf.longTasks.push(...list.getEntries())
    }).observe({ type: 'longtask', buffered: true })
  })
  const errors = watch(page)
  await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
  await settle(page)

  report.desktop.layout = await layout(page)
  report.desktop.performance = await perf(page)
  report.desktop.nav = await page.$$eval('.nav-link', (links) =>
    links.map((link) => link.textContent?.trim()),
  )
  report.desktop.meta = await page.evaluate(() => ({
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.content,
    ogImage: document.querySelector('meta[property="og:image"]')?.content,
    twitterCard: document.querySelector('meta[name="twitter:card"]')?.content,
    canonical: document.querySelector('link[rel="canonical"]')?.href || null,
    jsonLd: Boolean(document.querySelector('script[type="application/ld+json"]')),
  }))

  await page.click('.nav-links a[href="#about"]')
  await waitForActive(page, 'About')
  report.desktop.aboutNav = {
    active: await active(page),
    top: await sectionTop(page, 'about'),
  }

  await page.click('.hero-actions a[href="#ai-lab"]')
  await waitForActive(page, 'AI Lab')
  report.desktop.labCta = {
    active: await active(page),
    top: await sectionTop(page, 'ai-lab'),
  }

  await page.click('.lab-card:nth-child(2)')
  await page.click('.lab-run')
  await page.waitForFunction(
    () => document.querySelector('.status-pill')?.textContent?.trim() === 'Complete',
    null,
    { timeout: 8000 },
  )
  report.desktop.labSimulation = await page.evaluate(() => ({
    status: document.querySelector('.status-pill')?.textContent?.trim(),
    steps: document.querySelector('.console-step-count')?.textContent?.trim(),
    output: document.querySelector('.console-output p')?.textContent?.trim(),
    simulatedLabels: document.querySelectorAll('.lab-tag, .console-badge').length,
  }))

  await page.click('.nav-links a[href="#projects"]')
  await waitForActive(page, 'Projects')
  await page.click('.project-open')
  await page.waitForSelector('dialog[open]')
  report.desktop.projectModal = await page.evaluate(() => ({
    open: document.querySelector('dialog')?.open,
    labelledby: document.querySelector('dialog')?.getAttribute('aria-labelledby'),
    describedby: document.querySelector('dialog')?.getAttribute('aria-describedby'),
    title: document.querySelector('#project-dialog-title')?.textContent?.trim(),
    note: document.querySelector('.dialog-note')?.textContent?.trim(),
  }))
  await page.keyboard.press('Escape')
  await page.waitForFunction(() => !document.querySelector('dialog')?.open)
  report.desktop.projectModal.escapeClosed = true
  report.desktop.projectModal.focusReturned = await page.evaluate(
    () => document.activeElement?.className || '',
  )

  report.desktop.contact = await page.evaluate(() => ({
    email: document.querySelector('.contact-email')?.getAttribute('href'),
    links: [...document.querySelectorAll('.contact-link')].map((link) => ({
      href: link.getAttribute('href'),
      rel: link.getAttribute('rel'),
      target: link.getAttribute('target'),
      label: link.getAttribute('aria-label'),
    })),
  }))

  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await page.waitForTimeout(900)
  report.desktop.bottomActive = await active(page)

  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(900)
  await page.screenshot({ path: `${outDir}/desktop-home.png` })
  report.desktop.consoleErrors = errors
  await context.close()
}

// Tablet
{
  const context = await browser.newContext({
    viewport: { width: 834, height: 1112 },
    hasTouch: true,
  })
  const page = await context.newPage()
  const errors = watch(page)
  await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
  await settle(page)
  report.tablet.layout = await layout(page)
  await page.screenshot({ path: `${outDir}/tablet-home.png` })
  report.tablet.consoleErrors = errors
  await context.close()
}

// Mobile
{
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  })
  const page = await context.newPage()
  const errors = watch(page)
  await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
  await settle(page)
  report.mobile.layout = await layout(page)
  report.mobile.drawer = await page.evaluate(() => ({
    expandedBefore: document.querySelector('.nav-toggle')?.getAttribute('aria-expanded'),
  }))
  await page.click('.nav-toggle')
  await page.waitForSelector('#mobile-nav')
  report.mobile.drawer.open = await page.evaluate(() => ({
    expanded: document.querySelector('.nav-toggle')?.getAttribute('aria-expanded'),
    links: document.querySelectorAll('#mobile-nav a').length,
  }))
  await page.click('#mobile-nav a[href="#projects"]')
  await page.waitForFunction(() => !document.querySelector('#mobile-nav'))
  await page.waitForTimeout(900)
  report.mobile.drawer.afterLink = {
    expanded: await page.evaluate(
      () => document.querySelector('.nav-toggle')?.getAttribute('aria-expanded'),
    ),
    projectsTop: await sectionTop(page, 'projects'),
  }
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(900)
  await page.screenshot({ path: `${outDir}/mobile-home.png` })
  report.mobile.consoleErrors = errors
  await context.close()
}

// Reduced motion
{
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: 'reduce',
  })
  const page = await context.newPage()
  await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(1200)
  report.fallback.reducedMotion = await page.evaluate(() => ({
    canvases: document.querySelectorAll('canvas').length,
    posters: document.querySelectorAll('.orb-poster').length,
    reveals: document.querySelectorAll('[data-reveal]').length,
    visibleReveals: document.querySelectorAll('[data-reveal].is-visible').length,
  }))
  await context.close()
}

// WebGL unavailable
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } })
  const page = await context.newPage()
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (String(type).includes('webgl')) return null
      return original.call(this, type, ...args)
    }
  })
  await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(1200)
  report.fallback.noWebgl = await page.evaluate(() => ({
    canvases: document.querySelectorAll('canvas').length,
    posters: document.querySelectorAll('.orb-poster').length,
  }))
  await context.close()
}

// Low-core device
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } })
  const page = await context.newPage()
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 2 })
  })
  await page.goto(baseUrl, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(1200)
  report.fallback.lowCore = await page.evaluate(() => ({
    canvases: document.querySelectorAll('canvas').length,
    posters: document.querySelectorAll('.orb-poster').length,
  }))
  await context.close()
}

await browser.close()
writeFileSync('docs/phase2-qa.json', JSON.stringify(report, null, 2))
console.log(JSON.stringify(report, null, 2))

import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { startServer } from './static-server.mjs'

const { server, url } = await startServer()
let browser
try {
  browser = await chromium.launch({ executablePath: process.env.CHROME_EXECUTABLE || undefined })
  for (const system of ['light', 'dark']) {
    const context = await browser.newContext({ colorScheme: system, reducedMotion: 'reduce' })
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => { if (message.text().includes('Hydration')) errors.push(message.text()) })
    await page.goto(url)
    const toggle = page.getByRole('button', { name: 'Dark theme', exact: true })
    await toggle.waitFor({ state: 'visible' })
    await page.waitForFunction(() => !document.querySelector('.theme-toggle').disabled)
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark', 'First visit defaults to dark regardless of device preference')
    assert.equal(await page.evaluate(() => localStorage.getItem('haris-theme')), null, 'Default is not saved as an override')
    await page.emulateMedia({ colorScheme: system === 'light' ? 'dark' : 'light' })
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark', 'Device theme changes do not override the dark default')
    await toggle.click()
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'light', 'Toggle switches to light')
    assert.equal(await page.evaluate(() => localStorage.getItem('haris-theme')), 'light')
    if (system === 'dark') await toggle.click()
    assert.equal(await toggle.getAttribute('aria-pressed'), String(system === 'dark'))
    await page.reload()
    assert.equal(await page.locator('html').getAttribute('data-theme'), system, 'Choice persists across reloads')
    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({ width, height: 900 })
      for (const path of ['/', '/projects/', '/publications/', '/contact/']) {
        await page.goto(url + path)
        assert.equal(await page.locator('html').getAttribute('data-theme'), system)
        assert(!await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), `${system} ${path} ${width}: fits viewport`)
        const bounds = await toggle.boundingBox()
        assert(bounds.width >= 44 && bounds.height >= 44 && bounds.x >= 0 && bounds.x + bounds.width <= width, 'Visible, accessible toggle target')
        if (width !== 320) await page.screenshot({ path: `artifacts/${system}-${path === '/' ? 'home' : path.split('/')[1]}-${width}.png`, fullPage: true })
      }
    }
    assert.deepEqual(errors, [], 'No hydration or runtime errors')
    await context.close()
    const noJs = await browser.newContext({ javaScriptEnabled: false, colorScheme: system })
    const staticPage = await noJs.newPage()
    await staticPage.goto(url)
    assert.equal(await staticPage.locator('body').evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(0, 0, 0)', 'Dark default without JavaScript')
    await noJs.close()
  }
  console.log('PASS: dark default regardless of OS preference, toggle persistence, accessible mobile navigation, 4 routes × 3 widths × 2 themes, no-JavaScript dark default.')
} finally {
  await browser?.close()
  await new Promise(resolve => server.close(resolve))
}

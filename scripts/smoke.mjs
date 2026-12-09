import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const BASE = 'http://localhost:5173'

const results = []
const consoleErrors = []
const pageErrors = []

function check(name, passed, detail = '') {
  results.push({ name, passed, detail })
  console.log(`${passed ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`)
}

mkdirSync('screenshots', { recursive: true })

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
})

try {
  const page = await browser.newPage()
  await page.setViewport({ width: 1280, height: 900 })

  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text())
  })
  page.on('pageerror', (err) => pageErrors.push(String(err)))

  // --- Home page ---
  await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 30000 })
  await page.waitForSelector('h1', { timeout: 10000 })

  const h1 = await page.$eval('h1', (el) => el.textContent ?? '')
  check('Home renders headline', h1.includes('Tools and goods'), h1.slice(0, 60))

  const productCount = await page.$$eval('#shop article', (els) => els.length)
  check('Product grid renders 12 cards', productCount === 12, `${productCount} products`)

  const bodyText = await page.evaluate(() => document.body.innerText)
  check('Body is not blank', bodyText.trim().length > 400, `${bodyText.trim().length} chars`)

  await page.screenshot({ path: 'screenshots/01-home.png', fullPage: true })

  // --- Filter interaction ---
  await page.evaluate(() => {
    const btn = [...document.querySelectorAll('button')].find((b) => b.textContent?.trim() === 'Tools')
    btn?.click()
  })
  await new Promise((r) => setTimeout(r, 300))
  const toolsCount = await page.$$eval('#shop article', (els) => els.length)
  check('Category filter works (Tools)', toolsCount === 3, `${toolsCount} cards`)

  // reset filter
  await page.evaluate(() => {
    const btn = [...document.querySelectorAll('button')].find((b) => b.textContent?.trim() === 'All')
    btn?.click()
  })
  await new Promise((r) => setTimeout(r, 200))

  // --- Add to cart ---
  await page.evaluate(() => {
    const btn = [...document.querySelectorAll('button')].find((b) =>
      b.textContent?.trim().startsWith('Add to cart'),
    )
    btn?.click()
  })
  await page.waitForFunction(
    () => document.body.innerText.includes('added to cart'),
    { timeout: 5000 },
  )
  check('Add to cart shows toast', true)

  const badge = await page.$eval('header a[href="/cart"]', (el) => el.textContent ?? '')
  check('Header cart badge updates', badge.includes('1'), badge.trim())

  // --- Product detail ---
  await page.click('article a[href="/product/1"]')
  await page.waitForSelector('h1', { timeout: 10000 })
  const detailH1 = await page.$eval('h1', (el) => el.textContent ?? '')
  check('Product page renders', detailH1.includes('Chisel'), detailH1)
  await page.screenshot({ path: 'screenshots/02-product.png', fullPage: true })

  // add 2 more via quantity stepper
  await page.evaluate(() => {
    const plus = [...document.querySelectorAll('button')].find(
      (b) => b.getAttribute('aria-label') === 'Increase quantity',
    )
    plus?.click()
    plus?.click()
  })
  await new Promise((r) => setTimeout(r, 150))
  await page.evaluate(() => {
    const btn = [...document.querySelectorAll('button')].find((b) =>
      b.textContent?.trim().startsWith('Add to cart'),
    )
    btn?.click()
  })
  await page.waitForFunction(() => document.body.innerText.includes('added to cart'), {
    timeout: 5000,
  })

  // --- Cart page ---
  await page.goto(`${BASE}/cart`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('h1', { timeout: 10000 })
  const cartText = await page.evaluate(() => document.body.innerText)
  check('Cart shows items', cartText.includes('Chisel Set'), '')
  check('Cart shows total', cartText.includes('Total'), '')
  const qty = await page.evaluate(() => {
    const el = [...document.querySelectorAll('span')].find((s) =>
      /^\d+$/.test(s.textContent?.trim() ?? ''),
    )
    return el?.textContent?.trim()
  })
  check('Cart quantity merged (1+3=4)', qty === '4', `qty=${qty}`)
  await page.screenshot({ path: 'screenshots/03-cart.png', fullPage: true })

  // --- Checkout ---
  await page.evaluate(() => {
    const btn = [...document.querySelectorAll('button')].find((b) =>
      b.textContent?.includes('Proceed to checkout'),
    )
    btn?.click()
  })
  await page.waitForFunction(() => document.body.innerText.includes('Almost yours'), {
    timeout: 10000,
  })
  check('Checkout page opens', true)
  await page.screenshot({ path: 'screenshots/04-checkout.png', fullPage: true })

  // Fill form
  await page.type('#email', 'maker@example.com')
  await page.type('#firstName', 'Ada')
  await page.type('#lastName', 'Maker')
  await page.type('#address', '123 Workshop Lane')
  await page.type('#city', 'Portland')
  await page.type('#state', 'OR')
  await page.type('#zip', '97201')
  await page.type('#card', '4242424242424242')
  await page.type('#expiry', '12/30')
  await page.type('#cvc', '123')

  await page.evaluate(() => {
    const btn = [...document.querySelectorAll('button')].find((b) =>
      b.textContent?.includes('Place order'),
    )
    btn?.click()
  })
  await page.waitForFunction(() => document.body.innerText.includes('Thank you'), {
    timeout: 10000,
  })
  const confirmText = await page.evaluate(() => document.body.innerText)
  check('Order confirmation shown', confirmText.includes('ACME-'), '')
  check('Confirmation email echoed', confirmText.includes('maker@example.com'), '')
  await page.screenshot({ path: 'screenshots/05-confirmation.png', fullPage: true })

  // --- Empty cart state ---
  await page.goto(`${BASE}/cart`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('h1', { timeout: 10000 })
  const emptyText = await page.evaluate(() => document.body.innerText)
  check('Empty cart state renders', emptyText.includes('Your cart is empty'), '')

  // --- Checkout redirect when empty ---
  await page.goto(`${BASE}/checkout`, { waitUntil: 'domcontentloaded' })
  await new Promise((r) => setTimeout(r, 500))
  const url = page.url()
  check('Empty checkout redirects to cart', url.endsWith('/cart'), url)

  // --- 404 ---
  await page.goto(`${BASE}/does-not-exist`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('h1', { timeout: 10000 })
  const notFoundText = await page.evaluate(() => document.body.innerText)
  check('404 page renders', notFoundText.includes('shelf is empty'), '')

  // --- Mobile viewport sanity ---
  await page.setViewport({ width: 390, height: 844 })
  await page.goto(BASE, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('h1')
  const mobileOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth + 1,
  )
  check('No horizontal overflow on mobile', mobileOverflow, '')
  await page.screenshot({ path: 'screenshots/06-mobile.png', fullPage: true })

  // --- Report console/page errors ---
  const realConsoleErrors = consoleErrors.filter(
    (text) => !text.includes('Download the React DevTools'),
  )
  check('No console errors', realConsoleErrors.length === 0, realConsoleErrors.join(' | ').slice(0, 300))
  check('No uncaught page errors', pageErrors.length === 0, pageErrors.join(' | ').slice(0, 300))
} finally {
  await browser.close()
}

const failed = results.filter((r) => !r.passed)
console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
if (failed.length > 0) {
  console.log('FAILED:', failed.map((f) => f.name).join(', '))
  process.exit(1)
}

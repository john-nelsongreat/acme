import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const BASE = (process.env.SMOKE_BASE ?? 'http://localhost:5173').replace(/\/$/, '')
// Path prefix the app is served under ('' at the root, '/acme' on GitHub Pages).
const BASE_PATH = new URL(BASE).pathname.replace(/\/$/, '')

const results = []
const consoleErrors = []
// GitHub Pages serves 404.html for SPA deep links, so the document itself
// returns 404 even though the app renders. Track those expected fallbacks.
const documentFallbacks = new Set()
const pageErrors = []

function check(name, passed, detail = '') {
  results.push({ name, passed, detail })
  console.log(`${passed ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`)
}

mkdirSync('screenshots', { recursive: true })

async function settleImages(page) {
  await page.evaluate(async () => {
    const root = document.documentElement
    const previousBehavior = root.style.scrollBehavior
    root.style.scrollBehavior = 'auto'

    const images = [...document.images]
    images.forEach((img) => {
      img.loading = 'eager'
    })
    const height = document.body.scrollHeight
    const step = Math.max(400, Math.floor(window.innerHeight * 0.75))
    for (let y = 0; y < height; y += step) {
      window.scrollTo(0, y)
      await new Promise((resolve) => setTimeout(resolve, 100))
    }
    window.scrollTo(0, 0)
    await Promise.all(
      images.map(
        (img) =>
          new Promise((resolve) => {
            if (img.complete && img.naturalWidth > 0) return resolve()
            img.addEventListener('load', resolve, { once: true })
            img.addEventListener('error', resolve, { once: true })
            setTimeout(resolve, 6000)
          }),
      ),
    )
    window.scrollTo(0, 0)
    root.style.scrollBehavior = previousBehavior
  })
  await new Promise((resolve) => setTimeout(resolve, 500))
}

// --- Verify every downloaded photo is actually served ---
const photoPaths = [
  ...Array.from({ length: 12 }, (_, i) => `/products/${i + 1}.jpg`),
  '/journal/1.jpg',
  '/journal/2.jpg',
  '/journal/3.jpg',
  '/workshop.jpg',
]
let reachable = 0
for (const path of photoPaths) {
  try {
    const res = await fetch(BASE + path)
    const type = res.headers.get('content-type') ?? ''
    if (res.ok && type.startsWith('image/')) reachable++
  } catch {
    // counted as missing
  }
}
check('All 16 real photos are served', reachable === photoPaths.length, `${reachable}/${photoPaths.length}`)

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
})

try {
  const page = await browser.newPage()
  await page.setViewport({ width: 1280, height: 900 })

  page.on('response', (res) => {
    if (res.status() === 404 && res.request().resourceType() === 'document') {
      documentFallbacks.add(res.url())
    }
  })
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push({ text: msg.text(), url: msg.location()?.url ?? '' })
    }
  })
  page.on('pageerror', (err) => pageErrors.push(String(err)))

  // --- Home page ---
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded', timeout: 30000 })
  await page.waitForSelector('h1', { timeout: 10000 })

  const h1 = await page.$eval('h1', (el) => el.textContent ?? '')
  check('Home renders headline', h1.includes('Tools and goods'), h1.slice(0, 60))

  const productCount = await page.$$eval('#shop article', (els) => els.length)
  check('Product grid renders 12 cards', productCount === 12, `${productCount} products`)

  const bodyText = await page.evaluate(() => document.body.innerText)
  check('Body is not blank', bodyText.trim().length > 400, `${bodyText.trim().length} chars`)

  // Real photography loads in the grid
  await page.evaluate(() => document.querySelector('#shop')?.scrollIntoView())
  await new Promise((r) => setTimeout(r, 900))
  const loadedPhotos = await page.$$eval('#shop img', (imgs) =>
    imgs.filter((img) => img.complete && img.naturalWidth > 0).length,
  )
  check('Product photos render in grid', loadedPhotos >= 3, `${loadedPhotos} loaded`)

  await settleImages(page)
  const homeImageCount = await page.$$eval('img', (imgs) =>
    imgs.filter((img) => img.naturalWidth > 0).length,
  )
  check('All home images load', homeImageCount === 18, `${homeImageCount}/18`)
  await page.screenshot({ path: 'screenshots/01-home.png', fullPage: true })

  // --- Version switch (v2 photography <-> v1 illustration) ---
  const switchButton = await page.$('button[aria-label^="Switch to Version"]')
  check('Version switch is present', Boolean(switchButton))

  await page.click('button[aria-label^="Switch to Version"]')
  await new Promise((r) => setTimeout(r, 500))
  const v1Src = await page.$eval('#shop article img', (el) => el.getAttribute('src') ?? '')
  check('V1 shows illustrated art', v1Src.startsWith('data:image/svg'), v1Src.slice(0, 34))

  await page.click('button[aria-label^="Switch to Version"]')
  await new Promise((r) => setTimeout(r, 500))
  const v2Src = await page.$eval('#shop article img', (el) => el.getAttribute('src') ?? '')
  check('V2 shows real photography', v2Src.includes('/products/'), v2Src)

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

  // --- Journal cards link to real entries ---
  const journalHref = await page.$eval('#journal article a', (el) => el.getAttribute('href') ?? '')
  check('Journal card links to an entry', journalHref.startsWith(`${BASE_PATH}/journal/`), journalHref)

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

  const badge = await page.$eval(`header a[href="${BASE_PATH}/cart"]`, (el) => el.textContent ?? '')
  check('Header cart badge updates', badge.includes('1'), badge.trim())

  // --- Product detail ---
  await page.click(`article a[href="${BASE_PATH}/product/1"]`)
  await page.waitForSelector('h1', { timeout: 10000 })
  const detailH1 = await page.$eval('h1', (el) => el.textContent ?? '')
  check('Product page renders', detailH1.includes('Chisel'), detailH1)

  const detailPhoto = await page.$eval('main img', (el) => ({
    src: el.getAttribute('src') ?? '',
    loaded: el.complete && el.naturalWidth > 0,
  }))
  check(
    'Product page shows a loaded photo',
    detailPhoto.src.includes('/products/') && detailPhoto.loaded,
    detailPhoto.src,
  )
  await settleImages(page)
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
  await settleImages(page)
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
  await settleImages(page)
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
  await settleImages(page)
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

  // --- Footer has no placeholder links ---
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('footer', { timeout: 10000 })
  const footerHrefs = await page.$$eval('footer a', (links) =>
    links.map((link) => link.getAttribute('href')),
  )
  const duds = footerHrefs.filter((href) => !href || href === '#')
  check('Footer has no placeholder links', duds.length === 0, duds.join(', ') || `${footerHrefs.length} links`)

  // --- Category deep link (footer "Tools" etc.) ---
  await page.goto(`${BASE}/?category=Tools#shop`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('#shop article', { timeout: 10000 })
  await new Promise((r) => setTimeout(r, 400))
  const deepCount = await page.$$eval('#shop article', (els) => els.length)
  check('Category link filters the shop', deepCount === 3, `${deepCount} cards`)

  // --- All content pages render (no dud links) ---
  const routes = [
    ['/journal', 'Workshop Journal'],
    ['/journal/end-grain-board-care', 'end-grain'],
    ['/journal/sharpening-demystified', 'Sharpening'],
    ['/journal/where-our-walnut-comes-from', 'walnut'],
    ['/about', 'workshop'],
    ['/contact', 'Talk to the workshop'],
    ['/shipping', 'Shipping'],
    ['/returns', 'Returns'],
    ['/repairs', 'Lifetime repairs'],
    ['/faq', 'Frequently asked'],
    ['/careers', 'Careers'],
    ['/privacy', 'Privacy'],
    ['/terms', 'Terms'],
  ]
  for (const [path, expected] of routes) {
    await page.goto(BASE + path, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('h1', { timeout: 10000 })
    const text = await page.evaluate(() => document.body.innerText)
    check(
      `Page ${path} renders`,
      text.includes(expected) && !text.includes('This shelf is empty'),
      expected,
    )
  }

  // --- All 12 product pages render ---
  let productPagesOk = 0
  for (let id = 1; id <= 12; id++) {
    await page.goto(`${BASE}/product/${id}`, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('h1', { timeout: 10000 })
    const text = await page.evaluate(() => document.body.innerText)
    if (text.includes('Add to cart') && !text.includes('couldn')) productPagesOk++
  }
  check('All 12 product pages render', productPagesOk === 12, `${productPagesOk}/12`)

  // --- Contact form works ---
  await page.goto(`${BASE}/contact`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('#message', { timeout: 10000 })
  await page.type('#name', 'Ada Maker')
  await page.type('#email', 'ada@example.com')
  await page.type('#message', 'Do you sharpen chisels on Saturdays?')
  await page.evaluate(() => {
    const btn = [...document.querySelectorAll('button')].find((b) =>
      b.textContent?.includes('Send message'),
    )
    btn?.click()
  })
  await page.waitForFunction(() => document.body.innerText.includes('Message sent'), {
    timeout: 5000,
  })
  check('Contact form submits', true)

  // --- Screenshots of new pages ---
  await page.goto(`${BASE}/journal`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('h1')
  await settleImages(page)
  await page.screenshot({ path: 'screenshots/07-journal.png', fullPage: true })
  const journalPhotoCount = await page.$$eval('main img', (imgs) =>
    imgs.filter((img) => img.complete && img.naturalWidth > 0).length,
  )
  check('Journal photos render', journalPhotoCount >= 4, `${journalPhotoCount} loaded`)

  await page.goto(`${BASE}/journal/end-grain-board-care`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('h1')
  await settleImages(page)
  await page.screenshot({ path: 'screenshots/08-journal-post.png', fullPage: true })
  const postPhoto = await page.$eval('main img', (el) => ({
    src: el.getAttribute('src') ?? '',
    width: el.naturalWidth,
  }))
  check(
    'Journal entry photo renders',
    postPhoto.src.includes('/journal/') && postPhoto.width > 0,
    `${postPhoto.width}px`,
  )

  await page.goto(`${BASE}/about`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('h1')
  await settleImages(page)
  await page.screenshot({ path: 'screenshots/09-about.png', fullPage: true })
  const aboutPhoto = await page.$eval('main img', (el) => ({
    src: el.getAttribute('src') ?? '',
    width: el.naturalWidth,
  }))
  check(
    'About workshop photo renders',
    aboutPhoto.src.includes('/workshop.jpg') && aboutPhoto.width > 0,
    `${aboutPhoto.width}px`,
  )

  await page.goto(`${BASE}/shipping`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('h1')
  await settleImages(page)
  await page.screenshot({ path: 'screenshots/10-shipping.png', fullPage: true })

  await page.goto(`${BASE}/contact`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('h1')
  await settleImages(page)
  await page.screenshot({ path: 'screenshots/11-contact.png', fullPage: true })

  // --- Mobile viewport sanity ---
  await page.setViewport({ width: 390, height: 844 })
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('h1')
  const mobileOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth + 1,
  )
  check('No horizontal overflow on mobile', mobileOverflow, '')
  await settleImages(page)
  await page.screenshot({ path: 'screenshots/06-mobile.png', fullPage: false })

  // --- Report console/page errors ---
  const realConsoleErrors = consoleErrors
    .filter(({ text }) => !text.includes('Download the React DevTools'))
    .filter(
      ({ text, url }) =>
        !(
          documentFallbacks.has(url) &&
          text.includes('Failed to load resource') &&
          text.includes('404')
        ),
    )
    .map(({ text }) => text)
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

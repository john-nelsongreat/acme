import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const BASE = 'http://localhost:5173'
const OUT = 'docs/compare'

mkdirSync(OUT, { recursive: true })

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
})

const page = await browser.newPage()

async function settleImages() {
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
      await new Promise((resolve) => setTimeout(resolve, 80))
    }
    window.scrollTo(0, 0)
    await Promise.all(
      images.map(
        (img) =>
          new Promise((resolve) => {
            if (img.complete && img.naturalWidth > 0) return resolve()
            img.addEventListener('load', resolve, { once: true })
            img.addEventListener('error', resolve, { once: true })
            setTimeout(resolve, 5000)
          }),
      ),
    )
    window.scrollTo(0, 0)
    root.style.scrollBehavior = previousBehavior
  })
  await new Promise((resolve) => setTimeout(resolve, 400))
}

async function capture(name) {
  await settleImages()
  await page.screenshot({
    path: `${OUT}/${name}.jpg`,
    type: 'jpeg',
    quality: 84,
    fullPage: false,
  })
  console.log(`captured ${OUT}/${name}.jpg`)
}

async function shot(name, path, { selector, offset = 72 } = {}) {
  await page.goto(BASE + path, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('h1', { timeout: 15000 })
  await settleImages()

  if (selector) {
    await page.evaluate(
      ({ selector, offset }) => {
        const element = document.querySelector(selector)
        if (!element) return
        const top = element.getBoundingClientRect().top + window.scrollY - offset
        window.scrollTo({ top, behavior: 'instant' })
      },
      { selector, offset },
    )
    await new Promise((resolve) => setTimeout(resolve, 400))
  }

  await capture(name)
}

async function cartShots(version) {
  await page.goto(BASE, { waitUntil: 'domcontentloaded' })
  await page.evaluate(() => {
    window.localStorage.removeItem('acme-cart')
  })
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.waitForSelector('#shop article button', { timeout: 15000 })

  await page.evaluate(() => {
    const button = [...document.querySelectorAll('#shop article button')].find((item) =>
      item.textContent?.trim().startsWith('Add to cart'),
    )
    button?.click()
  })
  await page.waitForFunction(() => document.body.innerText.includes('added to cart'), {
    timeout: 5000,
  })

  await page.goto(`${BASE}/cart`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('h1', { timeout: 15000 })
  await capture(`${version}-cart`)

  await page.goto(`${BASE}/checkout`, { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('h1', { timeout: 15000 })
  await capture(`${version}-checkout`)
}

await page.setViewport({ width: 1440, height: 960, deviceScaleFactor: 1 })
await page.goto(BASE, { waitUntil: 'domcontentloaded' })

for (const version of ['v1', 'v2']) {
  await page.evaluate((value) => {
    window.localStorage.setItem('acme-version', value)
  }, version)

  await shot(`${version}-home`, '/')
  await shot(`${version}-shop`, '/', { selector: '#shop' })
  await shot(`${version}-product`, '/product/1')
  await cartShots(version)
  await shot(`${version}-journal`, '/journal')
  await shot(`${version}-about`, '/about')
}

await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 })
for (const version of ['v1', 'v2']) {
  await page.evaluate((value) => {
    window.localStorage.setItem('acme-version', value)
  }, version)
  await shot(`${version}-mobile`, '/')
}

await browser.close()

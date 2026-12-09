/**
 * Generates a lightweight product illustration as an inline SVG data URI.
 * Keeps the storefront fully offline and dependency-free.
 */
export function productArt(emoji: string, from: string, to: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${from}"/>
      <stop offset="100%" stop-color="${to}"/>
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#g)"/>
  <circle cx="490" cy="110" r="170" fill="rgba(255,255,255,0.12)"/>
  <circle cx="80" cy="530" r="230" fill="rgba(0,0,0,0.10)"/>
  <text x="300" y="316" font-size="230" text-anchor="middle" dominant-baseline="central">${emoji}</text>
</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}
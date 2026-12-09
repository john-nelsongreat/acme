import { writeFileSync } from 'node:fs'

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'

const files = [
  ['public/products/1.jpg', 'File:Topmast Studio (WORKSHOP) Swiss Tools at the workbench Pfeil Wood Carving Tools Gouges, Chisels, Carving Sets (pic.1).jpg'],
  ['public/products/2.jpg', 'File:End grain cutting board.jpg'],
  ['public/products/3.jpg', 'File:Leather apron (3649796198).jpg'],
  ['public/products/4.jpg', 'File:Waterpass.jpg'],
  ['public/products/5.jpg', 'File:Manual drip (pour-over) coffee.jpg'],
  ['public/products/6.jpg', 'File:Canvas two-tone tote Navy and Natural7 (9038437258).jpg'],
  ['public/products/7.jpg', 'File:Hand-knitted Himachali socks,1.jpg'],
  ['public/products/8.jpg', 'File:Kyuseido Japan-based fountain pen CY Maki-e Urushi craft.jpg'],
  ['public/products/9.jpg', 'File:Gerstner Chest 2.jpg'],
  ['public/products/10.jpg', 'File:Hand-embroidered linen towels.jpg'],
  ['public/products/11.jpg', 'File:Backpack small.jpg'],
  ['public/products/12.jpg', 'File:Enamel cup and rusty axe (Unsplash).jpg'],
  ['public/journal/1.jpg', 'File:Making benches in a carpentry workshop.jpg'],
  ['public/journal/2.jpg', 'File:Knife sharpening stones.jpg'],
  ['public/journal/3.jpg', 'File:Juglans regia 2009 G2.jpg'],
  ['public/workshop.jpg', 'File:Woodworking shop Vallila tram depot.jpg'],
]

function stripHtml(value) {
  return value
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const params = new URLSearchParams({
  action: 'query',
  format: 'json',
  prop: 'imageinfo',
  iiprop: 'extmetadata|url',
  titles: files.map(([, title]) => title).join('|'),
})

const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, {
  headers: { 'User-Agent': UA },
})
if (!res.ok) throw new Error(`HTTP ${res.status}`)

const json = await res.json()
const pages = Object.values(json.query?.pages ?? {})

const rows = []
for (const [local, title] of files) {
  const target = title.replace(/_/g, ' ').toLowerCase()
  const page = pages.find(
    (item) => item.title.replace(/_/g, ' ').toLowerCase() === target,
  )
  const info = page?.imageinfo?.[0]
  const meta = info?.extmetadata ?? {}
  const artist = stripHtml(meta.Artist?.value ?? '') || 'Unknown'
  const license = stripHtml(meta.LicenseShortName?.value ?? '') || 'See source'
  const source =
    info?.descriptionurl ??
    `https://commons.wikimedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`
  rows.push({ local, title, artist, license, source })
  console.log(`${local} — ${artist} — ${license}`)
}

const table = rows
  .map(
    (row) =>
      `| \`${row.local}\` | [${row.title.replace('File:', '')}](${row.source}) | ${row.artist} | ${row.license} |`,
  )
  .join('\n')

const markdown = `# Image credits

All photographs are stored locally in \`public/\` and are served from this repository — no external image requests are made at runtime. They were downloaded from [Wikimedia Commons](https://commons.wikimedia.org/); each file remains under the license listed on its source page.

| Local file | Original Commons file | Author | License |
| --- | --- | --- | --- |
${table}
`

writeFileSync('docs/IMAGE-CREDITS.md', markdown)
console.log('\nWrote docs/IMAGE-CREDITS.md')

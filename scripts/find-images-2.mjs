const queries = [
  ['backpack', 'canvas rucksack'],
  ['mug', 'enamel mug'],
  ['journal-1', 'carpentry workshop bench'],
  ['journal-2', 'sharpening stone knife'],
  ['journal-3', 'walnut tree'],
  ['workshop', 'woodworking shop'],
]

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

for (const [key, query] of queries) {
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query&generator=search' +
    `&gsrsearch=${encodeURIComponent('file:' + query)}&gsrnamespace=6&gsrlimit=6` +
    '&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=900&format=json'

  let json = null
  for (let attempt = 1; attempt <= 4 && !json; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA } })
      const text = await res.text()
      if (!text.startsWith('{')) throw new Error(text.slice(0, 80))
      json = JSON.parse(text)
    } catch (error) {
      console.log(`  (${key} attempt ${attempt} failed: ${error.message.slice(0, 60)})`)
      await sleep(4000)
    }
  }

  console.log(`\n### ${key} — "${query}"`)
  if (!json) {
    console.log('- no results (rate limited)')
    continue
  }

  const pages = Object.values(json.query?.pages ?? {})
  for (const page of pages) {
    const info = page.imageinfo?.[0]
    if (!info) continue
    if (!/jpeg|png|webp/.test(info.mime ?? '')) continue
    const src = (info.thumburl ?? info.url ?? '').split('?')[0]
    console.log(`- ${page.title} [${info.width}x${info.height}] ${src}`)
  }

  await sleep(2500)
}

const queries = [
  ['chisel', 'wood chisel set'],
  ['board', 'walnut cutting board'],
  ['apron', 'leather work apron'],
  ['level', 'spirit level tool'],
  ['coffee', 'pour over coffee dripper'],
  ['tote', 'canvas tote bag'],
  ['socks', 'wool socks'],
  ['pen', 'metal fountain pen'],
  ['toolbox', 'wooden tool chest'],
  ['towels', 'linen towels'],
  ['backpack', 'canvas backpack'],
  ['mug', 'enamel mug'],
  ['journal-1', 'woodworking workshop bench'],
  ['journal-2', 'knife sharpening whetstone'],
  ['journal-3', 'walnut tree forest'],
  ['workshop', 'carpenter workshop interior'],
]

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'

for (const [key, query] of queries) {
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query&generator=search' +
    `&gsrsearch=${encodeURIComponent('file:' + query)}&gsrnamespace=6&gsrlimit=6` +
    '&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=900&format=json'
  try {
    const res = await fetch(url, { headers: { 'User-Agent': UA } })
    const json = await res.json()
    const pages = Object.values(json.query?.pages ?? {})
    console.log(`\n### ${key} — "${query}"`)
    for (const page of pages) {
      const info = page.imageinfo?.[0]
      if (!info) continue
      const mime = info.mime ?? ''
      if (!mime.startsWith('image/')) continue
      if (!/jpeg|png|webp/.test(mime)) continue
      const src = (info.thumburl ?? info.url ?? '').split('?')[0]
      console.log(`- ${page.title} [${info.width}x${info.height}] ${src}`)
    }
  } catch (error) {
    console.log(`\n### ${key} — ERROR ${error.message}`)
  }
}

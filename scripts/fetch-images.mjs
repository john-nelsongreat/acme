import { mkdirSync, writeFileSync } from 'node:fs'

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'

const images = {
  'products/1': 'https://upload.wikimedia.org/wikipedia/commons/8/8d/Topmast_Studio_%28WORKSHOP%29_Swiss_Tools_at_the_workbench_Pfeil_Wood_Carving_Tools_Gouges%2C_Chisels%2C_Carving_Sets_%28pic.1%29.jpg',
  'products/2': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/End_grain_cutting_board.jpg/960px-End_grain_cutting_board.jpg',
  'products/3': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Leather_apron_%283649796198%29.jpg/960px-Leather_apron_%283649796198%29.jpg',
  'products/4': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Waterpass.jpg/960px-Waterpass.jpg',
  'products/5': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Manual_drip_%28pour-over%29_coffee.jpg/960px-Manual_drip_%28pour-over%29_coffee.jpg',
  'products/6': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Canvas_two-tone_tote_Navy_and_Natural7_%289038437258%29.jpg/960px-Canvas_two-tone_tote_Navy_and_Natural7_%289038437258%29.jpg',
  'products/7': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Hand-knitted_Himachali_socks%2C1.jpg/960px-Hand-knitted_Himachali_socks%2C1.jpg',
  'products/8': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Kyuseido_Japan-based_fountain_pen_CY_Maki-e_Urushi_craft.jpg/960px-Kyuseido_Japan-based_fountain_pen_CY_Maki-e_Urushi_craft.jpg',
  'products/9': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Gerstner_Chest_2.jpg/960px-Gerstner_Chest_2.jpg',
  'products/10': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Hand-embroidered_linen_towels.jpg/960px-Hand-embroidered_linen_towels.jpg',
  'products/11': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Backpack_small.jpg/960px-Backpack_small.jpg',
  'products/12': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Enamel_cup_and_rusty_axe_%28Unsplash%29.jpg/960px-Enamel_cup_and_rusty_axe_%28Unsplash%29.jpg',
  'journal/1': 'https://upload.wikimedia.org/wikipedia/commons/a/af/Making_benches_in_a_carpentry_workshop.jpg',
  'journal/2': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Knife_sharpening_stones.jpg/960px-Knife_sharpening_stones.jpg',
  'journal/3': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Juglans_regia_2009_G2.jpg/960px-Juglans_regia_2009_G2.jpg',
  'workshop': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Woodworking_shop_Vallila_tram_depot.jpg/960px-Woodworking_shop_Vallila_tram_depot.jpg',
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function extensionFor(buffer) {
  if (buffer[0] === 0xff && buffer[1] === 0xd8) return 'jpg'
  if (buffer[0] === 0x89 && buffer[1] === 0x50) return 'png'
  if (
    buffer[0] === 0x52 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x46
  ) {
    return 'webp'
  }
  return null
}

mkdirSync('public/products', { recursive: true })
mkdirSync('public/journal', { recursive: true })

const manifest = {}
let failures = 0

for (const [key, url] of Object.entries(images)) {
  const folder = key.includes('/') ? `public/${key.split('/')[0]}` : 'public'
  const name = key.includes('/') ? key.split('/')[1] : key
  let saved = false

  for (let attempt = 1; attempt <= 4 && !saved; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': UA, Accept: 'image/*' },
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const buffer = Buffer.from(await res.arrayBuffer())
      const ext = extensionFor(buffer)
      if (!ext) throw new Error('not an image')
      if (buffer.length < 15000) throw new Error(`too small (${buffer.length} bytes)`)
      const path = `${folder}/${name}.${ext}`
      writeFileSync(path, buffer)
      manifest[key] = `/${folder.replace('public/', '')}/${name}.${ext}`
      console.log(`OK   ${path}  ${(buffer.length / 1024).toFixed(0)} KB`)
      saved = true
    } catch (error) {
      console.log(`retry ${key} (${attempt}): ${error.message}`)
      await sleep(3000)
    }
  }

  if (!saved) {
    failures++
    console.log(`FAIL ${key}`)
  }
  await sleep(600)
}

writeFileSync('public/images-manifest.json', JSON.stringify(manifest, null, 2))
console.log(`\n${Object.keys(manifest).length}/${Object.keys(images).length} downloaded`)
if (failures > 0) process.exit(1)

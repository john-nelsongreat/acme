const tests = [
  {
    name: 'unsplash-napi',
    url: 'https://unsplash.com/napi/search/photos?query=chisel&per_page=3&orientation=squarish',
  },
  {
    name: 'commons-api',
    url: 'https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=file:woodworking%20chisel&gsrnamespace=6&gsrlimit=3&prop=imageinfo&iiprop=url&iiurlwidth=800&format=json',
  },
]

for (const test of tests) {
  try {
    const res = await fetch(test.url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
        Accept: 'application/json',
      },
    })
    const text = await res.text()
    console.log(`${test.name}: HTTP ${res.status}, ${text.length} chars`)
    if (test.name === 'unsplash-napi' && res.ok) {
      const json = JSON.parse(text)
      console.log(
        '  results:',
        (json.results ?? []).map((r) => r.urls?.raw?.split('?')[0]).slice(0, 3),
      )
    }
    if (test.name === 'commons-api' && res.ok) {
      const json = JSON.parse(text)
      const pages = Object.values(json.query?.pages ?? {})
      console.log(
        '  files:',
        pages.map((p) => p.imageinfo?.[0]?.thumburl ?? p.imageinfo?.[0]?.url).slice(0, 3),
      )
    }
  } catch (error) {
    console.log(`${test.name}: ERROR ${error.message}`)
  }
}

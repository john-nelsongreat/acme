import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
import ProductImage from '../components/ProductImage'
import PostArt from '../components/PostArt'
import { categories, products } from '../util/products'
import { posts } from '../util/posts'
import { notify } from '../util/toast'
import { useVersion } from '../util/version'
import { asset } from '../util/asset'
import type { Category } from '../types'

type Sort = 'featured' | 'price-asc' | 'price-desc' | 'rating'

const sortLabels: Record<Sort, string> = {
  featured: 'Featured',
  'price-asc': 'Price: low to high',
  'price-desc': 'Price: high to low',
  rating: 'Top rated',
}

export default function HomePage() {
  const [query, setQuery] = useState('')
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryParam = searchParams.get('category')
  const initialCategory: Category | 'All' = categories.includes(
    categoryParam as Category,
  )
    ? (categoryParam as Category)
    : 'All'
  const [category, setCategory] = useState<Category | 'All'>(initialCategory)
  const [sort, setSort] = useState<Sort>('featured')
  const [email, setEmail] = useState('')
  const version = useVersion()

  useEffect(() => {
    const next = searchParams.get('category')
    if (next && categories.includes(next as Category)) {
      setCategory(next as Category)
    }
  }, [searchParams])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = products.filter((product) => {
      const matchesCategory = category === 'All' || product.category === category
      const haystack = `${product.name} ${product.description} ${product.category}`.toLowerCase()
      const matchesQuery = !q || haystack.includes(q)
      return matchesCategory && matchesQuery
    })

    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price)
        break
      case 'rating':
        list = [...list].sort((a, b) => b.rating - a.rating)
        break
      default:
        break
    }
    return list
  }, [query, category, sort])

  const heroA = products[0]
  const heroB = products[10]
  const journalPosts = posts.slice(0, 3)

  const chooseCategory = (option: Category | 'All') => {
    setCategory(option)
    const next = new URLSearchParams(searchParams)
    if (option === 'All') next.delete('category')
    else next.set('category', option)
    setSearchParams(next, { replace: true })
  }

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.trim()) return
    notify("You're on the list — welcome to the workshop")
    setEmail('')
  }

  return (
    <div className="min-h-screen bg-cream">
      <Header />

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-2 lg:pb-24 lg:pt-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Est. 1987 · Portland, Oregon
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Tools and goods for people who make things.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone-600">
              Thoughtfully sourced, honestly priced, and built to be used for
              decades — not seasons. Every piece is chosen by the people who
              use it in the shop.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#shop"
                className="rounded-full bg-ink px-7 py-3 text-sm font-semibold text-cream transition-colors hover:bg-accent"
              >
                Shop the collection
              </a>
              <a
                href="#about"
                className="rounded-full border border-stone-300 px-7 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                Our story
              </a>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-stone-500">
              <span className="flex items-center gap-2">
                <span className="text-amber-500">★★★★★</span> 4.8 from 2,400+ orders
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4 rounded-3xl border border-stone-200 bg-gradient-to-br from-amber-100 via-orange-50 to-stone-100 p-5 shadow-xl">
              <Link to={`/product/${heroA.id}`} className="group block">
                <ProductImage
                  product={heroA}
                  eager
                  className="aspect-square w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </Link>
              <div className="flex flex-col gap-4">
                <Link to={`/product/${heroB.id}`} className="group block">
                  <ProductImage
                    product={heroB}
                    eager
                    className="aspect-square w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </Link>
                <Link
                  to={`/product/${heroA.id}`}
                  className="flex flex-1 flex-col justify-center rounded-2xl bg-ink p-4 text-cream transition-colors hover:bg-stone-800"
                >
                  <p className="text-[10px] uppercase tracking-[0.18em] text-stone-400">
                    Workshop pick
                  </p>
                  <p className="mt-1 font-display text-base leading-tight">
                    {heroA.name}
                  </p>
                  <p className="mt-1 text-sm text-stone-300">$64.00</p>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="border-y border-stone-200 bg-white/60">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-6 text-center text-xs font-medium text-stone-600 sm:px-6 md:grid-cols-4">
            <Link to="/shipping" className="transition-colors hover:text-accent">
              🚚 Free shipping over $75
            </Link>
            <Link to="/returns" className="transition-colors hover:text-accent">
              ↩️ 30-day returns, no questions
            </Link>
            <Link to="/repairs" className="transition-colors hover:text-accent">
              🔧 Lifetime repairs on all goods
            </Link>
            <Link to="/about" className="transition-colors hover:text-accent">
              🌲 Small batches, made to last
            </Link>
          </div>
        </section>

        {/* Shop */}
        <section id="shop" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                The shop
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Everything on the workshop shelf
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-stone-500">
              {visible.length} {visible.length === 1 ? 'item' : 'items'} · Ships
              within two business days from Portland.
            </p>
          </div>

          {/* Filters */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {(['All', ...categories] as const).map((option) => {
                const active = category === option
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => chooseCategory(option)}
                    className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                      active
                        ? 'border-ink bg-ink text-cream'
                        : 'border-stone-300 bg-white text-stone-600 hover:border-ink hover:text-ink'
                    }`}
                  >
                    {option}
                  </button>
                )
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="relative">
                <span className="sr-only">Search products</span>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search the shelf…"
                  className="w-full rounded-full border border-stone-300 bg-white py-2 pl-10 pr-4 text-sm outline-none transition-colors focus:border-ink sm:w-56"
                />
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400">
                  🔍
                </span>
              </label>

              <label className="flex items-center gap-2 text-sm text-stone-500">
                <span className="hidden sm:inline">Sort</span>
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value as Sort)}
                  className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm text-ink outline-none transition-colors focus:border-ink"
                >
                  {(Object.keys(sortLabels) as Sort[]).map((option) => (
                    <option key={option} value={option}>
                      {sortLabels[option]}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {/* Grid */}
          {visible.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-stone-300 bg-white/60 px-6 py-16 text-center">
              <p className="text-4xl">🧐</p>
              <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                Nothing matches that search
              </h3>
              <p className="mt-1 text-sm text-stone-500">
                Try a different term, or clear the filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  chooseCategory('All')
                }}
                className="mt-5 rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-accent"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24 bg-ink py-16 text-cream lg:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
                Our story
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Started in a garage. Still smells like one.
              </h2>
              <div className="mt-5 space-y-4 text-stone-300">
                <p className="leading-relaxed">
                  ACME Workshop began in 1987 with a borrowed lathe, a stack of
                  walnut offcuts, and a stubborn belief that the things you use
                  every day should outlive you.
                </p>
                <p className="leading-relaxed">
                  Four decades later, we still source from the same mills and
                  tanneries, still test everything in the shop before it goes on
                  the shelf, and still fix anything we sell — for life.
                </p>
                <p className="text-sm text-stone-500">— The ACME Workshop crew</p>
              </div>
              <Link
                to="/about"
                className="mt-6 inline-block rounded-full border border-stone-600 px-6 py-2.5 text-sm font-semibold text-cream transition-colors hover:border-amber-400 hover:text-amber-300"
              >
                Read the full story →
              </Link>
            </div>
            <div className="overflow-hidden rounded-3xl border border-stone-700">
              {version === 'v2' ? (
                <img
                  src={asset('/workshop.jpg')}
                  alt="Inside the ACME Workshop"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <div className="grid aspect-[4/3] w-full place-items-center bg-gradient-to-br from-amber-200 via-orange-200 to-stone-400 text-8xl">
                  🛠️
                </div>
              )}
              <p className="bg-stone-900 px-5 py-3 text-xs text-stone-400">
                The bench at 6:40 a.m., before anyone has made coffee.
              </p>
            </div>
          </div>
        </section>

        {/* Journal */}
        <section id="journal" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                From the bench
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                The Workshop Journal
              </h2>
            </div>
            <Link
              to="/journal"
              className="text-sm font-semibold text-accent hover:underline"
            >
              Read all entries →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {journalPosts.map((post) => (
              <article
                key={post.slug}
                className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <Link to={`/journal/${post.slug}`} className="block">
                  <div className="h-36 overflow-hidden">
                    <PostArt post={post} />
                  </div>
                </Link>
                <div className="p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-accent">
                    {post.tag}
                  </p>
                  <Link to={`/journal/${post.slug}`}>
                    <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="mt-2 text-sm leading-relaxed text-stone-500">
                    {post.excerpt}
                  </p>
                  <Link
                    to={`/journal/${post.slug}`}
                    className="mt-4 inline-block text-sm font-semibold text-ink transition-colors group-hover:text-accent"
                  >
                    Read more →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Newsletter */}
        <section
          id="newsletter"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-16 sm:px-6 lg:pb-24"
        >
          <div className="rounded-3xl border border-stone-200 bg-gradient-to-br from-amber-50 to-orange-50 px-6 py-12 text-center sm:px-12">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              New goods, first dibs
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-stone-600">
              One short letter a month: what came off the bench, what is on
              sale, and one thing worth reading. No noise.
            </p>
            <form
              onSubmit={handleSubscribe}
              className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-full border border-stone-300 bg-white px-5 py-3 text-sm outline-none transition-colors focus:border-ink"
              />
              <button
                type="submit"
                className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-accent"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

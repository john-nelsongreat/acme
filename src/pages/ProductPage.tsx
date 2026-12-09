import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
import ProductImage from '../components/ProductImage'
import { products } from '../util/products'
import { addToCart } from '../util/cart'
import { money } from '../util/format'
import { notify } from '../util/toast'

export default function ProductPage() {
  const { id } = useParams<{ id: string }>()
  const product = products.find((item) => item.id === Number(id))
  const [quantity, setQuantity] = useState(1)

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col bg-cream">
        <Header />
        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-24 text-center">
          <p className="text-5xl">🔍</p>
          <h1 className="mt-4 font-display text-3xl font-semibold text-ink">
            We couldn&apos;t find that item
          </h1>
          <p className="mt-2 text-stone-500">
            It may have sold out or moved off the shelf.
          </p>
          <Link
            to="/"
            className="mt-6 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-accent"
          >
            Back to the shop
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3)

  const handleAdd = () => {
    addToCart(product, quantity)
    notify(`${quantity} × ${product.name} added to cart`)
  }

  const stars = Math.round(product.rating)

  return (
    <div className="min-h-screen bg-cream">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
        <nav className="text-sm text-stone-500">
          <Link to="/#shop" className="transition-colors hover:text-ink">
            Shop
          </Link>
          <span className="mx-2">/</span>
          <Link
            to={`/?category=${product.category}#shop`}
            className="transition-colors hover:text-ink"
          >
            {product.category}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{product.name}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="self-start overflow-hidden rounded-3xl border border-stone-200 bg-stone-100 shadow-sm">
            <ProductImage
              product={product}
              eager
              className="aspect-square w-full object-cover"
            />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {product.category}
              {product.badge ? ` · ${product.badge}` : ''}
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-3 flex items-center gap-3 text-sm text-stone-500">
              <span className="text-amber-500">
                {'★'.repeat(stars)}
                {'☆'.repeat(5 - stars)}
              </span>
              <span>
                {product.rating.toFixed(1)} · {product.reviews} reviews
              </span>
            </div>

            <p className="mt-6 text-2xl font-semibold text-ink">
              {money(product.price)}
            </p>
            <p className="mt-4 leading-relaxed text-stone-600">
              {product.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center rounded-full border border-stone-300 bg-white">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  className="grid h-11 w-11 place-items-center rounded-l-full text-lg text-stone-600 transition-colors hover:text-ink"
                >
                  −
                </button>
                <span className="w-10 text-center text-sm font-semibold text-ink">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((value) => Math.min(99, value + 1))}
                  className="grid h-11 w-11 place-items-center rounded-r-full text-lg text-stone-600 transition-colors hover:text-ink"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-accent sm:flex-none"
              >
                Add to cart — {money(product.price * quantity)}
              </button>
            </div>

            <div className="mt-8 grid gap-3 rounded-2xl border border-stone-200 bg-white p-5 text-sm text-stone-600 sm:grid-cols-2">
              <p className="flex items-center gap-2">🚚 Free shipping over $75</p>
              <p className="flex items-center gap-2">↩️ 30-day returns</p>
              <p className="flex items-center gap-2">🔧 Lifetime repairs</p>
              <p className="flex items-center gap-2">🌲 Made in small batches</p>
            </div>

            <dl className="mt-8 divide-y divide-stone-200 border-y border-stone-200 text-sm">
              <div className="flex justify-between py-3">
                <dt className="text-stone-500">SKU</dt>
                <dd className="font-medium text-ink">
                  ACME-{String(product.id).padStart(4, '0')}
                </dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-stone-500">Category</dt>
                <dd className="font-medium text-ink">{product.category}</dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-stone-500">Ships</dt>
                <dd className="font-medium text-ink">Within 2 business days</dd>
              </div>
            </dl>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-20">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                More from {product.category}
              </h2>
              <Link
                to={`/?category=${product.category}#shop`}
                className="text-sm font-semibold text-accent hover:underline"
              >
                See all →
              </Link>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}
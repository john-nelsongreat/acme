import { Link } from 'react-router-dom'
import { addToCart } from '../util/cart'
import { money } from '../util/format'
import { notify } from '../util/toast'
import type { Product } from '../types'

const badgeStyles: Record<string, string> = {
  New: 'bg-emerald-600 text-white',
  Bestseller: 'bg-amber-500 text-stone-900',
  Limited: 'bg-stone-900 text-cream',
}

export default function ProductCard({ product }: { product: Product }) {
  const handleAdd = () => {
    addToCart(product)
    notify(`${product.name} added to cart`)
  }

  return (
    <article className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-stone-100">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {product.badge && (
            <span
              className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${badgeStyles[product.badge] ?? 'bg-white text-ink'}`}
            >
              {product.badge}
            </span>
          )}
        </div>
      </Link>

      <div className="p-4">
        <div className="flex items-center justify-between text-xs text-stone-500">
          <span>{product.category}</span>
          <span>
            ★ {product.rating.toFixed(1)}{' '}
            <span className="text-stone-400">({product.reviews})</span>
          </span>
        </div>

        <Link to={`/product/${product.id}`}>
          <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
            {product.name}
          </h3>
        </Link>

        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-lg font-semibold text-ink">
            {money(product.price)}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            className="rounded-full bg-ink px-4 py-2 text-xs font-semibold text-cream transition-colors hover:bg-accent"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  )
}
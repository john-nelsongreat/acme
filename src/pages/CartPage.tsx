import { Link, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductImage from '../components/ProductImage'
import {
  clearCart,
  deleteFromCart,
  removeFromCart,
  setQuantity,
  useCart,
} from '../util/cart'
import { money } from '../util/format'

const FREE_SHIPPING = 75

export default function CartPage() {
  const { cart, cartCount, subtotal } = useCart()
  const navigate = useNavigate()

  const shipping = subtotal >= FREE_SHIPPING || subtotal === 0 ? 0 : 6.95
  const total = subtotal + shipping
  const remaining = Math.max(0, FREE_SHIPPING - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING) * 100)

  if (cart.length === 0) {
    return (
      <div className="flex min-h-screen flex-col bg-cream">
        <Header />
        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-24 text-center">
          <p className="text-6xl">🛒</p>
          <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink">
            Your cart is empty
          </h1>
          <p className="mt-2 max-w-sm text-stone-500">
            The shelf is full of good things. Go find something worth keeping.
          </p>
          <Link
            to="/"
            className="mt-7 rounded-full bg-ink px-7 py-3 text-sm font-semibold text-cream transition-colors hover:bg-accent"
          >
            Continue shopping
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Your cart
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {cartCount} {cartCount === 1 ? 'item' : 'items'} on the bench
            </h1>
          </div>
          <Link
            to="/"
            className="text-sm font-semibold text-accent hover:underline"
          >
            ← Keep shopping
          </Link>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
          {/* Line items */}
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
              >
                <Link
                  to={`/product/${item.id}`}
                  className="shrink-0 overflow-hidden rounded-xl"
                >
                  <ProductImage
                    product={item}
                    className="h-24 w-24 object-cover"
                  />
                </Link>

                <div className="min-w-0 flex-1">
                  <Link
                    to={`/product/${item.id}`}
                    className="font-display text-lg font-semibold text-ink hover:text-accent"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-0.5 text-xs uppercase tracking-widest text-stone-400">
                    {item.category}
                  </p>
                  <p className="mt-1 text-sm text-stone-500">
                    {money(item.price)} each
                  </p>
                </div>

                <div className="flex items-center justify-between gap-6 sm:flex-col sm:items-end">
                  <div className="flex items-center rounded-full border border-stone-300 bg-white">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => removeFromCart(item.id)}
                      className="grid h-9 w-9 place-items-center rounded-l-full text-stone-600 transition-colors hover:text-ink"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm font-semibold text-ink">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => setQuantity(item.id, item.quantity + 1)}
                      className="grid h-9 w-9 place-items-center rounded-r-full text-stone-600 transition-colors hover:text-ink"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="font-semibold text-ink">
                      {money(item.subtotal)}
                    </p>
                    <button
                      type="button"
                      onClick={() => deleteFromCart(item.id)}
                      className="mt-1 text-xs font-medium text-stone-400 transition-colors hover:text-red-600"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-medium text-stone-400 transition-colors hover:text-red-600"
            >
              Clear the whole cart
            </button>
          </div>

          {/* Summary */}
          <aside className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <h2 className="font-display text-xl font-semibold text-ink">
              Order summary
            </h2>

            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span className="font-medium text-ink">{money(subtotal)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Shipping</span>
                <span className="font-medium text-ink">
                  {shipping === 0 ? 'Free' : money(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Tax</span>
                <span className="text-stone-400">Calculated at checkout</span>
              </div>
            </div>

            {remaining > 0 ? (
              <div className="mt-5">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200">
                  <div
                    className="h-full rounded-full bg-accent transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-stone-500">
                  You&apos;re {money(remaining)} away from free shipping.
                </p>
              </div>
            ) : (
              <p className="mt-5 rounded-xl bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-700">
                🎉 You&apos;ve unlocked free shipping.
              </p>
            )}

            <div className="mt-5 flex justify-between border-t border-stone-200 pt-5">
              <span className="font-semibold text-ink">Total</span>
              <span className="font-display text-2xl font-semibold text-ink">
                {money(total)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="mt-5 w-full rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-accent"
            >
              Proceed to checkout
            </button>

            <p className="mt-4 text-center text-xs text-stone-400">
              Secure demo checkout · No real payment is taken
            </p>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  )
}
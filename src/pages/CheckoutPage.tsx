import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductImage from '../components/ProductImage'
import { clearCart, useCart } from '../util/cart'
import { money } from '../util/format'
import { notify } from '../util/toast'
import type { FormEvent } from 'react'

const field =
  'mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-stone-400 focus:border-ink'

const label = 'block text-sm font-medium text-stone-700'

type PlacedOrder = {
  number: string
  email: string
  total: number
  items: number
}

export default function CheckoutPage() {
  const { cart, cartCount, subtotal } = useCart()
  const [placed, setPlaced] = useState<PlacedOrder | null>(null)

  const shipping = subtotal >= 75 ? 0 : 6.95
  const total = subtotal + shipping

  if (cart.length === 0 && !placed) {
    return <Navigate to="/cart" replace />
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const email = String(data.get('email') ?? '')
    const number = `ACME-${Math.floor(100000 + Math.random() * 900000)}`
    setPlaced({ number, email, total, items: cartCount })
    clearCart()
    notify('Order placed — thank you!')
    window.scrollTo(0, 0)
  }

  if (placed) {
    return (
      <div className="flex min-h-screen flex-col bg-cream">
        <Header />
        <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-20 text-center">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-3xl">
            ✓
          </div>
          <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Thank you — your order is in.
          </h1>
          <p className="mt-3 max-w-md leading-relaxed text-stone-600">
            Order <span className="font-semibold text-ink">{placed.number}</span>{' '}
            · {placed.items} {placed.items === 1 ? 'item' : 'items'} ·{' '}
            {money(placed.total)}
          </p>
          <p className="mt-1 text-sm text-stone-500">
            A receipt is on its way to{' '}
            <span className="font-medium text-ink">{placed.email}</span>.
          </p>

          <div className="mt-8 w-full rounded-2xl border border-stone-200 bg-white p-6 text-left shadow-sm">
            <h2 className="font-display text-lg font-semibold text-ink">
              What happens next
            </h2>
            <ol className="mt-4 space-y-3 text-sm text-stone-600">
              <li className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-stone-100 text-xs font-semibold text-ink">
                  1
                </span>
                We pack your order by hand, usually within one business day.
              </li>
              <li className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-stone-100 text-xs font-semibold text-ink">
                  2
                </span>
                You get a tracking number as soon as it leaves Portland.
              </li>
              <li className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-stone-100 text-xs font-semibold text-ink">
                  3
                </span>
                Use it hard. If it ever fails, we repair it for life.
              </li>
            </ol>
          </div>

          <Link
            to="/"
            className="mt-8 rounded-full bg-ink px-7 py-3 text-sm font-semibold text-cream transition-colors hover:bg-accent"
          >
            Back to the shop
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
              Checkout
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Almost yours
            </h1>
          </div>
          <Link
            to="/cart"
            className="text-sm font-semibold text-accent hover:underline"
          >
            ← Back to cart
          </Link>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
          <form onSubmit={handleSubmit} className="space-y-8">
            <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <h2 className="font-display text-xl font-semibold text-ink">
                Contact
              </h2>
              <div className="mt-4">
                <label className={label} htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className={field}
                />
              </div>
            </section>

            <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <h2 className="font-display text-xl font-semibold text-ink">
                Shipping
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={label} htmlFor="firstName">
                    First name
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    required
                    autoComplete="given-name"
                    className={field}
                  />
                </div>
                <div>
                  <label className={label} htmlFor="lastName">
                    Last name
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    required
                    autoComplete="family-name"
                    className={field}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={label} htmlFor="address">
                    Address
                  </label>
                  <input
                    id="address"
                    name="address"
                    required
                    autoComplete="street-address"
                    placeholder="123 Workshop Lane"
                    className={field}
                  />
                </div>
                <div>
                  <label className={label} htmlFor="city">
                    City
                  </label>
                  <input
                    id="city"
                    name="city"
                    required
                    autoComplete="address-level2"
                    className={field}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={label} htmlFor="state">
                      State
                    </label>
                    <input
                      id="state"
                      name="state"
                      required
                      autoComplete="address-level1"
                      className={field}
                    />
                  </div>
                  <div>
                    <label className={label} htmlFor="zip">
                      ZIP
                    </label>
                    <input
                      id="zip"
                      name="zip"
                      required
                      inputMode="numeric"
                      autoComplete="postal-code"
                      className={field}
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-ink">
                  Payment
                </h2>
                <span className="rounded-full bg-stone-100 px-3 py-1 text-[11px] font-medium text-stone-500">
                  Demo — no real charge
                </span>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className={label} htmlFor="card">
                    Card number
                  </label>
                  <input
                    id="card"
                    name="card"
                    required
                    inputMode="numeric"
                    placeholder="4242 4242 4242 4242"
                    className={field}
                  />
                </div>
                <div>
                  <label className={label} htmlFor="expiry">
                    Expiry
                  </label>
                  <input
                    id="expiry"
                    name="expiry"
                    required
                    placeholder="MM/YY"
                    className={field}
                  />
                </div>
                <div>
                  <label className={label} htmlFor="cvc">
                    CVC
                  </label>
                  <input
                    id="cvc"
                    name="cvc"
                    required
                    inputMode="numeric"
                    placeholder="123"
                    className={field}
                  />
                </div>
              </div>
            </section>

            <button
              type="submit"
              className="w-full rounded-full bg-ink px-6 py-4 text-sm font-semibold text-cream transition-colors hover:bg-accent"
            >
              Place order — {money(total)}
            </button>
          </form>

          <aside className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <h2 className="font-display text-xl font-semibold text-ink">
              Your order
            </h2>

            <ul className="mt-5 space-y-4">
              {cart.map((item) => (
                <li key={item.id} className="flex items-center gap-3">
                  <div className="relative shrink-0">
                    <ProductImage
                      product={item}
                      className="h-14 w-14 rounded-xl object-cover"
                    />
                    <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[10px] font-bold text-cream">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink">
                      {item.name}
                    </p>
                    <p className="text-xs text-stone-400">{item.category}</p>
                  </div>
                  <span className="text-sm font-medium text-ink">
                    {money(item.subtotal)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-3 border-t border-stone-200 pt-5 text-sm">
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
              <div className="flex justify-between border-t border-stone-200 pt-3">
                <span className="font-semibold text-ink">Total</span>
                <span className="font-display text-xl font-semibold text-ink">
                  {money(total)}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  )
}
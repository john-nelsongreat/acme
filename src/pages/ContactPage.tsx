import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { notify } from '../util/toast'
import type { FormEvent } from 'react'

const field =
  'mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-stone-400 focus:border-ink'

const label = 'block text-sm font-medium text-stone-700'

export default function ContactPage() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSent(true)
    notify('Message sent — we will reply within one business day')
    event.currentTarget.reset()
  }

  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Company
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Talk to the workshop
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">
          Questions about an order, a repair, or a piece you are thinking about?
          A real person reads every message — usually the same one who made the
          thing.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={label} htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  autoComplete="name"
                  className={field}
                />
              </div>
              <div>
                <label className={label} htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={field}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={label} htmlFor="topic">
                  Topic
                </label>
                <select id="topic" name="topic" className={field}>
                  <option>Order question</option>
                  <option>Returns</option>
                  <option>Repairs</option>
                  <option>Product question</option>
                  <option>Wholesale</option>
                  <option>Something else</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className={label} htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  placeholder="Tell us what you need — order numbers help."
                  className={`${field} resize-y`}
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 rounded-full bg-ink px-7 py-3 text-sm font-semibold text-cream transition-colors hover:bg-accent"
            >
              Send message
            </button>

            {sent && (
              <p className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                ✓ Message sent. We reply within one business day, Monday through
                Friday.
              </p>
            )}
          </form>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-semibold text-ink">
                The shop
              </h2>
              <address className="mt-3 space-y-1 text-sm not-italic leading-relaxed text-stone-600">
                <p>2140 SE Division Street</p>
                <p>Portland, Oregon 97202</p>
              </address>
              <p className="mt-3 text-sm text-stone-500">
                Thursday–Saturday
                <br />
                10 a.m. – 4 p.m.
              </p>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-semibold text-ink">
                Direct lines
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-stone-600">
                <li>
                  <a
                    href="mailto:hello@acmeworkshop.com"
                    className="transition-colors hover:text-accent"
                  >
                    hello@acmeworkshop.com
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:repairs@acmeworkshop.com"
                    className="transition-colors hover:text-accent"
                  >
                    repairs@acmeworkshop.com
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+15035550142"
                    className="transition-colors hover:text-accent"
                  >
                    (503) 555-0142
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-ink p-6 text-sm leading-relaxed text-stone-300">
              <p className="font-display text-lg text-cream">Before you write</p>
              <p className="mt-2">
                Shipping, returns, repairs, and common questions are answered on
                their own pages — you may find what you need faster there.
              </p>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  )
}

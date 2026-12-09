import { Link } from 'react-router-dom'

const shopLinks = ['Tools', 'Home', 'Apparel', 'Accessories']

export default function Footer() {
  return (
    <footer className="mt-20 bg-ink text-stone-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-display text-xl font-semibold text-cream">
            ACME Workshop
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-stone-400">
            Tools and goods for people who make things. Sourced honestly, built
            to be used for decades — not seasons.
          </p>
          <p className="mt-6 text-xs uppercase tracking-widest text-stone-500">
            Est. 1987 · Portland, OR
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500">
            Shop
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {shopLinks.map((label) => (
              <li key={label}>
                <a href="/#shop" className="transition-colors hover:text-cream">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500">
            Company
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a href="/#about" className="transition-colors hover:text-cream">
                About us
              </a>
            </li>
            <li>
              <a href="/#journal" className="transition-colors hover:text-cream">
                Journal
              </a>
            </li>
            <li>
              <Link to="/" className="transition-colors hover:text-cream">
                Careers
              </Link>
            </li>
            <li>
              <a
                href="mailto:hello@acmeworkshop.com"
                className="transition-colors hover:text-cream"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500">
            Support
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/" className="transition-colors hover:text-cream">
                Shipping
              </Link>
            </li>
            <li>
              <Link to="/" className="transition-colors hover:text-cream">
                Returns
              </Link>
            </li>
            <li>
              <Link to="/" className="transition-colors hover:text-cream">
                Lifetime repairs
              </Link>
            </li>
            <li>
              <Link to="/" className="transition-colors hover:text-cream">
                FAQ
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-stone-500 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} ACME Workshop. All rights reserved.</p>
          <p>Made by hand, mostly. Built with care, always.</p>
        </div>
      </div>
    </footer>
  )
}
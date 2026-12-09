import { Link } from 'react-router-dom'

const shopLinks = [
  { label: 'Tools', to: '/?category=Tools#shop' },
  { label: 'Home', to: '/?category=Home#shop' },
  { label: 'Apparel', to: '/?category=Apparel#shop' },
  { label: 'Accessories', to: '/?category=Accessories#shop' },
]

const companyLinks = [
  { label: 'About us', to: '/about' },
  { label: 'Journal', to: '/journal' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
]

const supportLinks = [
  { label: 'Shipping', to: '/shipping' },
  { label: 'Returns', to: '/returns' },
  { label: 'Lifetime repairs', to: '/repairs' },
  { label: 'FAQ', to: '/faq' },
]

export default function Footer() {
  return (
    <footer className="mt-20 bg-ink text-stone-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          <Link
            to="/"
            className="font-display text-xl font-semibold text-cream transition-colors hover:text-amber-300"
          >
            ACME Workshop
          </Link>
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
            {shopLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className="transition-colors hover:text-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500">
            Company
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {companyLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className="transition-colors hover:text-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500">
            Support
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {supportLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className="transition-colors hover:text-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="mailto:hello@acmeworkshop.com"
                className="transition-colors hover:text-cream"
              >
                Email us
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-stone-500 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} ACME Workshop. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="transition-colors hover:text-stone-300">
              Privacy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-stone-300">
              Terms
            </Link>
            <p>Made by hand, mostly.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

import { Link } from 'react-router-dom'
import { useCart } from '../util/cart'

const navLinks = [
  { to: '/#shop', label: 'Shop' },
  { to: '/journal', label: 'Journal' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const { cartCount } = useCart()

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-base text-cream shadow-sm">
            🛠️
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-ink">
            ACME Workshop
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-stone-600 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/cart"
          className="relative inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink"
        >
          <span aria-hidden="true">🛒</span>
          <span className="hidden sm:inline">Cart</span>
          {cartCount > 0 && (
            <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold text-white">
              {cartCount}
            </span>
          )}
        </Link>
      </div>

      <nav className="flex items-center gap-5 overflow-x-auto border-t border-stone-200/80 px-4 py-2 text-sm font-medium text-stone-600 md:hidden">
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="whitespace-nowrap transition-colors hover:text-ink"
          >
            {link.label}
          </Link>
        ))}
        <Link
          to="/faq"
          className="whitespace-nowrap transition-colors hover:text-ink"
        >
          FAQ
        </Link>
      </nav>
    </header>
  )
}

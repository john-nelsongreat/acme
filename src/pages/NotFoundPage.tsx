import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <Header />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        <p className="font-display text-7xl font-semibold text-stone-300">404</p>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink">
          This shelf is empty
        </h1>
        <p className="mt-2 max-w-sm text-stone-500">
          The page you&apos;re looking for has been moved, sold out, or never
          existed in the first place.
        </p>
        <Link
          to="/"
          className="mt-7 rounded-full bg-ink px-7 py-3 text-sm font-semibold text-cream transition-colors hover:bg-accent"
        >
          Back to the workshop
        </Link>
      </main>
      <Footer />
    </div>
  )
}
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PostArt from '../components/PostArt'
import { posts } from '../util/posts'

export default function JournalPage() {
  const [featured, ...rest] = posts

  return (
    <div className="min-h-screen bg-cream">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          From the bench
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          The Workshop Journal
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">
          Notes on care, technique, and the people we buy from. Written by the
          crew, usually with sawdust on our hands.
        </p>

        <Link
          to={`/journal/${featured.slug}`}
          className="group mt-10 grid overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-md lg:grid-cols-2"
        >
          <div className="h-64 overflow-hidden lg:h-auto">
            <PostArt post={featured} />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-accent">
              {featured.tag} · Featured
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold leading-tight text-ink transition-colors group-hover:text-accent sm:text-3xl">
              {featured.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-500">
              {featured.excerpt}
            </p>
            <p className="mt-5 text-xs text-stone-400">
              {featured.date} · {featured.readTime}
            </p>
            <span className="mt-4 text-sm font-semibold text-ink">
              Read the entry →
            </span>
          </div>
        </Link>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <article
              key={post.slug}
              className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <Link to={`/journal/${post.slug}`} className="block">
                <div className="h-44 overflow-hidden">
                  <PostArt post={post} />
                </div>
              </Link>
              <div className="p-5">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-accent">
                  {post.tag}
                </p>
                <Link to={`/journal/${post.slug}`}>
                  <h2 className="mt-2 font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
                    {post.title}
                  </h2>
                </Link>
                <p className="mt-2 text-sm leading-relaxed text-stone-500">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex items-center justify-between text-xs text-stone-400">
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm">
          <h2 className="font-display text-2xl font-semibold text-ink">
            Want this in your inbox?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-stone-500">
            One letter a month: new goods, shop notes, and one thing worth
            reading.
          </p>
          <Link
            to="/#newsletter"
            className="mt-5 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-accent"
          >
            Subscribe to the letter
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  )
}

import { Link, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PostArt from '../components/PostArt'
import { getPost, posts } from '../util/posts'

export default function JournalPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const post = getPost(slug)

  if (!post) {
    return (
      <div className="flex min-h-screen flex-col bg-cream">
        <Header />
        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-24 text-center">
          <p className="text-5xl">📓</p>
          <h1 className="mt-4 font-display text-3xl font-semibold text-ink">
            That entry is not on the bench
          </h1>
          <p className="mt-2 max-w-sm text-stone-500">
            It may have been moved, or the link may be older than the post.
          </p>
          <Link
            to="/journal"
            className="mt-6 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-accent"
          >
            Back to the journal
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const related = posts.filter((item) => item.slug !== post.slug).slice(0, 2)

  return (
    <div className="min-h-screen bg-cream">
      <Header />

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-16">
        <Link
          to="/journal"
          className="text-sm font-semibold text-accent hover:underline"
        >
          ← All journal entries
        </Link>

        <p className="mt-8 text-[11px] font-semibold uppercase tracking-widest text-accent">
          {post.tag}
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-sm text-stone-400">
          {post.date} · {post.readTime} · By the ACME Workshop crew
        </p>

        <div className="mt-8 h-72 overflow-hidden rounded-3xl border border-stone-200 shadow-sm sm:h-96">
          <PostArt post={post} />
        </div>

        <article className="mt-8 space-y-5 text-lg leading-relaxed text-stone-700">
          {post.body.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </article>

        <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="font-display text-xl font-semibold text-ink">
            Made by the crew that wrote this
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            Every good in the shop is tested at this bench before it goes on the
            shelf. If you have a question about a technique or a product, the
            same people answer it.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              to="/#shop"
              className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-accent"
            >
              Shop the shelf
            </Link>
            <Link
              to="/contact"
              className="rounded-full border border-stone-300 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              Ask a question
            </Link>
          </div>
        </div>

        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-ink">
            Keep reading
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/journal/${item.slug}`}
                className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="h-36 overflow-hidden">
                  <PostArt post={item} />
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-accent">
                    {item.tag}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

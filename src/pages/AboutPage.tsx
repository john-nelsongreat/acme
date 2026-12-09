import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useVersion } from '../util/version'
import { asset } from '../util/asset'

const values = [
  {
    emoji: '🪵',
    title: 'Materials with a paper trail',
    body: 'We buy from mills and tanneries we can drive to, and we name them when someone asks. Slow-grown, air-dried, and never mystery wood.',
  },
  {
    emoji: '🔧',
    title: 'Repairable by design',
    body: 'Rivets, not glue. Screws, not staples. Every piece is built so it can be taken apart, fixed, and put back into service instead of replaced.',
  },
  {
    emoji: '⏳',
    title: 'Tested for a season',
    body: 'Nothing goes on the shelf until the crew has used it in the shop for three months. If it annoys us, it does not ship.',
  },
  {
    emoji: '🌲',
    title: 'Small batches, honestly priced',
    body: 'We would rather make two hundred good things than twenty thousand forgettable ones. The price reflects the work, not a marketing budget.',
  },
]

const timeline = [
  ['1987', 'A borrowed lathe in a garage on SE Division. First sale: twelve walnut cutting boards.'],
  ['1994', 'The shop moves into the old radiator warehouse. The coffee pot arrives shortly after.'],
  ['2003', 'Lifetime repairs become policy. It was already practice; we just wrote it down.'],
  ['2016', 'The journal starts as a single page taped to the wall. It gets out of hand.'],
  ['2026', 'Still on Division, still small, still sharpening things for free on Saturdays.'],
]

export default function AboutPage() {
  const version = useVersion()

  return (
    <div className="min-h-screen bg-cream">
      <Header />

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-2 lg:pb-24 lg:pt-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Our story · Est. 1987
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
              A workshop that would rather fix things than sell new ones.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone-600">
              ACME Workshop began with a borrowed lathe, a stack of walnut
              offcuts, and a stubborn belief that the things you use every day
              should outlive you. Four decades later, not much has changed except
              the size of the offcut pile.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/#shop"
                className="rounded-full bg-ink px-7 py-3 text-sm font-semibold text-cream transition-colors hover:bg-accent"
              >
                Shop the collection
              </Link>
              <Link
                to="/contact"
                className="rounded-full border border-stone-300 px-7 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                Visit the shop
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-stone-200 bg-stone-100 shadow-xl">
            {version === 'v2' ? (
              <img
                src={asset('/workshop.jpg')}
                alt="The ACME Workshop bench"
                className="aspect-[4/3] w-full object-cover"
              />
            ) : (
              <div className="grid aspect-[4/3] w-full place-items-center bg-gradient-to-br from-amber-100 via-orange-50 to-stone-200 text-8xl">
                🛠️
              </div>
            )}
            <p className="bg-white px-5 py-3 text-xs text-stone-500">
              The bench at 6:40 a.m., before anyone has made coffee.
            </p>
          </div>
        </section>

        <section className="border-y border-stone-200 bg-white/60">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 text-center sm:px-6 md:grid-cols-4">
            <div>
              <p className="font-display text-3xl font-semibold text-ink">39</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-stone-500">
                Years on Division
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-ink">2,400+</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-stone-500">
                Orders shipped
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-ink">100%</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-stone-500">
                Repaired, not replaced
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-ink">6</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-stone-500">
                People at the bench
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            What we believe
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Four rules we actually follow
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
              >
                <span className="text-3xl">{value.emoji}</span>
                <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {value.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-ink py-16 text-cream lg:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
              A short history
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Thirty-nine years, one street
            </h2>
            <ol className="mt-8 space-y-6">
              {timeline.map(([year, event]) => (
                <li key={year} className="flex gap-5">
                  <span className="w-14 shrink-0 font-display text-lg font-semibold text-amber-400">
                    {year}
                  </span>
                  <p className="border-l border-stone-700 pl-5 text-sm leading-relaxed text-stone-300">
                    {event}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="grid gap-8 rounded-3xl border border-stone-200 bg-white p-8 shadow-sm lg:grid-cols-2 lg:p-12">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
                Come by the bench
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                The shop is open Thursday through Saturday, 10 a.m. to 4 p.m.
                There is coffee on the bench, a sharpening stone out, and usually
                someone willing to talk about grain direction for longer than you
                intended.
              </p>
              <address className="mt-5 space-y-1 text-sm not-italic text-stone-600">
                <p>2140 SE Division Street</p>
                <p>Portland, Oregon 97202</p>
              </address>
            </div>
            <div className="flex flex-col justify-center gap-3">
              <Link
                to="/contact"
                className="rounded-full bg-ink px-6 py-3 text-center text-sm font-semibold text-cream transition-colors hover:bg-accent"
              >
                Send us a message
              </Link>
              <Link
                to="/careers"
                className="rounded-full border border-stone-300 px-6 py-3 text-center text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                Work with us
              </Link>
              <Link
                to="/journal"
                className="rounded-full border border-stone-300 px-6 py-3 text-center text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                Read the journal
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

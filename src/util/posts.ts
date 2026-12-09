import { asset } from './asset'

export type Post = {
  slug: string
  title: string
  excerpt: string
  tag: string
  emoji: string
  /** Real photograph (Version 2) */
  image: string
  date: string
  readTime: string
  body: string[]
}

export const posts: Post[] = [
  {
    slug: 'end-grain-board-care',
    title: 'How to care for an end-grain board',
    excerpt:
      'Oil it monthly, wax it quarterly, never soak it. A ten-minute routine that adds decades.',
    tag: 'Care guide',
    emoji: '🪵',
    image: asset('/journal/1.jpg'),
    date: 'November 12, 2026',
    readTime: '5 min read',
    body: [
      'An end-grain board is not fragile, but it does have opinions. The grain runs vertically, so the knife edge slips between the fibers instead of slicing across them. That is why your knives stay sharp longer — and why the board needs a little food now and then.',
      'Once a month, wash the board with warm water and a drop of mild soap, then dry it immediately with a towel. Never leave it standing in water and never put it in the dishwasher. Water is the only thing that can really hurt it; the wood will swell, the glue lines will complain, and the board will cup.',
      'When the surface starts to look dry — usually every four to six weeks in a working kitchen — apply a thin coat of food-safe mineral oil. Let it soak in overnight, wipe off whatever has not absorbed by morning, and buff it with a soft cloth. A board that has been neglected will drink up two or three coats before it is satisfied.',
      'Four times a year, finish with a beeswax-and-oil conditioner. Warm a teaspoon of it in your hands, rub it into the grain, let it sit for twenty minutes, then buff. The wax fills the pores and gives the board a soft sheen that sheds water beautifully.',
      'Store it flat or on edge, away from direct heat. If a corner ever dries out and lifts, bring it by the shop. We will sand it flat, re-oil it, and send it home for another decade of work — no charge, as with everything we sell.',
    ],
  },
  {
    slug: 'sharpening-demystified',
    title: 'Sharpening, demystified',
    excerpt:
      'You do not need ten stones. You need one, a strop, and the patience of a slow Sunday.',
    tag: 'Technique',
    emoji: '🔪',
    image: asset('/journal/2.jpg'),
    date: 'October 28, 2026',
    readTime: '7 min read',
    body: [
      'The sharpening industry would like you to believe that a drawer full of stones is the price of admission. It is not. A single combination stone — 1000 grit on one side, 6000 on the other — will take a dull chisel or kitchen knife all the way to shaving sharp.',
      'Start with the coarse side. Wet the stone, lay the bevel flat, and find the angle with two fingers under the blade. Push the edge across the stone as if you were trying to slice a thin shaving off the surface. Keep the angle steady. Ten passes, then check the edge: you are looking for a consistent scratch pattern all the way to the tip.',
      'Flip to the fine side and repeat, but with less pressure. This is the part people rush. The fine stone is not there to remove metal quickly; it is there to straighten the edge and polish out the scratches from the coarse grit. Slow, light passes. Let the stone do the work.',
      'Finish on a leather strop loaded with a little green compound. Ten passes per side, edge trailing. This removes the microscopic burr that forms on any sharpened edge and turns a merely sharp tool into one that bites into end grain and glides through paper.',
      'That is the whole system. One stone, one strop, five minutes a month. If you would rather watch it done once in person, we run a free sharpening clinic on the first Saturday of every month at the bench. Bring your dullest tool and your questions.',
    ],
  },
  {
    slug: 'where-our-walnut-comes-from',
    title: 'Where our walnut comes from',
    excerpt:
      'A visit to the family mill in the Willamette Valley that has supplied us since 1991.',
    tag: 'Sourcing',
    emoji: '🌲',
    image: asset('/journal/3.jpg'),
    date: 'October 3, 2026',
    readTime: '6 min read',
    body: [
      'The drive to the mill takes about an hour from the shop, south through the Willamette Valley, past hazelnut orchards and barns with roofs the color of wet slate. The last mile is gravel. If you pass the stand of old black walnut on the left, you have gone too far.',
      'The Hansen family has been milling hardwood here since 1978. We have bought from them since 1991 — longer than most of our current crew has been alive. The relationship predates email. It runs on handshakes, a shared coffee pot, and a standing order that has not changed much in thirty years.',
      'Their walnut is air-dried for two years before it ever touches a kiln. That patience is why the boards we make from it stay flat. Fast-dried lumber is cheaper and it moves for years afterward; slow-dried lumber has already done most of its moving before it becomes furniture.',
      'We buy the offcuts, too — the short boards and narrow strips that larger mills consider waste. They become cutting boards, tool handles, and the small boxes we sell at the holidays. Nothing worth using gets burned.',
      'The mill is a good reminder of why we do this the slow way. You cannot hurry a walnut tree, and you cannot hurry the people who know how to read one. Both take decades. Both are worth the wait.',
    ],
  },
  {
    slug: 'the-case-for-buying-once',
    title: 'The case for buying once',
    excerpt:
      'Cheap tools are expensive. A short argument for the things you will still be using in twenty years.',
    tag: 'Philosophy',
    emoji: '🧰',
    image: asset('/workshop.jpg'),
    date: 'September 15, 2026',
    readTime: '4 min read',
    body: [
      'There is a particular kind of math that happens in a hardware store. The $19 chisel set looks like a bargain next to the $89 one. But the $19 chisels will not hold an edge, so you will sharpen them constantly, then replace them, then buy the $89 set anyway. The cheap tool was a rental fee on the road to the good one.',
      'Buying once is not about spending the most money. It is about knowing what you actually need and then paying for the version that will not make you think about it again. The best tool is the one you reach for without hesitating because you know it will work.',
      'This is the standard we try to hold ourselves to on the shelf. Every product has to survive a season in our own shop before we will sell it. If it cannot take that, it does not belong here, no matter how good the margin looks.',
      'The other half of buying once is taking care of what you buy. Oil the board. Strop the knife. Store the chisels so the edges are not knocking against each other in a drawer. A little maintenance is the difference between a tool that lasts a decade and one that lasts a lifetime.',
      'We are not purists about this. Some things are meant to be cheap and disposable. But the tools you use every day — the knife, the board, the apron, the pen — those are worth getting right the first time.',
    ],
  },
]

export function getPost(slug: string | undefined): Post | undefined {
  return posts.find((post) => post.slug === slug)
}

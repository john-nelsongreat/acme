import Header from '../components/Header'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'

type InfoSection = {
  heading: string
  paragraphs: string[]
}

type InfoContent = {
  eyebrow: string
  title: string
  intro: string
  sections: InfoSection[]
}

const pages = {
  shipping: {
    eyebrow: 'Support',
    title: 'Shipping',
    intro:
      'Everything leaves our Portland bench within two business days, packed by hand in plastic-free materials.',
    sections: [
      {
        heading: 'Rates and delivery',
        paragraphs: [
          'Standard shipping is free on orders over $75 and a flat $6.95 on orders below that. Standard delivery takes 3–5 business days once your order leaves the shop.',
          'Expedited shipping is $18 and arrives in 1–2 business days. International shipping is a flat $28 with delivery in 7–14 business days; duties and taxes are the responsibility of the recipient.',
        ],
      },
      {
        heading: 'Tracking',
        paragraphs: [
          'You will receive a tracking number by email as soon as we print the label. If you do not see it within two business days, check your spam folder, then email us at hello@acmeworkshop.com and we will sort it out.',
        ],
      },
      {
        heading: 'Packaging',
        paragraphs: [
          'We ship in recycled kraft boxes with paper tape and paper cushioning. No plastic film, no foam peanuts. If a box arrives damaged, send us a photo and we will make it right.',
        ],
      },
      {
        heading: 'Lost or delayed orders',
        paragraphs: [
          'If tracking has not moved in five business days, contact us within 30 days of your order date. We will open a claim with the carrier and either replace the order or refund it — your choice.',
        ],
      },
    ],
  },
  returns: {
    eyebrow: 'Support',
    title: 'Returns & exchanges',
    intro:
      'Thirty days, no questions, and a prepaid label on us. If it is not right, send it back.',
    sections: [
      {
        heading: 'The 30-day window',
        paragraphs: [
          'You have 30 days from delivery to return unused, unwashed items in their original condition. We will email you a prepaid return label for domestic orders. Refunds are issued to the original payment method within five business days of the item arriving back at the shop.',
        ],
      },
      {
        heading: 'Exchanges',
        paragraphs: [
          'Need a different size or color? Start the return, then place a new order for the item you want. That is the fastest way to make sure it does not sell out while your return is in transit.',
        ],
      },
      {
        heading: 'What cannot be returned',
        paragraphs: [
          'Final-sale items, gift cards, and anything visibly used beyond normal inspection. If you are unsure, email us before you ship it back — we would rather answer a question than process a return you did not need to make.',
        ],
      },
      {
        heading: 'Start a return',
        paragraphs: [
          'Email returns@acmeworkshop.com with your order number and the item you would like to return. We will reply within one business day with a label and instructions.',
        ],
      },
    ],
  },
  repairs: {
    eyebrow: 'Support',
    title: 'Lifetime repairs',
    intro:
      'If it ever fails because of how it was made, we fix it. Free, for as long as you own it.',
    sections: [
      {
        heading: 'What is covered',
        paragraphs: [
          'Structural failures, broken hardware, failed stitching, loose handles, cracked welds, and anything else that points to a problem in materials or workmanship. If we made it and it broke doing the job it was made for, we will repair or replace it.',
        ],
      },
      {
        heading: 'What is not covered',
        paragraphs: [
          'Cosmetic wear, damage from misuse or modification, and lost items. A patina is not a defect. A chisel dropped on concrete is a hard day, not a warranty claim — though we will still sharpen it for you.',
        ],
      },
      {
        heading: 'How to request a repair',
        paragraphs: [
          'Email repairs@acmeworkshop.com with a photo, a short description of what happened, and your order number if you have it. We will send a prepaid label. Most repairs are completed within two to three weeks, and we will keep you posted at every step.',
        ],
      },
      {
        heading: 'Bring it by',
        paragraphs: [
          'Local? Bring it to the shop Thursday through Saturday, 10 a.m. to 4 p.m. Most small repairs — a loose rivet, a dull edge, a wobbly handle — can be done while you wait.',
        ],
      },
    ],
  },
  faq: {
    eyebrow: 'Support',
    title: 'Frequently asked questions',
    intro:
      'Short answers to the things people ask us most often. If yours is not here, write to us.',
    sections: [
      {
        heading: 'Where are your products made?',
        paragraphs: [
          'Most are made in our Portland, Oregon workshop. A small number — the socks, the enamel mugs, some leather goods — come from partner workshops we have worked with for years. Every maker is named on the product page when you are browsing the shelf.',
        ],
      },
      {
        heading: 'How long will my order take to ship?',
        paragraphs: [
          'Orders leave the shop within two business days. Standard delivery is 3–5 business days after that. You will get tracking as soon as the label is printed.',
        ],
      },
      {
        heading: 'Do you ship internationally?',
        paragraphs: [
          'Yes. International shipping is a flat $28 with delivery in 7–14 business days. Duties and import taxes are the responsibility of the recipient.',
        ],
      },
      {
        heading: 'Is this a real store?',
        paragraphs: [
          'This is a demonstration storefront. The products, prices, and checkout are fictional, and no payment is ever taken. Everything else — the cart, the forms, the pages — works exactly as it would in a real shop.',
        ],
      },
      {
        heading: 'Can I visit the workshop?',
        paragraphs: [
          'Yes. We are open Thursday through Saturday, 10 a.m. to 4 p.m., at 2140 SE Division Street in Portland. There is coffee on the bench and usually someone sharpening something.',
        ],
      },
      {
        heading: 'Do you offer gift wrapping?',
        paragraphs: [
          'We do — kraft paper, cotton twine, and a handwritten card. Add a note at checkout and we will take care of the rest at no charge.',
        ],
      },
    ],
  },
  careers: {
    eyebrow: 'Company',
    title: 'Careers',
    intro:
      'We are a small crew of makers, packers, and one very patient bookkeeper. Sometimes we have room for one more.',
    sections: [
      {
        heading: 'Bench woodworker — full time',
        paragraphs: [
          'You will mill, shape, sand, and finish small runs of boards, handles, and boxes. We are looking for someone with two or more years of shop experience, a good eye for grain, and the patience to do the last ten percent properly. Portland, on site.',
        ],
      },
      {
        heading: 'Customer care lead — part time',
        paragraphs: [
          'You will answer questions, process returns, coordinate repairs, and be the voice of the workshop in someone’s inbox. Strong writing, genuine curiosity, and a tolerance for the occasional very specific question about wax are all required.',
        ],
      },
      {
        heading: 'Studio apprentice — seasonal',
        paragraphs: [
          'A paid, 12-week apprenticeship for someone early in a woodworking path. You will work alongside the bench crew, learn our finishing process end to end, and leave with a piece of your own. No formal experience required; a portfolio of any kind is welcome.',
        ],
      },
      {
        heading: 'How to apply',
        paragraphs: [
          'Email jobs@acmeworkshop.com with the role in the subject line, a short note about why this work appeals to you, and anything you have made that you are proud of. We read every application ourselves.',
        ],
      },
    ],
  },
  privacy: {
    eyebrow: 'Legal',
    title: 'Privacy',
    intro:
      'We collect as little as we can, keep it to ourselves, and never sell it. Here is the plain-English version.',
    sections: [
      {
        heading: 'What we collect',
        paragraphs: [
          'When you place a demo order we collect the name, email, and shipping details you enter. When you browse, we store your cart and your preferred site version in your browser’s local storage. We do not run third-party analytics or advertising trackers on this site.',
        ],
      },
      {
        heading: 'How we use it',
        paragraphs: [
          'Order details are used only to confirm and fulfill the order. Email addresses submitted to the newsletter are used only to send the newsletter, and every message includes a one-click unsubscribe link.',
        ],
      },
      {
        heading: 'Your choices',
        paragraphs: [
          'You can clear your cart and site preferences at any time by clearing this site’s data in your browser. To request deletion of an email address or order record, write to privacy@acmeworkshop.com and we will confirm within five business days.',
        ],
      },
      {
        heading: 'Demo notice',
        paragraphs: [
          'This is a demonstration storefront. No orders are transmitted, no payment is processed, and no data leaves your browser. The policy above describes how the real ACME Workshop would operate.',
        ],
      },
    ],
  },
  terms: {
    eyebrow: 'Legal',
    title: 'Terms of service',
    intro:
      'The short version: be decent, use the site as intended, and understand that this is a demonstration.',
    sections: [
      {
        heading: 'Demo storefront',
        paragraphs: [
          'This site is a portfolio and demonstration project. Products, prices, reviews, and availability are fictional. Checkout is a simulation and no payment is taken or processed.',
        ],
      },
      {
        heading: 'Orders and pricing',
        paragraphs: [
          'In a live store, an order would be an offer to purchase subject to acceptance and availability. Prices would be listed in US dollars and could change without notice. None of that applies here, but the forms behave as though it does.',
        ],
      },
      {
        heading: 'Intellectual property',
        paragraphs: [
          'The ACME Workshop name, copy, and layout are part of this demonstration. Photographs are sourced from Wikimedia Commons under their respective free licenses. Product illustrations are generated in the browser.',
        ],
      },
      {
        heading: 'Liability',
        paragraphs: [
          'This site is provided as-is, without warranties of any kind. To the extent permitted by law, ACME Workshop is not liable for any damages arising from use of the demonstration.',
        ],
      },
    ],
  },
} satisfies Record<string, InfoContent>

export type InfoPageKey = keyof typeof pages

export default function InfoPage({ page }: { page: InfoPageKey }) {
  const content = pages[page]

  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          {content.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          {content.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">
          {content.intro}
        </p>

        <div className="mt-10 space-y-8">
          {content.sections.map((section) => (
            <section
              key={section.heading}
              className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
            >
              <h2 className="font-display text-xl font-semibold text-ink">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-stone-600">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-ink p-6 text-cream">
          <h2 className="font-display text-xl font-semibold">Still stuck?</h2>
          <p className="mt-2 text-sm text-stone-300">
            Write to us at{' '}
            <a
              href="mailto:hello@acmeworkshop.com"
              className="font-medium text-amber-300 underline-offset-2 hover:underline"
            >
              hello@acmeworkshop.com
            </a>{' '}
            or stop by the shop Thursday through Saturday. A real person answers.
          </p>
          <Link
            to="/contact"
            className="mt-4 inline-block rounded-full bg-cream px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-amber-200"
          >
            Contact the workshop
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}

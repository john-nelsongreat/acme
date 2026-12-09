import type { Category, Product } from '../types'
import { productArt } from './art'
import { asset } from './asset'

export const categories: Category[] = ['Tools', 'Home', 'Apparel', 'Accessories']

export const products: Product[] = [
  {
    id: 1,
    name: 'Craftsman Chisel Set',
    price: 64,
    description:
      'Six high-carbon steel chisels, hand-finished and honed, with oiled walnut handles that only get better with use.',
    category: 'Tools',
    image: asset('/products/1.jpg'),
    art: productArt('🪚', '#f59e0b', '#92400e'),
    rating: 4.8,
    reviews: 214,
    badge: 'Bestseller',
  },
  {
    id: 2,
    name: 'Walnut Cutting Board',
    price: 48,
    description:
      'A thick, end-grain board milled from a single slab of black walnut. Finished with food-safe oil and beeswax.',
    category: 'Home',
    image: asset('/products/2.jpg'),
    art: productArt('🪵', '#fb923c', '#7c2d12'),
    rating: 4.7,
    reviews: 98,
    badge: 'New',
  },
  {
    id: 3,
    name: 'Waxed Work Apron',
    price: 89,
    description:
      'Ten-ounce waxed canvas with bridle leather straps, riveted pockets, and a fit that stays put through a long shift.',
    category: 'Apparel',
    image: asset('/products/3.jpg'),
    art: productArt('🥋', '#a8a29e', '#44403c'),
    rating: 4.9,
    reviews: 342,
    badge: 'Bestseller',
  },
  {
    id: 4,
    name: 'Brass Pocket Level',
    price: 32,
    description:
      'A machined brass body, two precision vials, and a satisfying weight in the hand. Small enough to live in a pocket.',
    category: 'Tools',
    image: asset('/products/4.jpg'),
    art: productArt('📏', '#a3e635', '#3f6212'),
    rating: 4.6,
    reviews: 76,
  },
  {
    id: 5,
    name: 'Ceramic Pour-Over Set',
    price: 56,
    description:
      'A hand-thrown stoneware dripper and carafe in a matte glaze. Brews a clean cup and looks good doing it.',
    category: 'Home',
    image: asset('/products/5.jpg'),
    art: productArt('☕', '#7dd3fc', '#075985'),
    rating: 4.8,
    reviews: 187,
    badge: 'Bestseller',
  },
  {
    id: 6,
    name: 'Canvas Utility Tote',
    price: 38,
    description:
      'Eighteen-ounce cotton canvas, bar-tacked handles, and an interior pocket for the things you always lose.',
    category: 'Accessories',
    image: asset('/products/6.jpg'),
    art: productArt('👜', '#fda4af', '#9f1239'),
    rating: 4.5,
    reviews: 129,
  },
  {
    id: 7,
    name: 'Merino Work Socks (3-pack)',
    price: 18,
    description:
      'Cushioned merino wool socks with a reinforced heel and toe. Warm when it is cold, dry when it is not.',
    category: 'Apparel',
    image: asset('/products/7.jpg'),
    art: productArt('🧦', '#c4b5fd', '#5b21b6'),
    rating: 4.7,
    reviews: 402,
  },
  {
    id: 8,
    name: 'Titanium EDC Pen',
    price: 72,
    description:
      'A solid titanium barrel, a smooth bolt action, and a pocket clip that actually holds. Refillable, of course.',
    category: 'Accessories',
    image: asset('/products/8.jpg'),
    art: productArt('🖊️', '#94a3b8', '#1e293b'),
    rating: 4.9,
    reviews: 88,
    badge: 'Limited',
  },
  {
    id: 9,
    name: 'Maple Tool Chest',
    price: 120,
    description:
      'Hard maple, dovetailed corners, and felt-lined drawers that glide on waxed wood runners. An heirloom from day one.',
    category: 'Tools',
    image: asset('/products/9.jpg'),
    art: productArt('🧰', '#f87171', '#991b1b'),
    rating: 4.9,
    reviews: 54,
  },
  {
    id: 10,
    name: 'Linen Shop Towels (Set of 4)',
    price: 24,
    description:
      'Stonewashed European linen that gets softer with every wash. Absorbent, lint-free, and genuinely hard to wear out.',
    category: 'Home',
    image: asset('/products/10.jpg'),
    art: productArt('🧺', '#5eead4', '#115e59'),
    rating: 4.6,
    reviews: 145,
  },
  {
    id: 11,
    name: 'Waxed Canvas Backpack',
    price: 145,
    description:
      'A weatherproof waxed canvas rucksack with a padded laptop sleeve, leather base, and brass hardware. Built for decades.',
    category: 'Accessories',
    image: asset('/products/11.jpg'),
    art: productArt('🎒', '#6ee7b7', '#065f46'),
    rating: 4.8,
    reviews: 261,
    badge: 'Bestseller',
  },
  {
    id: 12,
    name: 'Enamel Camp Mug',
    price: 22,
    description:
      'Kiln-fired enamel over steel with a rolled rim and a speckled finish. For coffee at dawn and soup after dark.',
    category: 'Home',
    image: asset('/products/12.jpg'),
    art: productArt('🍵', '#fde047', '#a16207'),
    rating: 4.4,
    reviews: 67,
    badge: 'New',
  },
]

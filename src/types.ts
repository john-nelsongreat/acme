export type Category = 'Tools' | 'Home' | 'Apparel' | 'Accessories'

export type Product = {
  id: number
  name: string
  price: number
  description: string
  category: Category
  /** Real photograph (Version 2) */
  image: string
  /** Illustrated SVG art (Version 1) */
  art: string
  rating: number
  reviews: number
  badge?: 'New' | 'Bestseller' | 'Limited'
}

export type CartItem = Product & { quantity: number }
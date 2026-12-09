export type Category = 'Tools' | 'Home' | 'Apparel' | 'Accessories'

export type Product = {
  id: number
  name: string
  price: number
  description: string
  category: Category
  image: string
  rating: number
  reviews: number
  badge?: 'New' | 'Bestseller' | 'Limited'
}

export type CartItem = Product & { quantity: number }
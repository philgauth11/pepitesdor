export interface Product {
  id: string
  name: string
  emoji: string
  price: number
  oldPrice?: number
  rating: number
  reviewCount: number
  amazonUrl: string
  pros: string[]
  cons: string[]
  rank?: number
  badge?: string
  inStock: boolean
  priceUpdatedAt: string
}

export interface TopList {
  id: string
  slug: string
  title: string
  excerpt: string
  category: string
  categorySlug: string
  emoji: string
  bgGradient: string
  date: string
  readTime: number
  products: Product[]
}

export interface Category {
  name: string
  slug: string
  emoji: string
  count: number
  gradient: string
}

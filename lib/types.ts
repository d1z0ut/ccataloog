export interface Product {
  id: string
  name: string
  price: number
  oldPrice?: number
  images: string[]
  description: string
  material: string
  composition: string
  care: string
  category: string
  gender: 'male' | 'female' | 'unisex'
  sizes: string[]
  externalUrl: string
  isNew?: boolean
  isPopular?: boolean
}

export interface Category {
  id: string
  name: string
  icon: string
}

export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'popular'

export interface FilterState {
  category?: string
  gender?: 'male' | 'female' | 'unisex'
  size?: string
}


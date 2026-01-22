import { Product, FilterState, SortOption } from './types'
import productsData from '@/data/products.json'

export const products: Product[] = productsData as Product[]

export const categories = [
  { id: 'tshirts', name: 'Футболки', icon: '👕' },
  { id: 'hoodies', name: 'Худи', icon: '🧥' },
  { id: 'jeans', name: 'Джинсы', icon: '👖' },
  { id: 'dresses', name: 'Платья', icon: '👗' },
  { id: 'shoes', name: 'Обувь', icon: '👟' },
  { id: 'jackets', name: 'Куртки', icon: '🧥' },
]

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id)
}

export function filterProducts(
  products: Product[],
  filters: FilterState,
  sort: SortOption = 'newest'
): Product[] {
  let filtered = [...products]

  // Apply filters
  if (filters.category) {
    filtered = filtered.filter(p => p.category === filters.category)
  }
  if (filters.gender) {
    filtered = filtered.filter(p => p.gender === filters.gender || p.gender === 'unisex')
  }
  if (filters.size) {
    filtered = filtered.filter(p => p.sizes.includes(filters.size!))
  }

  // Apply sorting
  switch (sort) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price)
      break
    case 'popular':
      filtered.sort((a, b) => {
        if (a.isPopular && !b.isPopular) return -1
        if (!a.isPopular && b.isPopular) return 1
        return 0
      })
      break
    case 'newest':
    default:
      filtered.sort((a, b) => {
        if (a.isNew && !b.isNew) return -1
        if (!a.isNew && b.isNew) return 1
        return 0
      })
      break
  }

  return filtered
}

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase()
  return products.filter(
    p =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery)
  )
}

export function getNewProducts(): Product[] {
  return products.filter(p => p.isNew).slice(0, 6)
}

export function getPopularProducts(): Product[] {
  return products.filter(p => p.isPopular).slice(0, 6)
}


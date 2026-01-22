'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Header } from '@/components/Header'
import { BottomNavigation } from '@/components/BottomNavigation'
import { ProductGrid } from '@/components/ProductGrid'
import { products, categories, filterProducts, type SortOption } from '@/lib/products'
import { useTelegram } from '@/components/TelegramProvider'
import { FilterState } from '@/lib/types'

function CatalogContent() {
  const searchParams = useSearchParams()
  const { webApp } = useTelegram()
  const isDark = webApp?.colorScheme === 'dark'

  const [filters, setFilters] = useState<FilterState>({
    category: searchParams.get('category') || undefined,
    gender: (searchParams.get('gender') as 'male' | 'female' | 'unisex') || undefined,
    size: searchParams.get('size') || undefined,
  })
  const [sort, setSort] = useState<SortOption>(
    (searchParams.get('sort') as SortOption) || 'newest'
  )
  const [showFilters, setShowFilters] = useState(false)
  const [filteredProducts, setFilteredProducts] = useState(products)

  useEffect(() => {
    setFilteredProducts(filterProducts(products, filters, sort))
  }, [filters, sort])

  const handleFilterChange = (key: keyof FilterState, value: string | undefined) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  const resetFilters = () => {
    setFilters({})
  }

  const hasActiveFilters = Object.values(filters).some((v) => v !== undefined)

  return (
    <div
      className={`min-h-screen ${
        isDark ? 'bg-[var(--tg-theme-bg-color)]' : 'bg-gray-50'
      }`}
    >
      <Header />

      <main className="container mx-auto px-4 pb-24">
        {/* Filters and Sort */}
        <div className="sticky top-16 z-40 bg-inherit py-3 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
                showFilters || hasActiveFilters
                  ? isDark
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-600 text-white'
                  : isDark
                  ? 'bg-[var(--tg-theme-secondary-bg-color)] text-white'
                  : 'bg-white text-gray-700'
              }`}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                />
              </svg>
              <span>Фильтры</span>
              {hasActiveFilters && (
                <span className="bg-white text-blue-600 rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {Object.values(filters).filter((v) => v !== undefined).length}
                </span>
              )}
            </button>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className={`px-4 py-2 rounded-lg ${
                isDark
                  ? 'bg-[var(--tg-theme-secondary-bg-color)] text-white'
                  : 'bg-white text-gray-700'
              } border ${
                isDark ? 'border-gray-700' : 'border-gray-300'
              }`}
            >
              <option value="newest">По новизне</option>
              <option value="price-asc">Цена: дешевле</option>
              <option value="price-desc">Цена: дороже</option>
              <option value="popular">Популярные</option>
            </select>
          </div>

          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className={`mt-2 text-sm ${
                isDark ? 'text-blue-400' : 'text-blue-600'
              }`}
            >
              Сбросить фильтры
            </button>
          )}
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div
            className={`my-4 p-4 rounded-lg ${
              isDark
                ? 'bg-[var(--tg-theme-secondary-bg-color)]'
                : 'bg-white'
            } shadow-sm`}
          >
            <div className="space-y-4">
              <div>
                <label
                  className={`block text-sm font-medium mb-2 ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  Категория
                </label>
                <select
                  value={filters.category || ''}
                  onChange={(e) =>
                    handleFilterChange('category', e.target.value || undefined)
                  }
                  className={`w-full px-3 py-2 rounded-lg ${
                    isDark
                      ? 'bg-gray-800 text-white'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  <option value="">Все категории</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  className={`block text-sm font-medium mb-2 ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  Пол
                </label>
                <select
                  value={filters.gender || ''}
                  onChange={(e) =>
                    handleFilterChange(
                      'gender',
                      e.target.value || undefined
                    )
                  }
                  className={`w-full px-3 py-2 rounded-lg ${
                    isDark
                      ? 'bg-gray-800 text-white'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  <option value="">Все</option>
                  <option value="male">Мужское</option>
                  <option value="female">Женское</option>
                  <option value="unisex">Унисекс</option>
                </select>
              </div>

              <div>
                <label
                  className={`block text-sm font-medium mb-2 ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  Размер
                </label>
                <select
                  value={filters.size || ''}
                  onChange={(e) =>
                    handleFilterChange('size', e.target.value || undefined)
                  }
                  className={`w-full px-3 py-2 rounded-lg ${
                    isDark
                      ? 'bg-gray-800 text-white'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  <option value="">Все размеры</option>
                  {Array.from(
                    new Set(products.flatMap((p) => p.sizes))
                  ).map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Products Count */}
        <div className="my-4">
          <p
            className={`text-sm ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            Найдено товаров: {filteredProducts.length}
          </p>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <ProductGrid products={filteredProducts} />
        ) : (
          <div className="text-center py-12">
            <p
              className={`text-lg ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              Товары не найдены
            </p>
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className={`mt-4 px-4 py-2 rounded-lg ${
                  isDark
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-600 text-white'
                }`}
              >
                Сбросить фильтры
              </button>
            )}
          </div>
        )}
      </main>

      <BottomNavigation />
    </div>
  )
}

export default function CatalogPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">Загрузка...</div>
      </div>
    }>
      <CatalogContent />
    </Suspense>
  )
}


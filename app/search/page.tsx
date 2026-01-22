'use client'

import { useState, useEffect } from 'react'
import { Header } from '@/components/Header'
import { BottomNavigation } from '@/components/BottomNavigation'
import { ProductGrid } from '@/components/ProductGrid'
import { searchProducts } from '@/lib/products'
import { useTelegram } from '@/components/TelegramProvider'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState(searchProducts(''))
  const { webApp } = useTelegram()
  const isDark = webApp?.colorScheme === 'dark'

  useEffect(() => {
    if (query.trim()) {
      setResults(searchProducts(query))
    } else {
      setResults(searchProducts(''))
    }
  }, [query])

  return (
    <div
      className={`min-h-screen ${
        isDark ? 'bg-[var(--tg-theme-bg-color)]' : 'bg-gray-50'
      }`}
    >
      <Header />

      <main className="container mx-auto px-4 pb-24">
        {/* Search Input */}
        <div className="my-4">
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск товаров..."
              className={`w-full px-4 py-3 pl-12 rounded-lg ${
                isDark
                  ? 'bg-[var(--tg-theme-secondary-bg-color)] text-white placeholder-gray-500'
                  : 'bg-white text-gray-900 placeholder-gray-400'
              } border ${
                isDark ? 'border-gray-700' : 'border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              autoFocus
            />
            <svg
              className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${
                isDark ? 'text-gray-500' : 'text-gray-400'
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            {query && (
              <button
                onClick={() => setQuery('')}
                className={`absolute right-4 top-1/2 -translate-y-1/2 ${
                  isDark ? 'text-gray-500' : 'text-gray-400'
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
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Results Count */}
        {query && (
          <div className="my-4">
            <p
              className={`text-sm ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              Найдено товаров: {results.length}
            </p>
          </div>
        )}

        {/* Results */}
        {query.trim() ? (
          results.length > 0 ? (
            <ProductGrid products={results} />
          ) : (
            <div className="text-center py-12">
              <p
                className={`text-lg ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}
              >
                Ничего не найдено
              </p>
            </div>
          )
        ) : (
          <div className="text-center py-12">
            <p
              className={`text-lg ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              Введите запрос для поиска
            </p>
          </div>
        )}
      </main>

      <BottomNavigation />
    </div>
  )
}


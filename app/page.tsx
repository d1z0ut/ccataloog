'use client'

import Link from 'next/link'
import { Header } from '@/components/Header'
import { BottomNavigation } from '@/components/BottomNavigation'
import { ProductGrid } from '@/components/ProductGrid'
import { Carousel } from '@/components/Carousel'
import { getNewProducts, getPopularProducts, categories } from '@/lib/products'
import { useTelegram } from '@/components/TelegramProvider'
import Image from 'next/image'

export default function HomePage() {
  const newProducts = getNewProducts()
  const popularProducts = getPopularProducts()
  const { webApp } = useTelegram()
  const isDark = webApp?.colorScheme === 'dark'

  return (
    <div
      className={`min-h-screen ${
        isDark ? 'bg-[var(--tg-theme-bg-color)]' : 'bg-gray-50'
      }`}
    >
      <Header />
      
      <main className="container mx-auto px-4 pb-24">
        {/* Banner Carousel */}
        <div className="my-4">
          <Carousel autoPlay interval={5000}>
            <div className="relative h-48 w-full rounded-lg overflow-hidden">
              <div
                className={`w-full h-full flex items-center justify-center ${
                  isDark ? 'bg-gray-800' : 'bg-gradient-to-r from-blue-500 to-purple-600'
                }`}
              >
                <div className="text-center text-white p-4">
                  <h2 className="text-2xl font-bold mb-2">Новая коллекция</h2>
                  <p className="text-sm">Скидки до 30%</p>
                </div>
              </div>
            </div>
            <div className="relative h-48 w-full rounded-lg overflow-hidden">
              <div
                className={`w-full h-full flex items-center justify-center ${
                  isDark ? 'bg-gray-800' : 'bg-gradient-to-r from-pink-500 to-red-600'
                }`}
              >
                <div className="text-center text-white p-4">
                  <h2 className="text-2xl font-bold mb-2">Бесплатная доставка</h2>
                  <p className="text-sm">При заказе от 5000₽</p>
                </div>
              </div>
            </div>
          </Carousel>
        </div>

        {/* Categories */}
        <div className="my-6">
          <h2
            className={`text-lg font-bold mb-4 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}
          >
            Категории
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {categories.slice(0, 6).map((category) => (
              <Link
                key={category.id}
                href={`/catalog?category=${category.id}`}
                className={`flex flex-col items-center justify-center p-4 rounded-lg ${
                  isDark
                    ? 'bg-[var(--tg-theme-secondary-bg-color)]'
                    : 'bg-white'
                } shadow-sm hover:shadow-md transition-shadow`}
              >
                <span className="text-3xl mb-2">{category.icon}</span>
                <span
                  className={`text-xs text-center ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  {category.name}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* New Products */}
        {newProducts.length > 0 && (
          <div className="my-6">
            <div className="flex items-center justify-between mb-4">
              <h2
                className={`text-lg font-bold ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}
              >
                Новинки
              </h2>
              <Link
                href="/catalog?sort=newest"
                className={`text-sm ${
                  isDark ? 'text-blue-400' : 'text-blue-600'
                }`}
              >
                Все →
              </Link>
            </div>
            <ProductGrid products={newProducts.slice(0, 4)} />
          </div>
        )}

        {/* Popular Products */}
        {popularProducts.length > 0 && (
          <div className="my-6">
            <div className="flex items-center justify-between mb-4">
              <h2
                className={`text-lg font-bold ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}
              >
                Популярное
              </h2>
              <Link
                href="/catalog?sort=popular"
                className={`text-sm ${
                  isDark ? 'text-blue-400' : 'text-blue-600'
                }`}
              >
                Все →
              </Link>
            </div>
            <ProductGrid products={popularProducts.slice(0, 4)} />
          </div>
        )}
      </main>

      <BottomNavigation />
    </div>
  )
}


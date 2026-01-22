'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/lib/types'
import { useTelegram } from './TelegramProvider'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { webApp } = useTelegram()
  const isDark = webApp?.colorScheme === 'dark'

  return (
    <Link href={`/product/${product.id}`}>
      <div
        className={`rounded-lg overflow-hidden ${
          isDark
            ? 'bg-[var(--tg-theme-secondary-bg-color)]'
            : 'bg-white'
        } shadow-sm hover:shadow-md transition-shadow`}
      >
        <div className="relative aspect-square w-full bg-gray-200">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, 33vw"
              unoptimized
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <svg
                className="w-16 h-16"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}
          {product.isNew && (
            <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
              NEW
            </div>
          )}
          {product.oldPrice && (
            <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
              -{Math.round((1 - product.price / product.oldPrice) * 100)}%
            </div>
          )}
        </div>
        <div className="p-3">
          <h3
            className={`font-medium text-sm mb-1 line-clamp-2 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}
          >
            {product.name}
          </h3>
          <div className="flex items-center space-x-2">
            <span
              className={`font-bold ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
            >
              {product.price.toLocaleString('ru-RU')} ₽
            </span>
            {product.oldPrice && (
              <span
                className={`text-xs line-through ${
                  isDark ? 'text-gray-500' : 'text-gray-400'
                }`}
              >
                {product.oldPrice.toLocaleString('ru-RU')} ₽
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}


'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import { Header } from '@/components/Header'
import { getProductById } from '@/lib/products'
import { useTelegram } from '@/components/TelegramProvider'
import { Carousel } from '@/components/Carousel'

export default function ProductPage() {
  const params = useParams()
  const router = useRouter()
  const { webApp } = useTelegram()
  const isDark = webApp?.colorScheme === 'dark'

  const product = getProductById(params.id as string)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    if (!product) return

    // Setup Telegram MainButton
    if (webApp?.MainButton) {
      webApp.MainButton.setText('Перейти к покупке')
      webApp.MainButton.show()
      webApp.MainButton.onClick(() => {
        if (product.externalUrl) {
          webApp.openLink(product.externalUrl)
        }
      })
    }

    // Setup Telegram BackButton
    if (webApp?.BackButton) {
      webApp.BackButton.show()
      webApp.BackButton.onClick(() => {
        router.back()
      })
    }

    return () => {
      if (webApp?.MainButton) {
        webApp.MainButton.hide()
        webApp.MainButton.offClick(() => {})
      }
      if (webApp?.BackButton) {
        webApp.BackButton.hide()
        webApp.BackButton.offClick(() => {})
      }
    }
  }, [product, webApp, router])

  if (!product) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${
          isDark ? 'bg-[var(--tg-theme-bg-color)]' : 'bg-gray-50'
        }`}
      >
        <p className={isDark ? 'text-white' : 'text-gray-900'}>
          Товар не найден
        </p>
      </div>
    )
  }

  const handleShare = () => {
    if (webApp?.shareUrl) {
      const url = `${window.location.origin}/product/${product.id}`
      webApp.shareUrl(url, `Посмотрите на ${product.name}`)
    } else if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: `${window.location.origin}/product/${product.id}`,
      })
    }
  }

  const handleBuyClick = () => {
    if (webApp?.openLink && product.externalUrl) {
      webApp.openLink(product.externalUrl)
    } else if (product.externalUrl) {
      window.open(product.externalUrl, '_blank')
    }
  }

  return (
    <div
      className={`min-h-screen ${
        isDark ? 'bg-[var(--tg-theme-bg-color)]' : 'bg-gray-50'
      }`}
    >
      <Header />

      <main className="container mx-auto px-4 pb-32">
        {/* Image Gallery */}
        <div className="my-4">
          <Carousel>
            {product.images.length > 0
              ? product.images.map((image, index) => (
                  <div key={index} className="relative aspect-square w-full rounded-lg overflow-hidden bg-gray-200">
                    <Image
                      src={image}
                      alt={`${product.name} - фото ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="100vw"
                      unoptimized
                    />
                  </div>
                ))
              : [
                  <div key="placeholder" className="relative aspect-square w-full rounded-lg overflow-hidden bg-gray-200 flex items-center justify-center">
                    <svg
                      className="w-24 h-24 text-gray-400"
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
                ]}
          </Carousel>
        </div>

        {/* Product Info */}
        <div className="my-4">
          <h1
            className={`text-2xl font-bold mb-2 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}
          >
            {product.name}
          </h1>

          <div className="flex items-center space-x-3 mb-4">
            <span
              className={`text-3xl font-bold ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
            >
              {product.price.toLocaleString('ru-RU')} ₽
            </span>
            {product.oldPrice && (
              <span
                className={`text-lg line-through ${
                  isDark ? 'text-gray-500' : 'text-gray-400'
                }`}
              >
                {product.oldPrice.toLocaleString('ru-RU')} ₽
              </span>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <h2
              className={`text-lg font-semibold mb-2 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
            >
              Описание
            </h2>
            <p
              className={`text-sm leading-relaxed ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              {product.description}
            </p>
          </div>

          {/* Details */}
          <div className="mb-6 space-y-3">
            <div>
              <span
                className={`text-sm font-medium ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}
              >
                Материал:{' '}
              </span>
              <span
                className={`text-sm ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                {product.material}
              </span>
            </div>
            <div>
              <span
                className={`text-sm font-medium ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}
              >
                Состав:{' '}
              </span>
              <span
                className={`text-sm ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                {product.composition}
              </span>
            </div>
            <div>
              <span
                className={`text-sm font-medium ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}
              >
                Уход:{' '}
              </span>
              <span
                className={`text-sm ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                {product.care}
              </span>
            </div>
          </div>

          {/* Sizes */}
          <div className="mb-6">
            <h2
              className={`text-lg font-semibold mb-3 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
            >
              Размеры
            </h2>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className={`px-4 py-2 rounded-lg border ${
                    isDark
                      ? 'border-gray-700 text-white hover:bg-gray-700'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 mb-6">
            <button
              onClick={handleBuyClick}
              className={`w-full py-4 rounded-lg font-semibold ${
                isDark
                  ? 'bg-[var(--tg-theme-button-color)] text-[var(--tg-theme-button-text-color)]'
                  : 'bg-blue-600 text-white'
              } hover:opacity-90 transition-opacity`}
            >
              Перейти к покупке
            </button>
            <button
              onClick={handleShare}
              className={`w-full py-3 rounded-lg border ${
                isDark
                  ? 'border-gray-700 text-white hover:bg-gray-700'
                  : 'border-gray-300 text-gray-700 hover:bg-gray-100'
              } transition-colors`}
            >
              Поделиться
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}


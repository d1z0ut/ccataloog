'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { BottomNavigation } from '@/components/BottomNavigation'
import { useTelegram } from '@/components/TelegramProvider'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const { webApp } = useTelegram()
  const isDark = webApp?.colorScheme === 'dark'

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div
      className={`min-h-screen ${
        isDark ? 'bg-[var(--tg-theme-bg-color)]' : 'bg-gray-50'
      }`}
    >
      <Header />
      <main className="container mx-auto px-4 pb-24 flex flex-col items-center justify-center min-h-[60vh]">
        <h2
          className={`text-2xl font-bold mb-4 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}
        >
          Что-то пошло не так
        </h2>
        <p
          className={`text-sm mb-6 text-center ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}
        >
          Произошла ошибка. Попробуйте обновить страницу.
        </p>
        <div className="flex gap-3">
          <button
            onClick={reset}
            className={`px-6 py-3 rounded-lg ${
              isDark
                ? 'bg-[var(--tg-theme-button-color)] text-[var(--tg-theme-button-text-color)]'
                : 'bg-blue-600 text-white'
            }`}
          >
            Попробовать снова
          </button>
          <Link
            href="/"
            className={`px-6 py-3 rounded-lg border ${
              isDark
                ? 'border-gray-700 text-white hover:bg-gray-700'
                : 'border-gray-300 text-gray-700 hover:bg-gray-100'
            }`}
          >
            На главную
          </Link>
        </div>
      </main>
      <BottomNavigation />
    </div>
  )
}


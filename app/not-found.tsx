'use client'

import Link from 'next/link'
import { Header } from '@/components/Header'
import { BottomNavigation } from '@/components/BottomNavigation'
import { useTelegram } from '@/components/TelegramProvider'

export default function NotFound() {
  const { webApp } = useTelegram()
  const isDark = webApp?.colorScheme === 'dark'

  return (
    <div
      className={`min-h-screen ${
        isDark ? 'bg-[var(--tg-theme-bg-color)]' : 'bg-gray-50'
      }`}
    >
      <Header />
      <main className="container mx-auto px-4 pb-24 flex flex-col items-center justify-center min-h-[60vh]">
        <h1
          className={`text-4xl font-bold mb-4 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}
        >
          404
        </h1>
        <p
          className={`text-lg mb-6 ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}
        >
          Страница не найдена
        </p>
        <Link
          href="/"
          className={`px-6 py-3 rounded-lg ${
            isDark
              ? 'bg-[var(--tg-theme-button-color)] text-[var(--tg-theme-button-text-color)]'
              : 'bg-blue-600 text-white'
          }`}
        >
          Вернуться на главную
        </Link>
      </main>
      <BottomNavigation />
    </div>
  )
}


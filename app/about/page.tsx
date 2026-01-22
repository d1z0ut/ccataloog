'use client'

import { Header } from '@/components/Header'
import { BottomNavigation } from '@/components/BottomNavigation'
import { useTelegram } from '@/components/TelegramProvider'

export default function AboutPage() {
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
        <div className="py-6">
          <h1
            className={`text-2xl font-bold mb-6 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}
          >
            О бренде
          </h1>

          <div
            className={`prose prose-sm max-w-none ${
              isDark ? 'prose-invert' : ''
            }`}
          >
            <p
              className={`mb-4 leading-relaxed ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              Мы — современный бренд одежды, создающий качественные и стильные
              вещи для повседневной жизни. Наша миссия — сделать модную одежду
              доступной каждому, не жертвуя при этом качеством и стилем.
            </p>

            <p
              className={`mb-4 leading-relaxed ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              Мы тщательно отбираем материалы, следим за трендами и создаем
              коллекции, которые отражают современный стиль жизни. Каждая
              вещь в нашем каталоге проходит контроль качества и создается с
              заботой о комфорте наших клиентов.
            </p>

            <h2
              className={`text-xl font-semibold mt-6 mb-4 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
            >
              Наши ценности
            </h2>
            <ul
              className={`list-disc pl-6 space-y-2 ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              <li>Качество превыше всего</li>
              <li>Доступные цены</li>
              <li>Современный дизайн</li>
              <li>Забота об окружающей среде</li>
              <li>Уважение к клиентам</li>
            </ul>
          </div>
        </div>
      </main>

      <BottomNavigation />
    </div>
  )
}


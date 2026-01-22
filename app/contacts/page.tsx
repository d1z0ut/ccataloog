'use client'

import { Header } from '@/components/Header'
import { BottomNavigation } from '@/components/BottomNavigation'
import { useTelegram } from '@/components/TelegramProvider'
import Link from 'next/link'

export default function ContactsPage() {
  const { webApp } = useTelegram()
  const isDark = webApp?.colorScheme === 'dark'

  const handleLinkClick = (url: string) => {
    if (webApp?.openLink) {
      webApp.openLink(url)
    } else {
      window.open(url, '_blank')
    }
  }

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
            Контакты
          </h1>

          <div className="space-y-6">
            <section>
              <h2
                className={`text-lg font-semibold mb-3 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}
              >
                Связь с нами
              </h2>
              <div
                className={`space-y-3 ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                <div>
                  <p className="font-medium mb-1">Email</p>
                  <a
                    href="mailto:info@brand.com"
                    className={`text-sm ${
                      isDark ? 'text-blue-400' : 'text-blue-600'
                    }`}
                  >
                    info@brand.com
                  </a>
                </div>
                <div>
                  <p className="font-medium mb-1">Телефон</p>
                  <a
                    href="tel:+79991234567"
                    className={`text-sm ${
                      isDark ? 'text-blue-400' : 'text-blue-600'
                    }`}
                  >
                    +7 (999) 123-45-67
                  </a>
                </div>
                <div>
                  <p className="font-medium mb-1">Адрес</p>
                  <p className="text-sm">
                    г. Москва, ул. Примерная, д. 1, офис 101
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2
                className={`text-lg font-semibold mb-3 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}
              >
                Социальные сети
              </h2>
              <div className="space-y-2">
                <button
                  onClick={() => handleLinkClick('https://instagram.com/brand')}
                  className={`w-full px-4 py-3 rounded-lg text-left ${
                    isDark
                      ? 'bg-[var(--tg-theme-secondary-bg-color)] text-white hover:bg-gray-700'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  } transition-colors`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-xl">📷</span>
                    <span>Instagram</span>
                  </div>
                </button>
                <button
                  onClick={() => handleLinkClick('https://vk.com/brand')}
                  className={`w-full px-4 py-3 rounded-lg text-left ${
                    isDark
                      ? 'bg-[var(--tg-theme-secondary-bg-color)] text-white hover:bg-gray-700'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  } transition-colors`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-xl">💬</span>
                    <span>ВКонтакте</span>
                  </div>
                </button>
                <button
                  onClick={() => handleLinkClick('https://t.me/brand')}
                  className={`w-full px-4 py-3 rounded-lg text-left ${
                    isDark
                      ? 'bg-[var(--tg-theme-secondary-bg-color)] text-white hover:bg-gray-700'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  } transition-colors`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-xl">✈️</span>
                    <span>Telegram канал</span>
                  </div>
                </button>
              </div>
            </section>

            <section>
              <h2
                className={`text-lg font-semibold mb-3 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}
              >
                Режим работы
              </h2>
              <div
                className={`space-y-2 text-sm ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                <p>Понедельник — Пятница: 10:00 — 20:00</p>
                <p>Суббота: 11:00 — 18:00</p>
                <p>Воскресенье: Выходной</p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <BottomNavigation />
    </div>
  )
}


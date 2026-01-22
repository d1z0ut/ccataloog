'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTelegram } from './TelegramProvider'
import { useState } from 'react'

export function BottomNavigation() {
  const pathname = usePathname()
  const { webApp } = useTelegram()
  const [showMenu, setShowMenu] = useState(false)
  
  const isDark = webApp?.colorScheme === 'dark'

  const isActive = (path: string) => pathname === path

  return (
    <>
      <nav
        className={`fixed bottom-0 left-0 right-0 z-50 ${
          isDark ? 'bg-[var(--tg-theme-secondary-bg-color)]' : 'bg-white'
        } border-t ${
          isDark ? 'border-gray-700' : 'border-gray-200'
        } safe-area-bottom`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-around py-2">
            <Link
              href="/"
              className={`flex flex-col items-center justify-center py-2 px-4 rounded-lg ${
                isActive('/')
                  ? isDark
                    ? 'text-blue-400'
                    : 'text-blue-600'
                  : isDark
                  ? 'text-gray-400'
                  : 'text-gray-600'
              }`}
            >
              <svg
                className="w-6 h-6 mb-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              <span className="text-xs">Главная</span>
            </Link>

            <Link
              href="/catalog"
              className={`flex flex-col items-center justify-center py-2 px-4 rounded-lg ${
                isActive('/catalog')
                  ? isDark
                    ? 'text-blue-400'
                    : 'text-blue-600'
                  : isDark
                  ? 'text-gray-400'
                  : 'text-gray-600'
              }`}
            >
              <svg
                className="w-6 h-6 mb-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                />
              </svg>
              <span className="text-xs">Каталог</span>
            </Link>

            <Link
              href="/search"
              className={`flex flex-col items-center justify-center py-2 px-4 rounded-lg ${
                isActive('/search')
                  ? isDark
                    ? 'text-blue-400'
                    : 'text-blue-600'
                  : isDark
                  ? 'text-gray-400'
                  : 'text-gray-600'
              }`}
            >
              <svg
                className="w-6 h-6 mb-1"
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
              <span className="text-xs">Поиск</span>
            </Link>

            <button
              onClick={() => setShowMenu(!showMenu)}
              className={`flex flex-col items-center justify-center py-2 px-4 rounded-lg ${
                showMenu
                  ? isDark
                    ? 'text-blue-400'
                    : 'text-blue-600'
                  : isDark
                  ? 'text-gray-400'
                  : 'text-gray-600'
              }`}
            >
              <svg
                className="w-6 h-6 mb-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                />
              </svg>
              <span className="text-xs">Еще</span>
            </button>
          </div>
        </div>
      </nav>

      {showMenu && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50"
          onClick={() => setShowMenu(false)}
        >
          <div
            className={`absolute bottom-20 left-0 right-0 ${
              isDark ? 'bg-[var(--tg-theme-secondary-bg-color)]' : 'bg-white'
            } rounded-t-2xl shadow-lg`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 space-y-2">
              <Link
                href="/about"
                className={`block px-4 py-3 rounded-lg ${
                  isDark
                    ? 'hover:bg-gray-700'
                    : 'hover:bg-gray-100'
                }`}
                onClick={() => setShowMenu(false)}
              >
                О бренде
              </Link>
              <Link
                href="/shipping"
                className={`block px-4 py-3 rounded-lg ${
                  isDark
                    ? 'hover:bg-gray-700'
                    : 'hover:bg-gray-100'
                }`}
                onClick={() => setShowMenu(false)}
              >
                Доставка и оплата
              </Link>
              <Link
                href="/contacts"
                className={`block px-4 py-3 rounded-lg ${
                  isDark
                    ? 'hover:bg-gray-700'
                    : 'hover:bg-gray-100'
                }`}
                onClick={() => setShowMenu(false)}
              >
                Контакты
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}


'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTelegram } from './TelegramProvider'

export function Header() {
  const pathname = usePathname()
  const { webApp } = useTelegram()
  
  const isDark = webApp?.colorScheme === 'dark'

  return (
    <header
      className={`sticky top-0 z-50 ${
        isDark ? 'bg-[var(--tg-theme-secondary-bg-color)]' : 'bg-white'
      } border-b ${
        isDark ? 'border-gray-700' : 'border-gray-200'
      }`}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold">BRAND</div>
          </Link>
          {pathname !== '/search' && (
            <Link
              href="/search"
              className={`p-2 rounded-lg ${
                isDark
                  ? 'hover:bg-gray-700'
                  : 'hover:bg-gray-100'
              }`}
            >
              <svg
                className="w-6 h-6"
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
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}


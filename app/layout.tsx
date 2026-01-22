import type { Metadata } from 'next'
import './globals.css'
import { TelegramProvider } from '@/components/TelegramProvider'
import { TelegramWarning } from '@/components/TelegramWarning'

export const metadata: Metadata = {
  title: 'Каталог Бренда',
  description: 'Каталог одежды бренда в Telegram',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover',
  themeColor: '#2481cc',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <head>
        <script src="https://telegram.org/js/telegram-web-app.js"></script>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
        <meta name="theme-color" content="#2481cc" />
      </head>
      <body>
        <TelegramProvider>
          <TelegramWarning />
          {children}
        </TelegramProvider>
      </body>
    </html>
  )
}


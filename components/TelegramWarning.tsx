'use client'

import { useTelegram } from './TelegramProvider'
import { useEffect, useState } from 'react'

export function TelegramWarning() {
  const { webApp, isInTelegram, isReady } = useTelegram()
  const [showWarning, setShowWarning] = useState(false)

  useEffect(() => {
    if (isReady && !isInTelegram) {
      setShowWarning(true)
    }
  }, [isReady, isInTelegram])

  if (!showWarning || isInTelegram) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-red-600 text-white px-4 py-3 text-sm text-center shadow-lg">
      <div className="max-w-md mx-auto">
        <p className="font-bold mb-1">⚠️ Это приложение должно запускаться только из Telegram!</p>
        <p className="text-xs mb-2">
          Откройте это приложение через Telegram Mini App.
        </p>
        <div className="text-xs space-y-1">
          <p>Для запуска:</p>
          <ol className="list-decimal list-inside text-left max-w-xs mx-auto">
            <li>Создайте бота через @BotFather</li>
            <li>Создайте Mini App через /newapp</li>
            <li>Откройте ссылку в Telegram</li>
          </ol>
          <p className="mt-2">
            📖 Инструкция: TELEGRAM_SETUP.md
          </p>
        </div>
        <button
          onClick={() => setShowWarning(false)}
          className="mt-2 px-4 py-1 bg-white text-red-600 rounded text-xs font-bold hover:bg-gray-100"
        >
          Продолжить (только для разработки)
        </button>
      </div>
    </div>
  )
}


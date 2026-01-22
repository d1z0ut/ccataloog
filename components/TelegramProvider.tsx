'use client'

import { createContext, useContext, useEffect, useState } from 'react'

interface TelegramWebApp {
  initData: string
  initDataUnsafe: any
  version: string
  platform: string
  colorScheme: 'light' | 'dark'
  themeParams: any
  isExpanded: boolean
  viewportHeight: number
  viewportStableHeight: number
  headerColor: string
  backgroundColor: string
  BackButton: {
    isVisible: boolean
    onClick: (callback: () => void) => void
    offClick: (callback: () => void) => void
    show: () => void
    hide: () => void
  }
  MainButton: {
    text: string
    color: string
    textColor: string
    isVisible: boolean
    isActive: boolean
    isProgressVisible: boolean
    setText: (text: string) => void
    onClick: (callback: () => void) => void
    offClick: (callback: () => void) => void
    show: () => void
    hide: () => void
    enable: () => void
    disable: () => void
    showProgress: (leaveActive: boolean) => void
    hideProgress: () => void
    setParams: (params: {
      text?: string
      color?: string
      text_color?: string
      is_active?: boolean
      is_visible?: boolean
    }) => void
  }
  HapticFeedback: {
    impactOccurred: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void
    notificationOccurred: (type: 'error' | 'success' | 'warning') => void
    selectionChanged: () => void
  }
  ready: () => void
  expand: () => void
  close: () => void
  sendData: (data: string) => void
  openLink: (url: string, options?: { try_instant_view?: boolean }) => void
  openTelegramLink: (url: string) => void
  openInvoice: (url: string, callback?: (status: string) => void) => void
  showPopup: (params: {
    title?: string
    message: string
    buttons?: Array<{
      id?: string
      type?: 'default' | 'ok' | 'close' | 'cancel' | 'destructive'
      text: string
    }>
  }, callback?: (id: string) => void) => void
  showAlert: (message: string, callback?: () => void) => void
  showConfirm: (message: string, callback?: (confirmed: boolean) => void) => void
  showScanQrPopup: (params: {
    text?: string
  }, callback?: (data: string) => void) => void
  closeScanQrPopup: () => void
  readTextFromClipboard: (callback?: (text: string) => void) => void
  requestWriteAccess: (callback?: (granted: boolean) => void) => void
  requestContact: (callback?: (granted: boolean) => void) => void
  shareUrl: (url: string, text?: string) => void
}

declare global {
  interface Window {
    Telegram?: {
      WebApp: TelegramWebApp
    }
  }
}

interface TelegramContextType {
  webApp: TelegramWebApp | null
  isReady: boolean
  isInTelegram: boolean
}

const TelegramContext = createContext<TelegramContextType>({
  webApp: null,
  isReady: false,
  isInTelegram: false,
})

export function TelegramProvider({ children }: { children: React.ReactNode }) {
  const [webApp, setWebApp] = useState<TelegramWebApp | null>(null)
  const [isReady, setIsReady] = useState(false)
  const [isInTelegram, setIsInTelegram] = useState(false)

  useEffect(() => {
    // Проверяем, что приложение запущено в Telegram
    const checkTelegram = () => {
      if (typeof window !== 'undefined') {
        // Проверка по user agent
        const isTelegramWebView = /Telegram/i.test(navigator.userAgent)
        // Проверка наличия Telegram WebApp API
        const hasTelegramAPI = !!window.Telegram?.WebApp
        
        if (hasTelegramAPI || isTelegramWebView) {
          setIsInTelegram(true)
          return true
        }
      }
      return false
    }

    if (checkTelegram() && window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp
      
      // Инициализация Telegram WebApp
      tg.ready()
      tg.expand() // Разворачиваем на весь экран
      
      // Устанавливаем цвета темы Telegram
      if (tg.themeParams) {
        if (tg.themeParams.bg_color) {
          document.documentElement.style.setProperty('--tg-theme-bg-color', tg.themeParams.bg_color)
        }
        if (tg.themeParams.text_color) {
          document.documentElement.style.setProperty('--tg-theme-text-color', tg.themeParams.text_color)
        }
        if (tg.themeParams.hint_color) {
          document.documentElement.style.setProperty('--tg-theme-hint-color', tg.themeParams.hint_color)
        }
        if (tg.themeParams.link_color) {
          document.documentElement.style.setProperty('--tg-theme-link-color', tg.themeParams.link_color)
        }
        if (tg.themeParams.button_color) {
          document.documentElement.style.setProperty('--tg-theme-button-color', tg.themeParams.button_color)
        }
        if (tg.themeParams.button_text_color) {
          document.documentElement.style.setProperty('--tg-theme-button-text-color', tg.themeParams.button_text_color)
        }
        if (tg.themeParams.secondary_bg_color) {
          document.documentElement.style.setProperty('--tg-theme-secondary-bg-color', tg.themeParams.secondary_bg_color)
        }
      }
      
      // Устанавливаем высоту viewport
      const setViewportHeight = () => {
        const vh = tg.viewportHeight || window.innerHeight
        document.documentElement.style.setProperty('--tg-viewport-height', `${vh}px`)
        document.documentElement.style.setProperty('height', `${vh}px`)
        document.body.style.height = `${vh}px`
      }
      
      setViewportHeight()
      
      // Обработка изменения viewport через window events
      const handleResize = () => {
        setViewportHeight()
      }
      
      window.addEventListener('resize', handleResize)
      window.addEventListener('orientationchange', handleResize)
      
      // Периодическая проверка viewport (на случай, если Telegram изменит его)
      const viewportCheckInterval = setInterval(() => {
        if (tg.viewportHeight && tg.viewportHeight !== parseInt(document.documentElement.style.getPropertyValue('--tg-viewport-height') || '0')) {
          setViewportHeight()
        }
      }, 100)
      
      // Обработка изменения темы через проверку colorScheme
      let lastColorScheme = tg.colorScheme
      const themeCheckInterval = setInterval(() => {
        if (tg.colorScheme && tg.colorScheme !== lastColorScheme) {
          lastColorScheme = tg.colorScheme
          // Обновляем цвета темы
          if (tg.themeParams) {
            if (tg.themeParams.bg_color) {
              document.documentElement.style.setProperty('--tg-theme-bg-color', tg.themeParams.bg_color)
            }
            if (tg.themeParams.text_color) {
              document.documentElement.style.setProperty('--tg-theme-text-color', tg.themeParams.text_color)
            }
            if (tg.themeParams.secondary_bg_color) {
              document.documentElement.style.setProperty('--tg-theme-secondary-bg-color', tg.themeParams.secondary_bg_color)
            }
          }
        }
      }, 500)
      
      // Cleanup
      return () => {
        window.removeEventListener('resize', handleResize)
        window.removeEventListener('orientationchange', handleResize)
        clearInterval(viewportCheckInterval)
        clearInterval(themeCheckInterval)
      }
      
      // Отключаем зум на iOS
      const viewport = document.querySelector('meta[name="viewport"]')
      if (viewport) {
        viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover')
      }
      
      setWebApp(tg)
      setIsReady(true)
      
      // Cleanup функция
      return () => {
        window.removeEventListener('resize', handleResize)
        window.removeEventListener('orientationchange', handleResize)
        clearInterval(viewportCheckInterval)
        clearInterval(themeCheckInterval)
      }
    } else {
      // Если не в Telegram
      setIsInTelegram(false)
      setIsReady(true)
      
      // В продакшене можно редиректить или показывать ошибку
      if (process.env.NODE_ENV === 'production') {
        console.error('Это приложение должно запускаться только из Telegram')
      } else {
        console.warn('Telegram WebApp не обнаружен. Запуск в режиме разработки.')
      }
    }
  }, [])

  return (
    <TelegramContext.Provider value={{ webApp, isReady, isInTelegram }}>
      {children}
    </TelegramContext.Provider>
  )
}

export function useTelegram() {
  return useContext(TelegramContext)
}


import { create } from 'zustand'
import { TelegramState, TelegramWebApp, TelegramUser } from '@/types'

declare global {
  interface Window {
    Telegram?: {
      WebApp: TelegramWebApp
    }
  }
}

export const useTelegramStore = create<TelegramState>((set, get) => ({
  webApp: null,
  user: null,
  isLoading: true,
  isExpanded: false,

  initTelegram: async () => {
    try {
      if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
        const tg = window.Telegram.WebApp
        
        // Initialize Telegram WebApp
        tg.ready()
        tg.expand()
        
        // Set theme
        document.documentElement.style.setProperty('--tg-theme-bg-color', tg.themeParams.bg_color || '#17212b')
        document.documentElement.style.setProperty('--tg-theme-text-color', tg.themeParams.text_color || '#f5f5f5')
        document.documentElement.style.setProperty('--tg-theme-hint-color', tg.themeParams.hint_color || '#708499')
        document.documentElement.style.setProperty('--tg-theme-link-color', tg.themeParams.link_color || '#6ab7ff')
        document.documentElement.style.setProperty('--tg-theme-button-color', tg.themeParams.button_color || '#5288c1')
        document.documentElement.style.setProperty('--tg-theme-button-text-color', tg.themeParams.button_text_color || '#ffffff')
        document.documentElement.style.setProperty('--tg-theme-secondary-bg-color', tg.themeParams.secondary_bg_color || '#232e3c')

        set({
          webApp: tg,
          user: tg.initDataUnsafe.user || null,
          isExpanded: tg.isExpanded,
          isLoading: false,
        })
      } else {
        // Development mode - mock Telegram user
        const mockUser: TelegramUser = {
          id: 123456789,
          first_name: 'Test',
          last_name: 'User',
          username: 'testuser',
          language_code: 'en',
        }
        
        set({
          webApp: null,
          user: mockUser,
          isExpanded: true,
          isLoading: false,
        })
      }
    } catch (error) {
      console.error('Failed to initialize Telegram WebApp:', error)
      set({ isLoading: false })
    }
  },

  expandApp: () => {
    const { webApp } = get()
    if (webApp) {
      webApp.expand()
      set({ isExpanded: true })
    }
  },

  closeApp: () => {
    const { webApp } = get()
    if (webApp) {
      webApp.close()
    }
  },

  showBackButton: () => {
    const { webApp } = get()
    if (webApp) {
      webApp.BackButton.show()
    }
  },

  hideBackButton: () => {
    const { webApp } = get()
    if (webApp) {
      webApp.BackButton.hide()
    }
  },

  hapticFeedback: (type: 'light' | 'medium' | 'heavy') => {
    const { webApp } = get()
    if (webApp) {
      webApp.HapticFeedback.impactOccurred(type)
    }
  },
}))

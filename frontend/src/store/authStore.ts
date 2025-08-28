import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { AuthState, User, LoginForm } from '@/types'
import { api } from '@/utils/api'

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (userData: LoginForm) => {
        set({ isLoading: true })
        try {
          const response = await api.post<User>('/auth/login', userData)
          if (response.success && response.data) {
            set({
              user: response.data,
              isAuthenticated: true,
              isLoading: false,
            })
          }
        } catch (error) {
          console.error('Login failed:', error)
          set({ isLoading: false })
          throw error
        }
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        })
        localStorage.removeItem('auth-storage')
      },

      checkAuth: async () => {
        const { user } = get()
        if (!user) return

        set({ isLoading: true })
        try {
          const response = await api.get<User>('/auth/me')
          if (response.success && response.data) {
            set({
              user: response.data,
              isAuthenticated: true,
              isLoading: false,
            })
          } else {
            set({
              user: null,
              isAuthenticated: false,
              isLoading: false,
            })
          }
        } catch (error) {
          console.error('Auth check failed:', error)
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          })
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)

import axios, { AxiosResponse } from 'axios'
import { ApiResponse } from '@/types'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

// Create axios instance
const axiosInstance = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const authData = localStorage.getItem('auth-storage')
    if (authData) {
      try {
        const { state } = JSON.parse(authData)
        if (state?.user?.id) {
          config.headers.Authorization = `Bearer ${state.user.id}`
        }
      } catch (error) {
        console.error('Failed to parse auth data:', error)
      }
    }

    // Add Telegram init data if available
    if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp
      if (tg.initData) {
        config.headers['X-Telegram-Init-Data'] = tg.initData
      }
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
axiosInstance.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    return response
  },
  (error) => {
    if (error.response?.status === 401) {
      // Clear auth data on unauthorized
      localStorage.removeItem('auth-storage')
      window.location.reload()
    }
    return Promise.reject(error)
  }
)

// API methods
export const api = {
  get: async <T = any>(url: string): Promise<ApiResponse<T>> => {
    const response = await axiosInstance.get<ApiResponse<T>>(url)
    return response.data
  },

  post: async <T = any>(url: string, data?: any): Promise<ApiResponse<T>> => {
    const response = await axiosInstance.post<ApiResponse<T>>(url, data)
    return response.data
  },

  put: async <T = any>(url: string, data?: any): Promise<ApiResponse<T>> => {
    const response = await axiosInstance.put<ApiResponse<T>>(url, data)
    return response.data
  },

  delete: async <T = any>(url: string): Promise<ApiResponse<T>> => {
    const response = await axiosInstance.delete<ApiResponse<T>>(url)
    return response.data
  },

  patch: async <T = any>(url: string, data?: any): Promise<ApiResponse<T>> => {
    const response = await axiosInstance.patch<ApiResponse<T>>(url, data)
    return response.data
  },
}

export default api

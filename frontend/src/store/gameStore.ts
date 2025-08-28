import { create } from 'zustand'
import { GameState, GameSession, Leaderboard } from '@/types'
import { api } from '@/utils/api'

export const useGameStore = create<GameState>((set, get) => ({
  currentSession: null,
  leaderboard: [],
  isPlaying: false,
  isLoading: false,

  startGame: async (gameType: string) => {
    set({ isLoading: true })
    try {
      const response = await api.post<GameSession>('/games/start', { gameType })
      if (response.success && response.data) {
        set({
          currentSession: response.data,
          isPlaying: true,
          isLoading: false,
        })
      }
    } catch (error) {
      console.error('Failed to start game:', error)
      set({ isLoading: false })
      throw error
    }
  },

  endGame: async (score: number) => {
    const { currentSession } = get()
    if (!currentSession) return

    set({ isLoading: true })
    try {
      const response = await api.post<GameSession>(`/games/${currentSession.id}/end`, {
        score,
      })
      if (response.success && response.data) {
        set({
          currentSession: response.data,
          isPlaying: false,
          isLoading: false,
        })
      }
    } catch (error) {
      console.error('Failed to end game:', error)
      set({ isLoading: false })
      throw error
    }
  },

  fetchLeaderboard: async (gameType?: string) => {
    set({ isLoading: true })
    try {
      const url = gameType ? `/games/leaderboard?gameType=${gameType}` : '/games/leaderboard'
      const response = await api.get<Leaderboard[]>(url)
      if (response.success && response.data) {
        set({
          leaderboard: response.data,
          isLoading: false,
        })
      }
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error)
      set({ isLoading: false })
    }
  },
}))

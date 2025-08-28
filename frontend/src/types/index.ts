// Telegram WebApp types
export interface TelegramUser {
  id: number
  first_name: string
  last_name?: string
  username?: string
  language_code?: string
  is_premium?: boolean
  photo_url?: string
}

export interface TelegramWebApp {
  initData: string
  initDataUnsafe: {
    user?: TelegramUser
    chat_type?: string
    chat_instance?: string
    start_param?: string
    auth_date?: number
    hash?: string
  }
  version: string
  platform: string
  colorScheme: 'light' | 'dark'
  themeParams: {
    bg_color?: string
    text_color?: string
    hint_color?: string
    link_color?: string
    button_color?: string
    button_text_color?: string
    secondary_bg_color?: string
  }
  isExpanded: boolean
  viewportHeight: number
  viewportStableHeight: number
  headerColor: string
  backgroundColor: string
  BackButton: {
    isVisible: boolean
    show(): void
    hide(): void
    onClick(callback: () => void): void
    offClick(callback: () => void): void
  }
  MainButton: {
    text: string
    color: string
    textColor: string
    isVisible: boolean
    isActive: boolean
    isProgressVisible: boolean
    setText(text: string): void
    onClick(callback: () => void): void
    offClick(callback: () => void): void
    show(): void
    hide(): void
    enable(): void
    disable(): void
    showProgress(leaveActive?: boolean): void
    hideProgress(): void
  }
  HapticFeedback: {
    impactOccurred(style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft'): void
    notificationOccurred(type: 'error' | 'success' | 'warning'): void
    selectionChanged(): void
  }
  expand(): void
  close(): void
  ready(): void
}

// API types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export interface User {
  id: string
  telegramId: number
  firstName: string
  lastName?: string
  username?: string
  languageCode?: string
  isPremium?: boolean
  photoUrl?: string
  createdAt: string
  updatedAt: string
}

export interface GameSession {
  id: string
  userId: string
  gameType: string
  score: number
  duration: number
  completed: boolean
  createdAt: string
}

export interface Leaderboard {
  id: string
  userId: string
  user: User
  gameType: string
  bestScore: number
  totalGames: number
  rank: number
}

// Form types
export interface LoginForm {
  telegramId: number
  firstName: string
  lastName?: string
  username?: string
}

export interface GameForm {
  gameType: string
  difficulty: 'easy' | 'medium' | 'hard'
}

// Store types
export interface TelegramState {
  webApp: TelegramWebApp | null
  user: TelegramUser | null
  isLoading: boolean
  isExpanded: boolean
  initTelegram: () => Promise<void>
  expandApp: () => void
  closeApp: () => void
  showBackButton: () => void
  hideBackButton: () => void
  hapticFeedback: (type: 'light' | 'medium' | 'heavy') => void
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (userData: LoginForm) => Promise<void>
  logout: () => void
  checkAuth: () => Promise<void>
}

export interface GameState {
  currentSession: GameSession | null
  leaderboard: Leaderboard[]
  isPlaying: boolean
  isLoading: boolean
  startGame: (gameType: string) => Promise<void>
  endGame: (score: number) => Promise<void>
  fetchLeaderboard: (gameType?: string) => Promise<void>
}

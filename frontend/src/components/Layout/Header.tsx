import { motion } from 'framer-motion'
import { Settings, User } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useTelegramStore } from '@/store/telegramStore'
import { useAuthStore } from '@/store/authStore'

const Header = () => {
  const navigate = useNavigate()
  const { user: telegramUser, hapticFeedback } = useTelegramStore()
  const { user } = useAuthStore()

  const handleProfileClick = () => {
    hapticFeedback('light')
    navigate('/profile')
  }

  const handleSettingsClick = () => {
    hapticFeedback('light')
    navigate('/settings')
  }

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-effect sticky top-0 z-50 px-4 py-3 safe-area-top"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full bg-gradient-to-r from-telegram-button to-telegram-link flex items-center justify-center cursor-pointer"
            onClick={handleProfileClick}
          >
            {telegramUser?.photo_url ? (
              <img
                src={telegramUser.photo_url}
                alt="Profile"
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <User className="w-5 h-5 text-white" />
            )}
          </motion.div>
          
          <div>
            <h1 className="text-lg font-semibold text-telegram-text">
              {telegramUser?.first_name || 'User'}
            </h1>
            <p className="text-sm text-telegram-hint">
              Welcome to Mini App
            </p>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSettingsClick}
          className="p-2 rounded-lg bg-telegram-secondaryBg/50 hover:bg-telegram-secondaryBg transition-colors"
        >
          <Settings className="w-5 h-5 text-telegram-text" />
        </motion.button>
      </div>
    </motion.header>
  )
}

export default Header

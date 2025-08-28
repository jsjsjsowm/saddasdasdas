import { motion } from 'framer-motion'
import { Home, User, Gamepad2, Settings } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTelegramStore } from '@/store/telegramStore'
import clsx from 'clsx'

const BottomNav = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { hapticFeedback } = useTelegramStore()

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/game', icon: Gamepad2, label: 'Game' },
    { path: '/profile', icon: User, label: 'Profile' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ]

  const handleNavClick = (path: string) => {
    hapticFeedback('light')
    navigate(path)
  }

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed bottom-0 left-0 right-0 glass-effect border-t border-telegram-button/10 safe-area-bottom"
    >
      <div className="flex items-center justify-around px-4 py-2">
        {navItems.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path
          
          return (
            <motion.button
              key={path}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleNavClick(path)}
              className={clsx(
                'flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-all duration-200',
                isActive
                  ? 'bg-telegram-button/20 text-telegram-button'
                  : 'text-telegram-hint hover:text-telegram-text'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{label}</span>
              
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-telegram-button rounded-full"
                />
              )}
            </motion.button>
          )
        })}
      </div>
    </motion.nav>
  )
}

export default BottomNav

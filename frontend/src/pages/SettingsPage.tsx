import { motion } from 'framer-motion'
import { Bell, Moon, Globe, Shield, Info, LogOut } from 'lucide-react'
import { useTelegramStore } from '@/store/telegramStore'
import { useAuthStore } from '@/store/authStore'
import toast from 'react-hot-toast'

const SettingsPage = () => {
  const { hapticFeedback } = useTelegramStore()
  const { logout } = useAuthStore()

  const handleLogout = () => {
    hapticFeedback('medium')
    logout()
    toast.success('Logged out successfully')
  }

  const settingsGroups = [
    {
      title: 'Preferences',
      items: [
        { icon: Bell, label: 'Notifications', value: 'On', action: () => hapticFeedback('light') },
        { icon: Moon, label: 'Dark Mode', value: 'Auto', action: () => hapticFeedback('light') },
        { icon: Globe, label: 'Language', value: 'English', action: () => hapticFeedback('light') },
      ],
    },
    {
      title: 'Privacy & Security',
      items: [
        { icon: Shield, label: 'Privacy Settings', action: () => hapticFeedback('light') },
        { icon: Info, label: 'About', action: () => hapticFeedback('light') },
      ],
    },
    {
      title: 'Account',
      items: [
        { icon: LogOut, label: 'Logout', action: handleLogout, danger: true },
      ],
    },
  ]

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-4"
      >
        <h1 className="text-2xl font-bold gradient-text">Settings</h1>
        <p className="text-telegram-hint mt-2">Customize your experience</p>
      </motion.div>

      {/* Settings Groups */}
      {settingsGroups.map((group, groupIndex) => (
        <motion.div
          key={group.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: groupIndex * 0.1 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-telegram-text mb-4">
            {group.title}
          </h3>
          <div className="space-y-1">
            {group.items.map((item, itemIndex) => (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: (groupIndex * 0.1) + (itemIndex * 0.05) }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={item.action}
                className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                  item.danger
                    ? 'hover:bg-red-500/10 text-red-400'
                    : 'hover:bg-telegram-secondaryBg/50 text-telegram-text'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.value && (
                  <span className="text-telegram-hint text-sm">{item.value}</span>
                )}
              </motion.button>
            ))}
          </div>
        </motion.div>
      ))}

      {/* App Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card text-center"
      >
        <h3 className="text-lg font-semibold text-telegram-text mb-2">
          Telegram Mini App
        </h3>
        <p className="text-telegram-hint text-sm mb-2">Version 1.0.0</p>
        <p className="text-telegram-hint text-xs">
          Built with React, TypeScript, and ❤️
        </p>
      </motion.div>
    </div>
  )
}

export default SettingsPage

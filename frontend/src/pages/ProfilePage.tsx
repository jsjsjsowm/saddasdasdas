import { motion } from 'framer-motion'
import { User, Trophy, Calendar, Star, Edit } from 'lucide-react'
import { useTelegramStore } from '@/store/telegramStore'
import { useAuthStore } from '@/store/authStore'

const ProfilePage = () => {
  const { user: telegramUser, hapticFeedback } = useTelegramStore()
  const { user } = useAuthStore()

  const achievements = [
    { icon: Trophy, title: 'First Win', description: 'Won your first game', unlocked: true },
    { icon: Star, title: 'High Scorer', description: 'Scored over 1000 points', unlocked: true },
    { icon: Calendar, title: 'Daily Player', description: 'Played 7 days in a row', unlocked: false },
  ]

  return (
    <div className="p-4 space-y-6">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-telegram-button to-telegram-link flex items-center justify-center"
        >
          {telegramUser?.photo_url ? (
            <img
              src={telegramUser.photo_url}
              alt="Profile"
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <User className="w-12 h-12 text-white" />
          )}
        </motion.div>
        
        <h2 className="text-2xl font-bold text-telegram-text mb-1">
          {telegramUser?.first_name} {telegramUser?.last_name}
        </h2>
        {telegramUser?.username && (
          <p className="text-telegram-hint mb-4">@{telegramUser.username}</p>
        )}
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => hapticFeedback('light')}
          className="btn-secondary"
        >
          <Edit className="w-4 h-4 mr-2" />
          Edit Profile
        </motion.button>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-4"
      >
        {[
          { label: 'Games', value: '42' },
          { label: 'Best Score', value: '1,250' },
          { label: 'Rank', value: '#15' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="card text-center"
          >
            <p className="text-2xl font-bold text-telegram-text">{stat.value}</p>
            <p className="text-sm text-telegram-hint">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
      >
        <h3 className="text-lg font-semibold text-telegram-text mb-4">
          Achievements
        </h3>
        <div className="space-y-3">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className={`flex items-center space-x-3 p-3 rounded-lg ${
                achievement.unlocked
                  ? 'bg-telegram-button/10 border border-telegram-button/20'
                  : 'bg-telegram-secondaryBg/50 opacity-60'
              }`}
            >
              <achievement.icon
                className={`w-8 h-8 ${
                  achievement.unlocked ? 'text-telegram-button' : 'text-telegram-hint'
                }`}
              />
              <div className="flex-1">
                <h4 className="font-medium text-telegram-text">
                  {achievement.title}
                </h4>
                <p className="text-sm text-telegram-hint">
                  {achievement.description}
                </p>
              </div>
              {achievement.unlocked && (
                <div className="w-2 h-2 bg-telegram-button rounded-full" />
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default ProfilePage

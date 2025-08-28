import { motion } from 'framer-motion'
import { Play, Trophy, Users, Zap } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useTelegramStore } from '@/store/telegramStore'
import { useGameStore } from '@/store/gameStore'
import { useAuthStore } from '@/store/authStore'

const HomePage = () => {
  const navigate = useNavigate()
  const { hapticFeedback } = useTelegramStore()
  const { leaderboard, fetchLeaderboard } = useGameStore()
  const { user } = useAuthStore()

  const handlePlayGame = () => {
    hapticFeedback('medium')
    navigate('/game')
  }

  const handleViewLeaderboard = () => {
    hapticFeedback('light')
    fetchLeaderboard()
  }

  const stats = [
    { icon: Play, label: 'Games Played', value: '12', color: 'text-green-400' },
    { icon: Trophy, label: 'Best Score', value: '1,250', color: 'text-yellow-400' },
    { icon: Users, label: 'Rank', value: '#42', color: 'text-blue-400' },
    { icon: Zap, label: 'Streak', value: '5', color: 'text-purple-400' },
  ]

  return (
    <div className="p-4 space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-8"
      >
        <motion.h1
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className="text-3xl font-bold gradient-text mb-2"
        >
          Welcome Back!
        </motion.h1>
        <p className="text-telegram-hint">
          Ready for your next challenge?
        </p>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-4"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handlePlayGame}
          className="w-full btn-primary py-4 text-lg font-semibold rounded-xl bg-gradient-to-r from-telegram-button to-telegram-link"
        >
          <Play className="w-6 h-6 inline mr-2" />
          Start New Game
        </motion.button>

        <div className="grid grid-cols-2 gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleViewLeaderboard}
            className="btn-secondary py-3"
          >
            <Trophy className="w-5 h-5 inline mr-2" />
            Leaderboard
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/profile')}
            className="btn-secondary py-3"
          >
            <Users className="w-5 h-5 inline mr-2" />
            Profile
          </motion.button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 gap-4"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="card text-center"
          >
            <stat.icon className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
            <p className="text-2xl font-bold text-telegram-text mb-1">
              {stat.value}
            </p>
            <p className="text-sm text-telegram-hint">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card"
      >
        <h3 className="text-lg font-semibold text-telegram-text mb-4">
          Recent Activity
        </h3>
        <div className="space-y-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-telegram-button rounded-full" />
                <span className="text-telegram-text">Game completed</span>
              </div>
              <span className="text-telegram-hint text-sm">2h ago</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default HomePage

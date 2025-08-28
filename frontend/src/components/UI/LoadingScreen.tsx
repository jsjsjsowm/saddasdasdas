import { motion } from 'framer-motion'

const LoadingScreen = () => {
  return (
    <div className="min-h-screen bg-telegram-bg flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-telegram-button/20 border-t-telegram-button rounded-full mx-auto mb-4"
        />
        <h2 className="text-xl font-semibold text-telegram-text mb-2">
          Loading...
        </h2>
        <p className="text-telegram-hint">
          Initializing Telegram Mini App
        </p>
      </motion.div>
    </div>
  )
}

export default LoadingScreen

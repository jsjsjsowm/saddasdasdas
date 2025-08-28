import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, RotateCcw, Trophy, Timer } from 'lucide-react'
import { useTelegramStore } from '@/store/telegramStore'
import { useGameStore } from '@/store/gameStore'
import toast from 'react-hot-toast'

const GamePage = () => {
  const { hapticFeedback } = useTelegramStore()
  const { currentSession, isPlaying, startGame, endGame } = useGameStore()
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(60)
  const [gameStarted, setGameStarted] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (gameStarted && !isPaused && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleGameEnd()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [gameStarted, isPaused, timeLeft])

  const handleStartGame = async () => {
    try {
      hapticFeedback('medium')
      await startGame('quick-tap')
      setGameStarted(true)
      setScore(0)
      setTimeLeft(60)
      toast.success('Game started!')
    } catch (error) {
      toast.error('Failed to start game')
    }
  }

  const handleGameEnd = async () => {
    try {
      if (currentSession) {
        await endGame(score)
        hapticFeedback('heavy')
        toast.success(`Game ended! Score: ${score}`)
      }
      setGameStarted(false)
      setIsPaused(false)
    } catch (error) {
      toast.error('Failed to end game')
    }
  }

  const handleTap = () => {
    if (gameStarted && !isPaused) {
      hapticFeedback('light')
      setScore((prev) => prev + 10)
    }
  }

  const handlePause = () => {
    setIsPaused(!isPaused)
    hapticFeedback('light')
  }

  const handleRestart = () => {
    setGameStarted(false)
    setScore(0)
    setTimeLeft(60)
    setIsPaused(false)
    hapticFeedback('medium')
  }

  return (
    <div className="p-4 space-y-6">
      {/* Game Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-2xl font-bold gradient-text mb-2">Quick Tap Game</h1>
        <p className="text-telegram-hint">Tap as fast as you can!</p>
      </motion.div>

      {/* Game Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 gap-4"
      >
        <div className="card text-center">
          <Trophy className="w-8 h-8 mx-auto mb-2 text-yellow-400" />
          <p className="text-2xl font-bold text-telegram-text">{score}</p>
          <p className="text-sm text-telegram-hint">Score</p>
        </div>
        <div className="card text-center">
          <Timer className="w-8 h-8 mx-auto mb-2 text-blue-400" />
          <p className="text-2xl font-bold text-telegram-text">{timeLeft}s</p>
          <p className="text-sm text-telegram-hint">Time Left</p>
        </div>
      </motion.div>

      {/* Game Area */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="card min-h-[300px] flex items-center justify-center"
      >
        <AnimatePresence mode="wait">
          {!gameStarted ? (
            <motion.button
              key="start"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleStartGame}
              className="btn-primary px-8 py-4 text-lg font-semibold rounded-xl bg-gradient-to-r from-telegram-button to-telegram-link"
            >
              <Play className="w-6 h-6 mr-2" />
              Start Game
            </motion.button>
          ) : (
            <motion.div
              key="game"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-center w-full"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleTap}
                className="w-48 h-48 mx-auto mb-6 rounded-full bg-gradient-to-r from-telegram-button to-telegram-link flex items-center justify-center text-white font-bold text-2xl shadow-lg"
                disabled={isPaused || timeLeft === 0}
              >
                {isPaused ? 'PAUSED' : timeLeft === 0 ? 'GAME OVER' : 'TAP!'}
              </motion.button>

              <div className="flex justify-center space-x-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handlePause}
                  className="btn-secondary"
                  disabled={timeLeft === 0}
                >
                  {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleRestart}
                  className="btn-secondary"
                >
                  <RotateCcw className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Game Instructions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
      >
        <h3 className="text-lg font-semibold text-telegram-text mb-3">
          How to Play
        </h3>
        <ul className="space-y-2 text-telegram-hint">
          <li>• Tap the circle as fast as you can</li>
          <li>• Each tap gives you 10 points</li>
          <li>• You have 60 seconds to get the highest score</li>
          <li>• Use pause button if you need a break</li>
        </ul>
      </motion.div>
    </div>
  )
}

export default GamePage

import { Outlet, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import Header from './Header'
import BottomNav from './BottomNav'
import { useTelegramStore } from '@/store/telegramStore'

const Layout = () => {
  const location = useLocation()
  const { webApp } = useTelegramStore()

  return (
    <div className="min-h-screen bg-telegram-bg flex flex-col">
      <Header />
      
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="flex-1 pb-20 safe-area-bottom"
      >
        <Outlet />
      </motion.main>

      <BottomNav />
      
      {/* Telegram WebApp viewport adjustment */}
      {webApp && (
        <div
          style={{
            height: `${webApp.viewportStableHeight}px`,
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            pointerEvents: 'none',
            zIndex: -1,
          }}
        />
      )}
    </div>
  )
}

export default Layout

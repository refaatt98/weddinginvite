import { Outlet, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect } from 'react'
import Header from './Header'
import Footer from './Footer'
import BottomNav from './BottomNav'
import Petals from './Petals'
import FloralBackdrop from './FloralBackdrop'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <div className="relative flex min-h-dvh flex-col">
      <FloralBackdrop />
      <Petals count={10} />
      <Header />
      <AnimatePresence mode="wait">
        <motion.main
          key={pathname}
          className="relative z-10 flex-1"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <Footer />
      <BottomNav />
    </div>
  )
}

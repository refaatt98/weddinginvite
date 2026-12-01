import { Outlet, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import BottomNav from './BottomNav'
import Petals from './Petals'
import EnvelopeIntro from './EnvelopeIntro'

export default function Layout() {
  const { pathname } = useLocation()
  const [introOpened, setIntroOpened] = useState(false)
  const showIntro = (pathname === '/' || pathname === '') && !introOpened

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <div className="relative flex min-h-dvh flex-col">
      <div aria-hidden="true" className="garden-background garden-page-background" />
      <Petals count={12} />
      <Header />
      {showIntro && <EnvelopeIntro onOpen={() => setIntroOpened(true)} />}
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

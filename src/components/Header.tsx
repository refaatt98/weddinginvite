import { NavLink, Link } from 'react-router'
import { motion, useScroll, useMotionValueEvent } from 'motion/react'
import { useState } from 'react'
import { Monogram } from './Ornaments'
import { navItems } from './nav'

export default function Header() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 12))

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? 'border-b border-linen/70 bg-cream/85 backdrop-blur-md' : 'bg-cream/40 backdrop-blur-[2px]'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5" aria-label="الرئيسية">
          <Monogram className="h-9 w-9 text-[15px]" />
          <div className="leading-tight">
            <div className="font-serif text-[14px] font-bold text-ink">محمد و أروى</div>
            <div className="font-latin text-[11px] italic text-gold">16 · 04 · 2027</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((n) => (
            <NavLink key={n.to} to={n.to} end className="relative px-3 py-1.5 text-[13.5px]">
              {({ isActive }) => (
                <>
                  <span className={isActive ? 'text-rose-deep' : 'text-cocoa hover:text-ink'}>{n.label}</span>
                  {isActive && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-blush/70" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <span className="hidden w-[120px] lg:block" />
      </div>
    </header>
  )
}

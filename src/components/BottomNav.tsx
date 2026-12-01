import { NavLink } from 'react-router'
import { motion } from 'motion/react'
import { navItems } from './nav'

/** شريط تنقّل سفلي للجوال */
export default function BottomNav() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-linen/80 bg-ivory/90 backdrop-blur-md md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {navItems.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink to={to} end className="relative flex flex-col items-center gap-0.5 py-2">
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span layoutId="tab-dot" className="absolute top-0 h-0.5 w-8 rounded-full bg-rose-deep" transition={{ type: 'spring', stiffness: 500, damping: 35 }} />
                  )}
                  <Icon className={`h-[18px] w-[18px] transition ${isActive ? 'text-rose-deep' : 'text-muted'}`} strokeWidth={1.6} />
                  <span className={`text-[10.5px] ${isActive ? 'font-medium text-rose-deep' : 'text-muted'}`}>{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

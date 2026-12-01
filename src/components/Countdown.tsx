import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { toArabicDigits } from '../lib/format'

function diff(target: number) {
  const ms = Math.max(0, target - Date.now())
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor((ms / 3600000) % 24),
    minutes: Math.floor((ms / 60000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
  }
}

export default function Countdown({ date, compact = false }: { date: string; compact?: boolean }) {
  const target = new Date(date).getTime()
  const [t, setT] = useState(() => diff(target))
  useEffect(() => {
    const id = setInterval(() => setT(diff(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  const units = [
    { label: 'يوم', value: t.days },
    { label: 'ساعة', value: t.hours },
    { label: 'دقيقة', value: t.minutes },
    { label: 'ثانية', value: t.seconds },
  ]

  return (
    <div className={`grid grid-cols-4 ${compact ? 'gap-2' : 'gap-2.5 sm:gap-4'}`} role="timer" aria-label="العد التنازلي للزفاف">
      {units.map((u) => (
        <div key={u.label} className={`card relative overflow-hidden text-center ${compact ? 'px-1 py-2' : 'px-1 py-3 sm:py-4'}`}>
          <div className={`relative mx-auto overflow-hidden font-serif font-bold text-rose-deep ${compact ? 'h-7 text-[20px]' : 'h-8 text-[22px] sm:h-10 sm:text-[30px]'}`}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={u.value}
                className="block leading-[1.45]"
                initial={{ y: -16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 16, opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                {toArabicDigits(String(u.value).padStart(2, '0'))}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="text-[11px] text-muted sm:text-[12px]">{u.label}</div>
        </div>
      ))}
    </div>
  )
}

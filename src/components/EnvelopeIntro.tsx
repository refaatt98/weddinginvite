import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { createPortal } from 'react-dom'
import FloralBackdrop from './FloralBackdrop'

const W = 340
const H = 230
const TIP = 150 // عمق لسان الدانتيل

/** حواف دانتيل مموّجة على ضلعي اللسان */
function scallops() {
  const items: { x: number; y: number; r: number }[] = []
  const n = 11
  for (const side of [0, 1]) {
    for (let i = 0; i <= n; i++) {
      const t = i / n
      const x = side === 0 ? t * (W / 2) : W - t * (W / 2)
      const y = t * TIP
      items.push({ x, y, r: 9 + Math.sin(t * Math.PI) * 3 })
    }
  }
  return items
}

function LaceFlap() {
  const sc = scallops()
  return (
    <svg viewBox={`-14 -4 ${W + 28} ${TIP + 22}`} className="h-full w-full overflow-visible" aria-hidden>
      <defs>
        <linearGradient id="laceFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e7c1c3" />
          <stop offset="1" stopColor="#d9a9ad" />
        </linearGradient>
        <pattern id="lacePattern" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="11" cy="11" r="5.5" fill="none" stroke="#f6e1e1" strokeWidth="1.2" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse key={a} cx="11" cy="4.5" rx="1.6" ry="2.6" fill="#f3d8d9" transform={`rotate(${a} 11 11)`} />
          ))}
          <circle cx="11" cy="11" r="1.6" fill="#c98f96" />
          <circle cx="0" cy="0" r="1.3" fill="#f3d8d9" />
          <circle cx="22" cy="22" r="1.3" fill="#f3d8d9" />
        </pattern>
        <filter id="laceShadow" x="-10%" y="-10%" width="120%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#8a5d63" floodOpacity=".3" />
        </filter>
      </defs>
      <g filter="url(#laceShadow)">
        {sc.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="url(#laceFill)" />
        ))}
        <path d={`M0 0 H${W} L${W / 2} ${TIP} Z`} fill="url(#laceFill)" />
      </g>
      <path d={`M6 2 H${W - 6} L${W / 2} ${TIP - 8} Z`} fill="url(#lacePattern)" opacity=".9" />
      {sc.map((s, i) => (
        <circle key={`o${i}`} cx={s.x} cy={s.y} r={s.r - 4} fill="none" stroke="#f6e1e1" strokeWidth="1" strokeDasharray="1.5 2.5" />
      ))}
      {/* زهرة دانتيل وسطى */}
      <g transform={`translate(${W / 2} ${TIP * 0.45})`}>
        {Array.from({ length: 8 }, (_, i) => (
          <ellipse key={i} cx="0" cy="-13" rx="5" ry="10" fill="none" stroke="#f6e1e1" strokeWidth="1.3" transform={`rotate(${i * 45})`} />
        ))}
        <circle r="5" fill="#f6e1e1" />
      </g>
    </svg>
  )
}

function WaxSeal() {
  return (
    <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-[0_4px_6px_rgba(120,70,75,.35)]" aria-hidden>
      <defs>
        <radialGradient id="wax" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#f3d6d4" />
          <stop offset=".6" stopColor="#dcaeaf" />
          <stop offset="1" stopColor="#c08e92" />
        </radialGradient>
      </defs>
      <path d="M40 3c7 0 9 4 15 6s11 2 13 8 0 9 3 15 4 9 1 15-8 7-10 13-6 9-12 11-8 0-12 3-9 3-14-1-9-3-12-9-3-10-7-15-2-10 0-15 6-6 7-12 4-9 10-12 9 1 13-2S33 3 40 3z" fill="url(#wax)" />
      <circle cx="40" cy="40" r="24" fill="none" stroke="#b97f86" strokeWidth="1.4" opacity=".6" />
      <circle cx="40" cy="40" r="21" fill="none" stroke="#f7e2e0" strokeWidth=".8" opacity=".7" />
      <text x="40" y="47" textAnchor="middle" fontFamily="Aref Ruqaa, serif" fontSize="19" fill="#a9707a" opacity=".9">م أ</text>
    </svg>
  )
}

/** مغلّف وردي بلسان دانتيل وختم شمع — يُفتح بلمسة مرة واحدة لكل جلسة */
export default function EnvelopeIntro() {
  const [open, setOpen] = useState(() => {
    try {
      return sessionStorage.getItem('wi:opened') === '1'
    } catch {
      return false
    }
  })
  const [opening, setOpening] = useState(false)

  const handleOpen = () => {
    if (opening) return
    setOpening(true)
    setTimeout(() => {
      setOpen(true)
      try {
        sessionStorage.setItem('wi:opened', '1')
      } catch {
        /* ignore */
      }
    }, 1900)
  }

  return createPortal(
    <AnimatePresence>
      {!open && (
        <motion.div className="fixed inset-0 z-50 grid place-items-center overflow-hidden px-4" exit={{ opacity: 0, scale: 1.06 }} transition={{ duration: 0.8 }}>
          <FloralBackdrop />
          <div className="relative flex flex-col items-center">
            <motion.button
              onClick={handleOpen}
              aria-label="افتح الدعوة"
              initial={{ opacity: 0, y: 24, rotate: -3 }}
              animate={opening ? { opacity: 1, y: 60, rotate: 0, scale: 0.97 } : { opacity: 1, y: 0, rotate: -2 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[min(86vw,360px)] [perspective:1100px]"
              style={{ aspectRatio: `${W} / ${H}` }}
            >
              {/* بطاقة الدعوة الداخلية */}
              <motion.div
                className="paper absolute inset-x-[6%] top-[4%] bottom-[6%] grid place-items-center rounded-md border border-linen shadow-sm"
                animate={opening ? { y: '-62%' } : { y: 0 }}
                transition={{ delay: 0.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                style={{ zIndex: opening ? 1 : 0 }}
              >
                <div className="text-center">
                  <p className="text-[10px] text-muted">ندعوكم لحضور زفاف</p>
                  <div className="font-display text-[24px] leading-snug text-rose-deep">محمد & أروى</div>
                  <div className="font-latin text-[12px] italic text-gold">16 . 04 . 2027</div>
                </div>
              </motion.div>

              {/* الجيب الأمامي */}
              <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 z-[2] h-full w-full" aria-hidden>
                <defs>
                  <linearGradient id="envBody" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#ecc8c7" />
                    <stop offset="1" stopColor="#dcaeae" />
                  </linearGradient>
                  <linearGradient id="envSide" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#e6bcbc" />
                    <stop offset="1" stopColor="#d6a3a5" />
                  </linearGradient>
                </defs>
                <path d={`M0 0 L${W / 2} ${H * 0.55} L${W} 0 V${H} H0Z`} fill="url(#envBody)" />
                <path d={`M0 ${H} L${W / 2} ${H * 0.5} L${W} ${H}Z`} fill="url(#envSide)" />
                <path d={`M0 ${H} L${W / 2} ${H * 0.5} L${W} ${H}`} fill="none" stroke="#c99599" strokeWidth=".8" opacity=".5" />
              </svg>
              <div className="pointer-events-none absolute inset-0 z-[1] rounded-[3px] shadow-[0_30px_60px_-28px_rgba(110,60,65,.6)]" />

              {/* لسان الدانتيل */}
              <motion.div
                className="absolute inset-x-[-4%] top-[-2%] h-[72%] origin-top"
                style={{ transformStyle: 'preserve-3d', zIndex: opening ? 0 : 3 }}
                animate={opening ? { rotateX: 178 } : { rotateX: 0 }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
              >
                <LaceFlap />
              </motion.div>

              {/* ختم الشمع */}
              <motion.div
                className="absolute left-1/2 top-[60%] z-[4] h-[64px] w-[64px] -translate-x-1/2 -translate-y-1/2"
                animate={opening ? { scale: 0.4, opacity: 0, rotate: 30 } : { scale: [1, 1.05, 1] }}
                transition={opening ? { duration: 0.35 } : { duration: 2.4, repeat: Infinity }}
              >
                <WaxSeal />
              </motion.div>
            </motion.button>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: opening ? 0 : 1 }}
              transition={{ delay: opening ? 0 : 0.9 }}
              className="mt-10 flex items-baseline gap-5 text-cocoa"
            >
              <span className="font-latin text-[20px] italic">Click to Open</span>
              <span className="font-display text-[20px]">اضغط للفتح</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

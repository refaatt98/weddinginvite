import { useMemo } from 'react'
import { motion, useReducedMotion } from 'motion/react'

/** بتلات ورد تتساقط بهدوء في الخلفية */
export default function Petals({ count = 14 }: { count?: number }) {
  const reduce = useReducedMotion()
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 8 + Math.random() * 10,
        duration: 12 + Math.random() * 12,
        delay: Math.random() * -24,
        drift: (Math.random() - 0.5) * 120,
        rotate: Math.random() * 360,
        color: ['#e9b8c0', '#f4dadd', '#d48e9b', '#efe3d3'][i % 4],
      })),
    [count],
  )
  if (reduce) return null
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {petals.map((p) => (
        <motion.span
          key={p.id}
          className="absolute -top-6 block"
          style={{ left: `${p.left}%`, width: p.size, height: p.size * 0.8 }}
          initial={{ y: '-5vh', x: 0, rotate: p.rotate, opacity: 0 }}
          animate={{ y: '105vh', x: p.drift, rotate: p.rotate + 360, opacity: [0, 0.85, 0.85, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'linear' }}
        >
          <svg viewBox="0 0 20 16" className="h-full w-full">
            <path d="M10 0C16 2 20 8 18 14 14 16 4 16 2 14 0 8 4 2 10 0z" fill={p.color} opacity="0.85" />
          </svg>
        </motion.span>
      ))}
    </div>
  )
}

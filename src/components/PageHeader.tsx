import { motion } from 'motion/react'
import { Divider, FloralCorner } from './Ornaments'

export default function PageHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <section className="relative overflow-hidden px-4 pb-6 pt-6 text-center sm:pt-10">
      <FloralCorner className="pointer-events-none absolute -right-6 -top-4 w-28 opacity-70 sm:w-36" />
      <FloralCorner className="pointer-events-none absolute -left-6 -top-4 w-28 -scale-x-100 opacity-70 sm:w-36" />
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="font-latin text-[13px] italic text-gold">
        {eyebrow}
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-1 font-display text-[30px] leading-tight text-ink sm:text-[38px]"
      >
        {title}
      </motion.h1>
      <Divider className="mt-3" />
      {subtitle && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mx-auto mt-3 max-w-sm text-[13.5px] text-muted">
          {subtitle}
        </motion.p>
      )}
    </section>
  )
}

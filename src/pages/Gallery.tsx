import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { getGallery } from '../lib/api'
import { useApi } from '../lib/useApi'
import PageHeader from '../components/PageHeader'
import Loader from '../components/Loader'
import GalleryArt from '../components/GalleryArt'
import type { GalleryItem } from '../types'

export default function Gallery() {
  const { data } = useApi(getGallery)
  const [active, setActive] = useState<GalleryItem | null>(null)

  return (
    <div className="px-4 pb-6">
      <PageHeader eyebrow="Little moments" title="لحظاتنا" subtitle="تفاصيل صغيرة نحملها في القلب — اضغط على أي بطاقة" />

      {!data ? (
        <Loader />
      ) : (
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {data.map((g, i) => (
            <motion.button
              key={g.id}
              layoutId={`card-${g.id}`}
              onClick={() => setActive(g)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.08, duration: 0.6 }}
              whileHover={{ y: -4 }}
              className={`group overflow-hidden rounded-2xl border border-linen/80 bg-ivory p-2 text-right ${i % 3 === 1 ? 'md:translate-y-6' : ''}`}
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className="aspect-square overflow-hidden rounded-xl">
                <div className="h-full w-full transition duration-700 group-hover:scale-105">
                  <GalleryArt art={g.art} tone={g.tone} />
                </div>
              </div>
              <div className="px-1.5 pb-1 pt-2.5">
                <p className="font-serif text-[14.5px] font-bold text-ink">{g.title}</p>
                <p className="text-[11px] text-muted">{g.date}</p>
              </div>
            </motion.button>
          ))}
        </div>
      )}

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center bg-ink/40 px-5 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              layoutId={`card-${active.id}`}
              className="w-full max-w-sm overflow-hidden rounded-3xl bg-ivory p-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-square overflow-hidden rounded-2xl">
                <GalleryArt art={active.art} tone={active.tone} />
                <button onClick={() => setActive(null)} aria-label="إغلاق" className="absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-ivory/90 text-ink">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="px-2 pb-2 pt-4 text-center">
                <p className="font-latin text-[12px] italic text-gold">{active.date}</p>
                <p className="font-display text-[22px] text-ink">{active.title}</p>
                <p className="mt-1 text-[13px] text-cocoa">{active.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

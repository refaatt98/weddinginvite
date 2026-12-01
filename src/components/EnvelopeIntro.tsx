import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { Monogram } from './Ornaments'

/** مغلّف افتتاحي يُفتح بلمسة — مرة واحدة لكل جلسة */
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
    setOpening(true)
    setTimeout(() => {
      setOpen(true)
      try {
        sessionStorage.setItem('wi:opened', '1')
      } catch {
        /* ignore */
      }
    }, 1300)
  }

  return createPortal(
    <AnimatePresence>
      {!open && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-cream px-6"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7 }}
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 30%, rgb(244 218 221 / .7), transparent 60%), radial-gradient(circle at 50% 100%, rgb(230 213 192 / .8), transparent 55%)',
          }}
        >
          <div className="flex flex-col items-center">
            <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-6 font-serif text-[15px] text-cocoa">
              لديكم دعوة خاصّة
            </motion.p>

            <motion.button
              onClick={handleOpen}
              disabled={opening}
              aria-label="افتح الدعوة"
              initial={{ opacity: 0, y: 20, rotate: -2 }}
              animate={opening ? { opacity: 1, y: 30, scale: 0.96, rotate: 0 } : { opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[190px] w-[290px] [perspective:900px] sm:h-[220px] sm:w-[340px]"
            >
              {/* البطاقة الداخلية */}
              <motion.div
                className="absolute inset-x-4 top-3 bottom-3 grid place-items-center rounded-md bg-ivory shadow-sm"
                animate={opening ? { y: -90 } : { y: 0 }}
                transition={{ delay: 0.45, duration: 0.8, ease: 'easeOut' }}
              >
                <div className="text-center">
                  <div className="font-display text-[22px] text-rose-deep">محمد & أروى</div>
                  <div className="font-latin text-[12px] italic text-gold">16 . 04 . 2027</div>
                </div>
              </motion.div>
              {/* جسم المغلف */}
              <div className="absolute inset-0 rounded-lg bg-sand shadow-[0_24px_50px_-24px_rgba(110,90,80,.55)]" style={{ clipPath: 'polygon(0 0, 50% 52%, 100% 0, 100% 100%, 0 100%)' }} />
              <div className="absolute inset-0 rounded-lg bg-linen/60" style={{ clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)' }} />
              {/* اللسان */}
              <motion.div
                className="absolute inset-x-0 top-0 h-[56%] origin-top bg-[#e9dac6]"
                style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)', transformStyle: 'preserve-3d' }}
                animate={opening ? { rotateX: 180 } : { rotateX: 0 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
              />
              {/* ختم الشمع */}
              <motion.div
                className="absolute left-1/2 top-[46%] z-10 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-rose-deep text-ivory shadow-lg"
                animate={opening ? { scale: 0, opacity: 0 } : { scale: [1, 1.06, 1] }}
                transition={opening ? { duration: 0.3 } : { duration: 2, repeat: Infinity }}
              >
                <Monogram className="h-12 w-12 text-[15px] [&_span]:!text-ivory" />
              </motion.div>
            </motion.button>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: opening ? 0 : 1 }}
              transition={{ delay: opening ? 0 : 0.8 }}
              className="mt-8 animate-float text-[12.5px] text-muted"
            >
              اضغط على الختم لفتح الدعوة
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

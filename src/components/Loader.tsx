import { motion } from 'motion/react'
import { Heart } from 'lucide-react'

export default function Loader({ label = 'لحظة من فضلك…' }: { label?: string }) {
  return (
    <div className="grid min-h-[40vh] place-items-center">
      <div className="flex flex-col items-center gap-3 text-muted">
        <motion.div animate={{ scale: [1, 1.18, 1] }} transition={{ duration: 1.1, repeat: Infinity }}>
          <Heart className="h-6 w-6 fill-petal text-rose" />
        </motion.div>
        <span className="text-[12px]">{label}</span>
      </div>
    </div>
  )
}

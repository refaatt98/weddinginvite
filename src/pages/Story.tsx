import { Coffee, Feather, Gem, Heart, Sparkles } from 'lucide-react'
import { motion } from 'motion/react'
import { getStory } from '../lib/api'
import { useApi } from '../lib/useApi'
import PageHeader from '../components/PageHeader'
import Loader from '../components/Loader'
import Reveal from '../components/Reveal'
import { Rose } from '../components/Ornaments'
import type { StoryEvent } from '../types'

const icons: Record<StoryEvent['icon'], typeof Heart> = { coffee: Coffee, heart: Heart, gem: Gem, feather: Feather, sparkles: Sparkles }

export default function Story() {
  const { data } = useApi(getStory)

  return (
    <div className="px-4 pb-6">
      <PageHeader eyebrow="Our love story" title="قصتنا" subtitle="حكاية بدأت بصدفة جميلة، وكبرت بالحب والاحترام" />

      {!data ? (
        <Loader />
      ) : (
        <div className="relative mx-auto mt-6 max-w-3xl">
          {/* الخط العمودي */}
          <motion.div
            className="absolute right-[19px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-gold/70 via-petal to-gold/30 md:right-1/2"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: 'easeOut' }}
          />
          <ol className="space-y-6 md:space-y-10">
            {data.map((e, i) => {
              const Icon = icons[e.icon]
              const left = i % 2 === 1
              return (
                <li key={e.id} className={`relative flex items-start gap-4 md:w-1/2 ${left ? 'md:mr-auto md:flex-row-reverse md:pr-0 md:pl-0' : ''}`}>
                  <span
                    className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/50 bg-ivory text-rose-deep shadow-sm md:absolute md:top-3 ${
                      left ? 'md:-right-5' : 'md:-left-5'
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </span>
                  <Reveal delay={0.05} className={`card w-full px-4 py-4 sm:px-5 ${left ? 'md:mr-10' : 'md:ml-10'}`}>
                    <p className="font-latin text-[12px] italic text-gold">{e.date}</p>
                    <h3 className="font-display text-[20px] text-ink">{e.title}</h3>
                    <p className="mt-1 text-[13.5px] leading-[1.9] text-cocoa">{e.description}</p>
                  </Reveal>
                </li>
              )
            })}
          </ol>

          <Reveal className="mt-12 text-center">
            <Rose className="mx-auto h-9 w-9" />
            <blockquote className="mx-auto mt-3 max-w-md font-serif text-[17px] leading-[2] text-ink sm:text-[19px]">
              «وجدتُ فيكِ وطناً، فقررتُ أن أسكنه العمر كلّه»
            </blockquote>
            <p className="mt-2 text-[12px] text-muted">— محمد</p>
          </Reveal>
        </div>
      )}
    </div>
  )
}

import Reveal from './Reveal'
import { Divider } from './Ornaments'

export default function SectionTitle({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <Reveal className="mb-7 text-center sm:mb-9">
      {eyebrow && <p className="mb-1 font-latin text-[13px] italic tracking-wide text-gold">{eyebrow}</p>}
      <h2 className="font-display text-[26px] leading-tight text-ink sm:text-[32px]">{title}</h2>
      <Divider className="mt-3" />
      {subtitle && <p className="mx-auto mt-3 max-w-md text-[13.5px] text-muted">{subtitle}</p>}
    </Reveal>
  )
}

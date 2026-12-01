import { CalendarPlus, Car, Clock, DoorOpen, Music, Cake, UtensilsCrossed, Sparkles, Camera, MapPin, Navigation, Phone, Info, Shirt } from 'lucide-react'
import { getSchedule, getWedding } from '../lib/api'
import { useApi } from '../lib/useApi'
import { downloadIcs, formatDate, formatDay, formatHijri, formatTime } from '../lib/format'
import PageHeader from '../components/PageHeader'
import SectionTitle from '../components/SectionTitle'
import Loader from '../components/Loader'
import Reveal from '../components/Reveal'
import Countdown from '../components/Countdown'
import type { ScheduleItem } from '../types'

const icons: Record<ScheduleItem['icon'], typeof Clock> = { door: DoorOpen, music: Music, cake: Cake, utensils: UtensilsCrossed, sparkles: Sparkles, camera: Camera }

export default function Details() {
  const { data: w } = useApi(getWedding)
  const { data: schedule } = useApi(getSchedule)

  if (!w || !schedule) return <Loader />

  return (
    <div className="px-4 pb-6">
      <PageHeader eyebrow="The details" title="تفاصيل الحفل" subtitle="كل ما تحتاجون معرفته ليوم لا يُنسى" />

      <div className="mx-auto max-w-4xl space-y-14">
        {/* التاريخ والمكان */}
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal className="card overflow-hidden">
            <div className="bg-gradient-to-l from-blush/80 to-sand/70 px-5 py-4">
              <p className="text-[12px] text-cocoa">{formatDay(w.date)}</p>
              <p className="font-display text-[24px] leading-snug text-ink">{formatDate(w.date)}</p>
              <p className="text-[12px] text-cocoa">الموافق {formatHijri(w.date)}</p>
            </div>
            <div className="space-y-4 px-5 py-5">
              <Row icon={Clock} title="الوقت" text={`من ${formatTime(w.date)} حتى منتصف الليل`} />
              <Countdown date={w.date} compact />
              <button
                onClick={() =>
                  downloadIcs({
                    title: 'زفاف محمد وأروى',
                    start: w.date,
                    end: w.endDate,
                    location: `${w.venue.hall}، ${w.venue.name}، ${w.venue.city}`,
                    description: 'بانتظاركم لمشاركتنا الفرحة',
                  })
                }
                className="btn-ghost w-full"
              >
                <CalendarPlus className="h-4 w-4" /> أضف إلى التقويم
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="card overflow-hidden">
            <MapArt />
            <div className="space-y-3 px-5 py-5">
              <Row icon={MapPin} title={w.venue.hall} text={`${w.venue.name} — ${w.venue.address}، ${w.venue.city}`} />
              <Row icon={Car} title="المواقف" text={w.venue.parking} />
              <a href={w.venue.mapUrl} target="_blank" rel="noreferrer" className="btn-primary w-full">
                <Navigation className="h-4 w-4" /> افتح الموقع على الخريطة
              </a>
            </div>
          </Reveal>
        </div>

        {/* البرنامج */}
        <section>
          <SectionTitle eyebrow="Program" title="برنامج الأمسية" />
          <div className="mx-auto max-w-xl">
            {schedule.map((s, i) => {
              const Icon = icons[s.icon]
              return (
                <Reveal key={s.id} delay={i * 0.06} className="relative flex gap-4 pb-5 last:pb-0">
                  {i < schedule.length - 1 && <span className="absolute right-[21px] top-11 bottom-0 w-px bg-linen" />}
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ivory text-rose-deep ring-1 ring-gold/40">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </span>
                  <div className="flex-1 border-b border-dashed border-linen pb-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-serif text-[16px] font-bold text-ink">{s.title}</h3>
                      <span className="shrink-0 rounded-full bg-blush/70 px-2.5 py-0.5 text-[11.5px] font-medium text-rose-deep">{s.time}</span>
                    </div>
                    <p className="mt-0.5 text-[13px] text-cocoa">{s.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </section>

        {/* اللباس والملاحظات */}
        <section className="grid gap-4 md:grid-cols-2">
          <Reveal className="card px-5 py-5">
            <div className="flex items-center gap-2.5">
              <Shirt className="h-5 w-5 text-rose-deep" strokeWidth={1.6} />
              <h3 className="font-serif text-[17px] font-bold">اللباس: {w.dressCode.title}</h3>
            </div>
            <p className="mt-2 text-[13px] text-cocoa">{w.dressCode.description}</p>
            <div className="mt-4 flex gap-2">
              {w.dressCode.palette.map((c) => (
                <span key={c} className="h-9 w-9 rounded-full ring-2 ring-ivory" style={{ background: c, boxShadow: 'var(--shadow-soft)' }} title={c} />
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="card px-5 py-5">
            <div className="flex items-center gap-2.5">
              <Info className="h-5 w-5 text-rose-deep" strokeWidth={1.6} />
              <h3 className="font-serif text-[17px] font-bold">ملاحظات لطيفة</h3>
            </div>
            <ul className="mt-3 space-y-2">
              {w.notes.map((n) => (
                <li key={n} className="flex gap-2 text-[13px] text-cocoa">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
                  {n}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* التواصل */}
        <section>
          <SectionTitle eyebrow="Get in touch" title="للاستفسار" />
          <div className="mx-auto grid max-w-xl gap-3 sm:grid-cols-2">
            {w.contacts.map((c, i) => (
              <Reveal key={c.phone} delay={i * 0.08}>
                <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="card flex items-center gap-3 px-4 py-3.5 transition hover:-translate-y-0.5">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-sand text-rose-deep">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11.5px] text-muted">{c.label}</p>
                    <p className="text-[14px] font-medium text-ink">{c.name}</p>
                    <p className="text-[12px] text-cocoa" dir="ltr">{c.phone}</p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

function Row({ icon: Icon, title, text }: { icon: typeof Clock; title: string; text: string }) {
  return (
    <div className="flex gap-3">
      <Icon className="mt-1 h-[18px] w-[18px] shrink-0 text-rose-deep" strokeWidth={1.6} />
      <div>
        <p className="text-[14px] font-medium text-ink">{title}</p>
        <p className="text-[12.5px] text-cocoa">{text}</p>
      </div>
    </div>
  )
}

/** خريطة توضيحية مرسومة */
function MapArt() {
  return (
    <div className="relative h-36 overflow-hidden bg-sand/70">
      <svg viewBox="0 0 400 150" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <rect width="400" height="150" fill="#efe3d3" />
        <g fill="#e6d5c0">
          <rect x="20" y="15" width="70" height="40" rx="6" />
          <rect x="110" y="10" width="90" height="35" rx="6" />
          <rect x="230" y="20" width="60" height="50" rx="6" />
          <rect x="310" y="8" width="80" height="45" rx="6" />
          <rect x="30" y="90" width="80" height="45" rx="6" />
          <rect x="250" y="95" width="120" height="45" rx="6" />
        </g>
        <circle cx="175" cy="110" r="26" fill="#dfe3cf" />
        <g stroke="#fffdf9" strokeWidth="10" fill="none" strokeLinecap="round">
          <path d="M0 75 H400" />
          <path d="M215 0 V150" />
          <path d="M100 150 C140 100 170 80 215 75" />
        </g>
        <path d="M0 75 H400" stroke="#dcc6a3" strokeWidth="1" strokeDasharray="6 6" />
        <circle cx="215" cy="75" r="16" fill="none" stroke="#fffdf9" strokeWidth="8" />
      </svg>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
        <span className="absolute left-1/2 top-full h-3 w-8 -translate-x-1/2 rounded-full bg-ink/15 blur-[2px]" />
        <span className="relative grid h-10 w-10 animate-float place-items-center rounded-full rounded-br-none bg-rose-deep text-ivory shadow-lg [transform:rotate(45deg)]">
          <MapPin className="h-5 w-5 -rotate-45" />
        </span>
      </div>
    </div>
  )
}

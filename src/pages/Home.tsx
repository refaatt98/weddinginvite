import { Link } from 'react-router'
import { motion } from 'motion/react'
import { CalendarDays, Clock, MapPin, ArrowLeft, Sparkles, MailCheck } from 'lucide-react'
import { getWedding } from '../lib/api'
import { useApi } from '../lib/useApi'
import { formatDate, formatHijri, formatTime, parts } from '../lib/format'
import Countdown from '../components/Countdown'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import Loader from '../components/Loader'
import { Arch, Divider, FloralCorner, Rose } from '../components/Ornaments'

const ease = [0.22, 1, 0.36, 1] as const

export default function Home() {
  const { data: w } = useApi(getWedding)

  return (
    <>
      {!w ? (
        <Loader />
      ) : (
        <>
          {/* ===== Hero ===== */}
          <section className="relative px-4 pb-10 pt-4 sm:pt-8">
            <div className="relative mx-auto max-w-[420px]">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease }}
                className="paper relative overflow-hidden rounded-t-[999px] rounded-b-3xl border border-linen px-6 pb-8 pt-16 text-center shadow-[0_30px_60px_-35px_rgba(110,90,80,.5)] sm:px-8 sm:pt-20"
              >
                <Arch className="pointer-events-none absolute inset-2 h-[calc(100%-16px)] w-[calc(100%-16px)]" />
                <FloralCorner className="pointer-events-none absolute -right-4 -top-2 w-28 rotate-12" />
                <FloralCorner className="pointer-events-none absolute -left-4 -top-2 w-28 -scale-x-100 -rotate-12" />
                <FloralCorner className="pointer-events-none absolute -bottom-6 -right-6 w-24 rotate-180 -scale-x-100 opacity-70" />
                <FloralCorner className="pointer-events-none absolute -bottom-6 -left-6 w-24 rotate-180 opacity-70" />

                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="font-serif text-[13px] text-cocoa">
                  بسم الله الرحمن الرحيم
                </motion.p>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="mx-auto mt-3 max-w-[270px] font-serif text-[13px] leading-[2] text-ink/85"
                >
                  ﴿{w.verse}﴾
                </motion.p>
                <p className="mt-1 text-[11px] text-muted">{w.verseRef}</p>

                <Divider className="my-5" />

                <p className="text-[12.5px] tracking-wide text-cocoa">ندعوكم لحضور حفل زفاف</p>

                <div className="mt-3 space-y-0">
                  <motion.h1
                    initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0)' }}
                    transition={{ delay: 0.8, duration: 1, ease }}
                    className="gold-text font-display text-[46px] leading-[1.3] sm:text-[54px]"
                  >
                    {w.groom.name}
                  </motion.h1>
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.1, type: 'spring' }} className="flex items-center justify-center gap-3">
                    <span className="h-px w-10 bg-gold/50" />
                    <Rose className="h-7 w-7" />
                    <span className="h-px w-10 bg-gold/50" />
                  </motion.div>
                  <motion.h1
                    initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0)' }}
                    transition={{ delay: 1.3, duration: 1, ease }}
                    className="gold-text font-display text-[46px] leading-[1.3] sm:text-[54px]"
                  >
                    {w.bride.name}
                  </motion.h1>
                </div>

                <DateBlock iso={w.date} />

                <p className="mt-4 text-[12.5px] text-cocoa">
                  {w.venue.hall} — {w.venue.name}
                  <br />
                  <span className="text-muted">{w.venue.city}</span>
                </p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, ease }} className="mt-6 flex justify-center gap-2.5">
                <Link to="/rsvp" className="btn-primary">
                  <Sparkles className="h-4 w-4" />
                  تأكيد الحضور
                </Link>
                <Link to="/details" className="btn-ghost">
                  <MapPin className="h-4 w-4" />
                  الموقع
                </Link>
              </motion.div>
            </div>
          </section>

          {/* ===== Countdown ===== */}
          <section className="px-4 py-10">
            <div className="mx-auto max-w-lg">
              <SectionTitle eyebrow="Counting the days" title="العدّ التنازلي" subtitle="كل ثانية تقرّبنا من اللحظة التي ننتظرها" />
              <Reveal>
                <Countdown date={w.date} />
              </Reveal>
            </div>
          </section>

          {/* ===== Invitation text ===== */}
          <section className="px-4 py-10">
            <div className="mx-auto max-w-2xl">
              <SectionTitle eyebrow="With joy" title="بكل الحب" />
              <Reveal className="card px-5 py-7 text-center sm:px-10">
                <p className="font-serif text-[15.5px] leading-[2.1] text-ink/90 sm:text-[17px]">{w.invitationText}</p>
                <div className="mt-7 grid grid-cols-2 gap-3 text-center">
                  {[w.groom, w.bride].map((p) => (
                    <div key={p.name} className="rounded-xl bg-cream/80 px-2 py-4">
                      <p className="font-display text-[20px] text-rose-deep">{p.fullName.split(' ').slice(0, 1)}</p>
                      <p className="mt-0.5 text-[12px] font-medium text-ink">{p.fullName}</p>
                      <p className="mt-1 text-[11px] leading-snug text-muted">{p.parentsLine}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </section>

          {/* ===== Quick details ===== */}
          <section className="px-4 py-10">
            <div className="mx-auto max-w-4xl">
              <SectionTitle eyebrow="Save the date" title="موعدنا" />
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { icon: CalendarDays, title: 'التاريخ', main: `${parts(w.date).weekday} ${parts(w.date).day} ${parts(w.date).month}`, sub: formatHijri(w.date) },
                  { icon: Clock, title: 'الوقت', main: formatTime(w.date), sub: 'يبدأ الاستقبال' },
                  { icon: MapPin, title: 'المكان', main: w.venue.hall, sub: w.venue.name },
                ].map((c, i) => (
                  <Reveal key={c.title} delay={i * 0.1} className="card flex items-center gap-3.5 px-4 py-4 sm:flex-col sm:py-6 sm:text-center">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blush/70 text-rose-deep">
                      <c.icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <div>
                      <p className="text-[11.5px] text-muted">{c.title}</p>
                      <p className="font-serif text-[15px] font-bold text-ink">{c.main}</p>
                      <p className="text-[12px] text-cocoa">{c.sub}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal className="mt-5 text-center">
                <Link to="/details" className="inline-flex items-center gap-1.5 text-[13px] font-medium text-rose-deep hover:gap-2.5 transition-all">
                  برنامج الحفل والتفاصيل الكاملة <ArrowLeft className="h-4 w-4" />
                </Link>
              </Reveal>
            </div>
          </section>

          <section aria-labelledby="home-rsvp-title" className="px-4 py-6">
            <Reveal className="card mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-7">
              <div className="flex items-center gap-3.5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sand text-cocoa">
                  <MailCheck aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <h2 id="home-rsvp-title" className="font-display text-[23px] leading-tight text-ink">الحضور</h2>
                  <p className="mt-1 text-[13px] text-cocoa">نرجو الردّ قبل {formatDate(w.rsvpDeadline)}</p>
                </div>
              </div>
              <Link to="/rsvp" className="btn-primary">
                تأكيد الحضور <ArrowLeft aria-hidden="true" className="size-4" />
              </Link>
            </Reveal>
          </section>

          {/* ===== Explore ===== */}
          <section className="px-4 py-10">
            <div className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-3">
              {[
                { to: '/story', t: 'قصتنا', d: 'من اللقاء الأول إلى يوم العمر', tone: 'from-blush to-ivory' },
                { to: '/gallery', t: 'لحظاتنا', d: 'ذكريات صغيرة صنعت الحكاية', tone: 'from-sand to-ivory' },
                { to: '/rsvp', t: 'دفتر التهاني', d: 'اترك لنا كلمة تبقى للذكرى', tone: 'from-petal/50 to-ivory' },
              ].map((x, i) => (
                <Reveal key={x.to} delay={i * 0.08}>
                  <Link to={x.to} className={`group relative block overflow-hidden rounded-2xl border border-linen/70 bg-gradient-to-br ${x.tone} px-5 py-5 transition hover:-translate-y-0.5`} style={{ boxShadow: 'var(--shadow-soft)' }}>
                    <FloralCorner className="absolute -bottom-6 -left-6 w-20 rotate-180 opacity-60 transition group-hover:rotate-[170deg]" />
                    <p className="font-display text-[20px] text-ink">{x.t}</p>
                    <p className="mt-0.5 text-[12.5px] text-cocoa">{x.d}</p>
                    <ArrowLeft className="mt-3 h-4 w-4 text-rose-deep transition group-hover:-translate-x-1" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        </>
      )}
    </>
  )
}

function DateBlock({ iso }: { iso: string }) {
  const p = parts(iso)
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} className="mt-6 flex items-center justify-center gap-3 text-ink">
      <div className="w-[76px] border-y border-gold/50 py-1 text-[12.5px]">{p.weekday}</div>
      <div className="leading-none">
        <div className="text-[11px] text-muted">{p.month}</div>
        <div className="font-serif text-[38px] font-bold text-rose-deep">{p.day}</div>
        <div className="text-[11px] text-muted">{p.year}</div>
      </div>
      <div className="w-[76px] border-y border-gold/50 py-1 text-[12.5px]">{formatTime(iso)}</div>
    </motion.div>
  )
}

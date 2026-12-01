import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Link } from 'react-router'
import { CheckCircle2, XCircle, Users, Search, MessageCircleHeart, Phone, ArrowRight, Download } from 'lucide-react'
import { getRsvps, getWedding } from '../lib/api'
import { useApi } from '../lib/useApi'
import { relativeTime, toArabicDigits, formatDate } from '../lib/format'
import Loader from '../components/Loader'
import Countdown from '../components/Countdown'
import { Monogram } from '../components/Ornaments'
import type { RsvpRecord } from '../types'

type Filter = 'all' | 'yes' | 'no'
type Side = 'all' | RsvpRecord['side']

export default function Admin() {
  const { data } = useApi(getRsvps)
  const { data: w } = useApi(getWedding)
  const [filter, setFilter] = useState<Filter>('all')
  const [side, setSide] = useState<Side>('all')
  const [q, setQ] = useState('')

  const stats = useMemo(() => {
    const list = data ?? []
    const yes = list.filter((r) => r.attending)
    return {
      total: list.length,
      yes: yes.length,
      no: list.length - yes.length,
      guests: yes.reduce((s, r) => s + r.guests, 0),
      groom: yes.filter((r) => r.side === 'groom').reduce((s, r) => s + r.guests, 0),
      bride: yes.filter((r) => r.side === 'bride').reduce((s, r) => s + r.guests, 0),
      messages: list.filter((r) => r.message).length,
    }
  }, [data])

  const rows = useMemo(
    () =>
      (data ?? []).filter(
        (r) =>
          (filter === 'all' || (filter === 'yes') === r.attending) &&
          (side === 'all' || r.side === side) &&
          (!q.trim() || r.name.includes(q.trim()) || r.phone.replace(/\s/g, '').includes(q.replace(/\s/g, ''))),
      ),
    [data, filter, side, q],
  )

  const capacity = 250
  const pct = Math.min(100, Math.round((stats.guests / capacity) * 100))

  const exportCsv = () => {
    const csv = ['الاسم,الهاتف,الجهة,الحضور,العدد', ...(data ?? []).map((r) => [r.name, r.phone, r.side === 'groom' ? 'العريس' : 'العروس', r.attending ? 'نعم' : 'لا', r.guests].join(','))].join('\n')
    const url = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }))
    const a = document.createElement('a')
    a.href = url
    a.download = 'guests.csv'
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="relative min-h-dvh">
      <div aria-hidden="true" className="garden-background garden-page-background" />
      <div className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-5 sm:px-6">
        {/* رأس اللوحة */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Monogram className="h-10 w-10 text-[16px]" />
            <div className="leading-tight">
              <p className="font-serif text-[15px] font-bold">لوحة الحضور</p>
              <p className="text-[11px] text-muted">زفاف محمد & أروى</p>
            </div>
          </div>
          <Link to="/" className="flex items-center gap-1 rounded-full bg-ivory/80 px-3 py-1.5 text-[12px] text-cocoa ring-1 ring-linen">
            <ArrowRight className="h-3.5 w-3.5" /> الدعوة
          </Link>
        </header>

        {!data || !w ? (
          <Loader />
        ) : (
          <>
            {/* البطاقة الرئيسية */}
            <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card mt-5 grid items-center gap-5 overflow-hidden px-5 py-5 sm:grid-cols-[auto_1fr]">
              <div className="relative mx-auto h-32 w-32">
                <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-sand)" strokeWidth="10" />
                  <motion.circle
                    cx="60" cy="60" r="50" fill="none" stroke="var(--color-rose-deep)" strokeWidth="10" strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 50}
                    initial={{ strokeDashoffset: 2 * Math.PI * 50 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 50 * (1 - pct / 100) }}
                    transition={{ duration: 1.4, ease: 'easeOut' }}
                  />
                </svg>
                <div className="absolute inset-0 grid place-items-center text-center">
                  <div>
                    <p className="font-serif text-[28px] font-bold leading-none text-rose-deep">{toArabicDigits(stats.guests)}</p>
                    <p className="mt-1 text-[10.5px] text-muted">من {toArabicDigits(capacity)} مقعد</p>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-[12px] text-muted">{formatDate(w.date)} — {w.venue.hall}</p>
                <p className="font-display text-[22px] text-ink">إجمالي الضيوف المؤكّدين</p>
                <div className="mt-3">
                  <Countdown date={w.date} compact />
                </div>
              </div>
            </motion.section>

            {/* الإحصائيات */}
            <section className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
              {[
                { icon: Users, label: 'إجمالي الردود', value: stats.total, tone: 'bg-sand text-cocoa' },
                { icon: CheckCircle2, label: 'سيحضرون', value: stats.yes, tone: 'bg-[#e6eddf] text-[#6f8a62]' },
                { icon: XCircle, label: 'اعتذروا', value: stats.no, tone: 'bg-blush text-rose-deep' },
                { icon: MessageCircleHeart, label: 'رسائل تهنئة', value: stats.messages, tone: 'bg-[#f3e6d4] text-gold' },
              ].map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.06 }} className="card flex items-center gap-3 px-3.5 py-3.5">
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${s.tone}`}>
                    <s.icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <div>
                    <p className="font-serif text-[20px] font-bold leading-none text-ink">{toArabicDigits(s.value)}</p>
                    <p className="mt-1 text-[11.5px] text-muted">{s.label}</p>
                  </div>
                </motion.div>
              ))}
            </section>

            {/* توزيع الجهات */}
            <section className="card mt-3 px-4 py-4">
              <div className="mb-2 flex justify-between text-[12px]">
                <span className="text-cocoa">أهل العريس · <b className="text-ink">{toArabicDigits(stats.groom)}</b></span>
                <span className="text-cocoa">أهل العروس · <b className="text-ink">{toArabicDigits(stats.bride)}</b></span>
              </div>
              <div className="flex h-2.5 overflow-hidden rounded-full bg-sand">
                <motion.div className="bg-gold" initial={{ width: 0 }} animate={{ width: `${(stats.groom / Math.max(1, stats.guests)) * 100}%` }} transition={{ duration: 1 }} />
                <motion.div className="bg-rose" initial={{ width: 0 }} animate={{ width: `${(stats.bride / Math.max(1, stats.guests)) * 100}%` }} transition={{ duration: 1 }} />
              </div>
            </section>

            {/* الأدوات */}
            <section className="mt-6 flex flex-col gap-2.5 md:flex-row md:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input className="field !pr-9" placeholder="ابحث بالاسم أو الرقم…" value={q} onChange={(e) => setQ(e.target.value)} />
              </div>
              <div className="flex gap-2 overflow-x-auto">
                <Segment value={filter} onChange={setFilter} options={[['all', 'الكل'], ['yes', 'حاضر'], ['no', 'معتذر']]} id="f" />
                <Segment value={side} onChange={setSide} options={[['all', 'الجميع'], ['groom', 'العريس'], ['bride', 'العروس']]} id="s" />
                <button onClick={exportCsv} className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full bg-ivory/90 text-cocoa ring-1 ring-linen" aria-label="تصدير">
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </section>

            {/* القائمة */}
            <section className="mt-4 grid gap-2.5 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {rows.map((r) => (
                  <motion.article key={r.id} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} className="card px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-serif text-[16px] ${r.attending ? 'bg-blush text-rose-deep' : 'bg-sand text-muted'}`}>
                        {r.name.charAt(0)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-[14px] font-medium text-ink">{r.name}</p>
                          <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${r.attending ? 'bg-[#e6eddf] text-[#5f7a53]' : 'bg-blush/80 text-rose-deep'}`}>
                            {r.attending ? `حاضر · ${toArabicDigits(r.guests)}` : 'معتذر'}
                          </span>
                        </div>
                        <div className="mt-0.5 flex items-center justify-between gap-2 text-[11.5px] text-muted">
                          <span className="flex items-center gap-1" dir="ltr"><Phone className="h-3 w-3" />{r.phone}</span>
                          <span>{r.side === 'groom' ? 'أهل العريس' : 'أهل العروس'} · {relativeTime(r.createdAt)}</span>
                        </div>
                      </div>
                    </div>
                    {r.message && <p className="mt-2.5 rounded-lg bg-cream/80 px-3 py-2 text-[12.5px] text-cocoa">«{r.message}»</p>}
                  </motion.article>
                ))}
              </AnimatePresence>
              {rows.length === 0 && <p className="col-span-full py-10 text-center text-[13px] text-muted">لا توجد نتائج مطابقة</p>}
            </section>
          </>
        )}
      </div>
    </div>
  )
}

function Segment<T extends string>({ value, onChange, options, id }: { value: T; onChange: (v: T) => void; options: [T, string][]; id: string }) {
  return (
    <div className="flex shrink-0 rounded-full bg-ivory/90 p-1 ring-1 ring-linen">
      {options.map(([v, l]) => (
        <button key={v} onClick={() => onChange(v)} className="relative rounded-full px-3 py-1.5 text-[12px]">
          {value === v && <motion.span layoutId={`seg-${id}`} className="absolute inset-0 rounded-full bg-rose-deep" transition={{ type: 'spring', stiffness: 500, damping: 35 }} />}
          <span className={`relative ${value === v ? 'text-ivory' : 'text-cocoa'}`}>{l}</span>
        </button>
      ))}
    </div>
  )
}

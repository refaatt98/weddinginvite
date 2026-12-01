import { useEffect, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Heart, Loader2, Minus, Plus, Send, PartyPopper, Frown } from 'lucide-react'
import { addWish, getMyRsvp, getWishes, submitRsvp } from '../lib/api'
import { useApi } from '../lib/useApi'
import { relativeTime, toArabicDigits } from '../lib/format'
import PageHeader from '../components/PageHeader'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import type { RsvpResult } from '../types'

export default function Rsvp() {
  const [result, setResult] = useState<RsvpResult | null>(null)
  useEffect(() => {
    getMyRsvp().then(setResult)
  }, [])

  return (
    <div className="px-4 pb-6">
      <PageHeader eyebrow="Kindly reply" title="تأكيد الحضور" subtitle="يسعدنا معرفة قراركم قبل ١ نيسان ٢٠٢٧ لنُعدّ لكم مكاناً يليق بكم" />

      <div className="mx-auto max-w-md">
        <AnimatePresence mode="wait">
          {result ? (
            <Confirmation key="done" result={result} onReset={() => setResult(null)} />
          ) : (
            <RsvpForm key="form" onDone={setResult} />
          )}
        </AnimatePresence>
      </div>

      <Wishes />
    </div>
  )
}

function RsvpForm({ onDone }: { onDone: (r: RsvpResult) => void }) {
  const [attending, setAttending] = useState(true)
  const [guests, setGuests] = useState(1)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (name.trim().length < 2) return setError('من فضلك اكتب اسمك الكريم')
    setError('')
    setSending(true)
    const r = await submitRsvp({ name, phone, attending, guests, message })
    setSending(false)
    onDone(r)
  }

  return (
    <motion.form
      onSubmit={submit}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      className="card space-y-4 px-5 py-6"
    >
      <div>
        <label className="label">هل ستشاركوننا الفرحة؟</label>
        <div className="relative grid grid-cols-2 rounded-full bg-sand/70 p-1 text-[13px]">
          <motion.span
            layout
            className="absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-ivory shadow-sm"
            style={{ right: attending ? 4 : 'auto', left: attending ? 'auto' : 4 }}
            transition={{ type: 'spring', stiffness: 500, damping: 35 }}
          />
          {[
            { v: true, l: 'بكل سرور', icon: PartyPopper },
            { v: false, l: 'أعتذر', icon: Frown },
          ].map((o) => (
            <button
              key={o.l}
              type="button"
              onClick={() => setAttending(o.v)}
              className={`relative z-10 flex items-center justify-center gap-1.5 rounded-full py-2 transition ${attending === o.v ? 'font-medium text-rose-deep' : 'text-muted'}`}
            >
              <o.icon className="h-4 w-4" strokeWidth={1.6} />
              {o.l}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="name" className="label">الاسم الكريم</label>
        <input id="name" className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="مثال: ليلى أحمد" autoComplete="name" />
      </div>

      <div>
        <label htmlFor="phone" className="label">رقم الهاتف (اختياري)</label>
        <input id="phone" className="field text-right" dir="ltr" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+962 7X XXX XXXX" />
      </div>

      <AnimatePresence initial={false}>
        {attending && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <label className="label">عدد الحضور</label>
            <div className="flex items-center justify-between rounded-xl border border-linen bg-ivory px-2 py-1.5">
              <button type="button" onClick={() => setGuests((g) => Math.min(4, g + 1))} className="grid h-8 w-8 place-items-center rounded-full bg-blush/70 text-rose-deep" aria-label="زيادة">
                <Plus className="h-4 w-4" />
              </button>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={guests} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 10, opacity: 0 }} className="font-serif text-[18px] font-bold text-ink">
                  {guests === 2 ? 'شخصان' : `${toArabicDigits(guests)} ${guests === 1 ? 'شخص' : 'أشخاص'}`}
                </motion.span>
              </AnimatePresence>
              <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} className="grid h-8 w-8 place-items-center rounded-full bg-sand text-cocoa" aria-label="إنقاص">
                <Minus className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1 text-[11px] text-muted">الحد الأقصى ٤ أشخاص لكل دعوة</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <label htmlFor="msg" className="label">كلمة للعروسين (اختياري)</label>
        <textarea id="msg" rows={3} className="field resize-none" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="اكتب تهنئتك هنا…" />
      </div>

      {error && <p className="text-[12px] text-rose-deep">{error}</p>}

      <button type="submit" disabled={sending} className="btn-primary w-full !py-3 disabled:opacity-70">
        {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4 -scale-x-100" />}
        {sending ? 'جارٍ الإرسال…' : 'إرسال الرد'}
      </button>
    </motion.form>
  )
}

function Confirmation({ result, onReset }: { result: RsvpResult; onReset: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="card relative overflow-hidden px-6 py-8 text-center">
      {result.attending &&
        Array.from({ length: 14 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute left-1/2 top-12 h-2 w-2 rounded-full"
            style={{ background: ['#d48e9b', '#c3a173', '#e9b8c0', '#dcc6a3'][i % 4] }}
            initial={{ x: 0, y: 0, opacity: 1 }}
            animate={{ x: Math.cos((i / 14) * Math.PI * 2) * 110, y: Math.sin((i / 14) * Math.PI * 2) * 70 + 40, opacity: 0 }}
            transition={{ duration: 1.4, ease: 'easeOut', delay: 0.2 }}
          />
        ))}
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.1 }} className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-blush text-rose-deep">
        {result.attending ? <Check className="h-8 w-8" /> : <Heart className="h-7 w-7" />}
      </motion.div>
      <h3 className="mt-4 font-display text-[24px] text-ink">{result.attending ? 'بانتظاركم بكل شوق!' : 'سنفتقدكم'}</h3>
      <p className="mt-1 text-[13.5px] text-cocoa">
        {result.attending
          ? `شكراً ${result.name}، تم تأكيد حضور ${toArabicDigits(result.guests)} ${result.guests > 2 ? 'أشخاص' : result.guests === 2 ? 'شخصين' : 'شخص'}.`
          : `شكراً ${result.name} على لطفك، ودعواتك تكفينا.`}
      </p>
      {result.attending && (
        <div className="mx-auto mt-5 w-fit rounded-xl border border-dashed border-gold/60 bg-cream px-5 py-2.5">
          <p className="text-[11px] text-muted">رمز الدعوة</p>
          <p className="font-latin text-[20px] font-medium tracking-[0.2em] text-rose-deep" dir="ltr">{result.code}</p>
        </div>
      )}
      <button onClick={onReset} className="mt-5 text-[12px] text-muted underline underline-offset-4 hover:text-rose-deep">
        تعديل الرد
      </button>
    </motion.div>
  )
}

function Wishes() {
  const { data, setData } = useApi(getWishes)
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')
  const [sending, setSending] = useState(false)

  const send = async (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !msg.trim()) return
    setSending(true)
    const w = await addWish({ name, message: msg })
    setData((d) => [w, ...(d ?? [])])
    setMsg('')
    setSending(false)
  }

  return (
    <section className="mx-auto mt-16 max-w-2xl">
      <SectionTitle eyebrow="Guest book" title="دفتر التهاني" subtitle="كلماتكم ستبقى ذكرى نعود إليها دائماً" />

      <Reveal>
        <form onSubmit={send} className="card mb-6 flex flex-col gap-2.5 p-3 sm:flex-row">
          <input className="field sm:w-40" placeholder="اسمك" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="field flex-1" placeholder="اكتب تهنئتك…" value={msg} onChange={(e) => setMsg(e.target.value)} />
          <button disabled={sending} className="btn-primary shrink-0 disabled:opacity-70">
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Heart className="h-4 w-4" />}
            أرسل
          </button>
        </form>
      </Reveal>

      <div className="columns-1 gap-3 sm:columns-2">
        <AnimatePresence initial={false}>
          {data?.map((w) => (
            <motion.article
              key={w.id}
              layout
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="card mb-3 break-inside-avoid px-4 py-3.5"
            >
              <p className="text-[13.5px] leading-[1.9] text-ink/90">{w.message}</p>
              <div className="mt-2 flex items-center justify-between text-[11.5px]">
                <span className="flex items-center gap-1.5 font-medium text-rose-deep">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-blush font-serif text-[12px]">{w.name.charAt(0)}</span>
                  {w.name}
                </span>
                <span className="text-muted">{relativeTime(w.createdAt)}</span>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}

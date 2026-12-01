const toDate = (iso: string) => new Date(iso)

export const formatDay = (iso: string) =>
  new Intl.DateTimeFormat('ar-EG', { weekday: 'long', timeZone: 'Asia/Amman' }).format(toDate(iso))

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Amman' }).format(toDate(iso))

export const formatTime = (iso: string) =>
  new Intl.DateTimeFormat('ar-EG', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Amman' }).format(toDate(iso))

export const formatHijri = (iso: string) => {
  try {
    return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Amman' }).format(toDate(iso))
  } catch {
    return ''
  }
}

export const parts = (iso: string) => {
  const d = toDate(iso)
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('ar-EG', { ...o, timeZone: 'Asia/Amman' }).format(d)
  return { day: f({ day: 'numeric' }), month: f({ month: 'long' }), year: f({ year: 'numeric' }), weekday: f({ weekday: 'long' }) }
}

export const toArabicDigits = (n: number | string) =>
  String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])

export const relativeTime = (iso: string) => {
  const diff = (Date.now() - toDate(iso).getTime()) / 1000
  const rtf = new Intl.RelativeTimeFormat('ar', { numeric: 'auto' })
  if (diff < 60) return 'الآن'
  if (diff < 3600) return rtf.format(-Math.round(diff / 60), 'minute')
  if (diff < 86400) return rtf.format(-Math.round(diff / 3600), 'hour')
  if (diff < 86400 * 30) return rtf.format(-Math.round(diff / 86400), 'day')
  return formatDate(iso)
}

/** ملف تقويم ICS لإضافة الموعد */
export function downloadIcs(opts: { title: string; start: string; end: string; location: string; description: string }) {
  const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//wedding-invite//AR',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@wedding-invite`,
    `DTSTAMP:${stamp(new Date().toISOString())}`,
    `DTSTART:${stamp(opts.start)}`,
    `DTEND:${stamp(opts.end)}`,
    `SUMMARY:${opts.title}`,
    `LOCATION:${opts.location}`,
    `DESCRIPTION:${opts.description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'wedding.ics'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

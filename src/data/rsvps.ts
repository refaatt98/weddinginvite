import type { RsvpRecord } from '../types'

export const rsvps: RsvpRecord[] = [
  { id: 'r01', name: 'سلمى الحسن', phone: '+962 79 512 3381', side: 'bride', attending: true, guests: 2, message: 'ألف مبروك يا أروى!', createdAt: '2026-11-20T18:20:00+03:00' },
  { id: 'r02', name: 'عمر القاسم', phone: '+962 77 840 1192', side: 'groom', attending: true, guests: 1, message: 'مبروك يا صاحبي', createdAt: '2026-11-21T21:05:00+03:00' },
  { id: 'r03', name: 'منى الخطيب', phone: '+962 78 220 9045', side: 'groom', attending: true, guests: 4, createdAt: '2026-11-22T12:40:00+03:00' },
  { id: 'r04', name: 'رزان يوسف', phone: '+962 79 660 7713', side: 'bride', attending: true, guests: 1, message: 'متحمّسة كثير!', createdAt: '2026-11-23T09:15:00+03:00' },
  { id: 'r05', name: 'خالد المصري', phone: '+962 77 303 4420', side: 'groom', attending: false, guests: 0, message: 'معتذر لسفري، مبروك من القلب', createdAt: '2026-11-23T16:02:00+03:00' },
  { id: 'r06', name: 'دانة العلي', phone: '+962 79 118 2290', side: 'bride', attending: true, guests: 3, createdAt: '2026-11-24T10:30:00+03:00' },
  { id: 'r07', name: 'يزن الحوراني', phone: '+962 78 905 6634', side: 'groom', attending: true, guests: 2, createdAt: '2026-11-25T19:47:00+03:00' },
  { id: 'r08', name: 'ليان النجّار', phone: '+962 79 000 5678', side: 'bride', attending: true, guests: 4, message: 'أختي الحبيبة 🤍', createdAt: '2026-11-26T08:10:00+03:00' },
  { id: 'r09', name: 'فراس عودة', phone: '+962 77 455 0921', side: 'groom', attending: true, guests: 2, createdAt: '2026-11-27T14:25:00+03:00' },
  { id: 'r10', name: 'هبة الزعبي', phone: '+962 79 731 2208', side: 'bride', attending: false, guests: 0, createdAt: '2026-11-28T11:00:00+03:00' },
  { id: 'r11', name: 'أنس الشريف', phone: '+962 78 640 3317', side: 'groom', attending: true, guests: 1, createdAt: '2026-11-29T20:15:00+03:00' },
  { id: 'r12', name: 'نور الهدى صالح', phone: '+962 79 289 4456', side: 'bride', attending: true, guests: 2, message: 'الله يتمّم على خير', createdAt: '2026-11-30T17:35:00+03:00' },
  { id: 'r13', name: 'طارق البدور', phone: '+962 77 912 6680', side: 'groom', attending: true, guests: 3, createdAt: '2026-12-01T09:05:00+03:00' },
  { id: 'r14', name: 'جود الرفاعي', phone: '+962 79 377 1129', side: 'bride', attending: true, guests: 2, createdAt: '2026-12-01T13:50:00+03:00' },
]

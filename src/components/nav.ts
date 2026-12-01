import { CalendarHeart, Feather, Home, Images, MailCheck } from 'lucide-react'

export const navItems = [
  { to: '/', label: 'الدعوة', icon: Home },
  { to: '/story', label: 'قصتنا', icon: Feather },
  { to: '/details', label: 'التفاصيل', icon: CalendarHeart },
  { to: '/gallery', label: 'لحظاتنا', icon: Images },
  { to: '/rsvp', label: 'الحضور', icon: MailCheck },
] as const

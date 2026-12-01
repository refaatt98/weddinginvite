export interface Person {
  name: string
  fullName: string
  parentsLine: string
}

export interface Venue {
  name: string
  hall: string
  city: string
  address: string
  mapUrl: string
  parking: string
}

export interface Wedding {
  groom: Person
  bride: Person
  /** ISO date-time with timezone offset */
  date: string
  endDate: string
  venue: Venue
  hashtag: string
  verse: string
  verseRef: string
  invitationText: string
  dressCode: { title: string; description: string; palette: string[] }
  notes: string[]
  rsvpDeadline: string
  contacts: { label: string; name: string; phone: string }[]
}

export interface StoryEvent {
  id: string
  date: string
  title: string
  description: string
  icon: 'coffee' | 'heart' | 'gem' | 'feather' | 'sparkles'
}

export interface ScheduleItem {
  id: string
  time: string
  title: string
  description: string
  icon: 'door' | 'music' | 'cake' | 'utensils' | 'sparkles' | 'camera'
}

export interface GalleryItem {
  id: string
  title: string
  caption: string
  date: string
  art: 'rings' | 'bouquet' | 'cake' | 'moon' | 'letter' | 'doves'
  tone: 'blush' | 'sand' | 'ivory' | 'rose'
}

export interface Wish {
  id: string
  name: string
  message: string
  createdAt: string
}

export interface RsvpInput {
  name: string
  phone: string
  attending: boolean
  guests: number
  message?: string
}

export interface RsvpResult {
  id: string
  code: string
  name: string
  attending: boolean
  guests: number
}

export interface RsvpRecord {
  id: string
  name: string
  phone: string
  side: 'groom' | 'bride'
  attending: boolean
  guests: number
  message?: string
  createdAt: string
}

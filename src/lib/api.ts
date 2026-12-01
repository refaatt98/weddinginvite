/**
 * طبقة البيانات الوحيدة في المشروع.
 * كل الصفحات تجلب البيانات من هنا فقط.
 * عند ربط Supabase لاحقاً، يكفي تعديل هذا الملف.
 */
import type { RsvpRecord, GalleryItem, RsvpInput, RsvpResult, ScheduleItem, StoryEvent, Wedding, Wish } from '../types'
import { wedding } from '../data/wedding'
import { story } from '../data/story'
import { schedule } from '../data/schedule'
import { gallery } from '../data/gallery'
import { wishes as seedWishes } from '../data/wishes'
import { rsvps } from '../data/rsvps'

const LATENCY = 250
const WISHES_KEY = 'wi:wishes'
const RSVP_KEY = 'wi:rsvp'

const delay = <T,>(value: T, ms = LATENCY) =>
  new Promise<T>((resolve) => setTimeout(() => resolve(value), ms))

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function writeLocal(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* تجاهل: المتصفح قد يمنع التخزين */
  }
}

const uid = () => Math.random().toString(36).slice(2, 10)

export async function getWedding(): Promise<Wedding> {
  return delay(wedding)
}

export async function getStory(): Promise<StoryEvent[]> {
  return delay(story)
}

export async function getSchedule(): Promise<ScheduleItem[]> {
  return delay(schedule)
}

export async function getGallery(): Promise<GalleryItem[]> {
  return delay(gallery)
}

export async function getWishes(): Promise<Wish[]> {
  const local = readLocal<Wish[]>(WISHES_KEY, [])
  return delay([...local, ...seedWishes])
}

export async function addWish(input: { name: string; message: string }): Promise<Wish> {
  const wish: Wish = { id: uid(), name: input.name.trim(), message: input.message.trim(), createdAt: new Date().toISOString() }
  writeLocal(WISHES_KEY, [wish, ...readLocal<Wish[]>(WISHES_KEY, [])])
  return delay(wish, 500)
}

export async function submitRsvp(input: RsvpInput): Promise<RsvpResult> {
  const result: RsvpResult = {
    id: uid(),
    code: 'MA-' + Math.floor(1000 + Math.random() * 9000),
    name: input.name.trim(),
    attending: input.attending,
    guests: input.attending ? input.guests : 0,
  }
  writeLocal(RSVP_KEY, result)
  if (input.message?.trim()) {
    await addWish({ name: input.name, message: input.message })
  }
  return delay(result, 900)
}

export async function getMyRsvp(): Promise<RsvpResult | null> {
  return delay(readLocal<RsvpResult | null>(RSVP_KEY, null), 100)
}

/** لوحة الإدارة: قائمة ردود الحضور */
export async function getRsvps(): Promise<RsvpRecord[]> {
  return delay([...rsvps].sort((a, b) => b.createdAt.localeCompare(a.createdAt)))
}

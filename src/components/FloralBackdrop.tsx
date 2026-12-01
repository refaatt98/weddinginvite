import { memo } from 'react'

/**
 * خلفية حديقة ورد مرسومة بالكامل بـ SVG (بدون صور):
 * سماء ضبابية ناعمة + باقات فاوانيا وجوري في الزوايا والأطراف
 * مع فلتر يعطي ملمس الرسم الزيتي/المائي.
 */

function rng(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const PALETTES = ['pk', 'wh', 'bl', 'ms'] as const
type Pal = (typeof PALETTES)[number]

function Defs() {
  const g = (id: string, a: string, b: string, c: string) => (
    <radialGradient id={id} cx="50%" cy="60%" r="65%">
      <stop offset="0" stopColor={a} />
      <stop offset=".55" stopColor={b} />
      <stop offset="1" stopColor={c} />
    </radialGradient>
  )
  return (
    <defs>
      {g('pk-o', '#fbeae8', '#ecc7c3', '#d7a6a3')}
      {g('pk-i', '#f3d2cf', '#dfaaa6', '#c58e8c')}
      {g('wh-o', '#ffffff', '#f6efe9', '#e4d6cf')}
      {g('wh-i', '#fbf5f1', '#eadbd3', '#d8c2b8')}
      {g('bl-o', '#fdf2ef', '#f2dad5', '#e3bfba')}
      {g('bl-i', '#f6e2de', '#e8c4bf', '#d4a7a3')}
      {g('ms-o', '#f1e4e7', '#dcc3c8', '#c4a4ab')}
      {g('ms-i', '#e8d2d6', '#cfacb3', '#b38f97')}
      <linearGradient id="leaf" x1="0" x2="1">
        <stop offset="0" stopColor="#8f9b88" />
        <stop offset="1" stopColor="#c2c9b6" />
      </linearGradient>
      <filter id="paint" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="7" />
        <feGaussianBlur stdDeviation="0.5" />
      </filter>
      <filter id="haze">
        <feGaussianBlur stdDeviation="3" />
      </filter>
    </defs>
  )
}

function Peony({ x, y, r, pal, rot }: { x: number; y: number; r: number; pal: Pal; rot: number }) {
  const ring = (n: number, dist: number, rx: number, ry: number, fill: string, off = 0) =>
    Array.from({ length: n }, (_, i) => {
      const a = (360 / n) * i + off
      return <ellipse key={`${fill}${n}${i}`} cx={0} cy={-dist} rx={rx} ry={ry} fill={fill} transform={`rotate(${a})`} opacity={0.95} />
    })
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <ellipse cx="0" cy="0" rx={r * 1.02} ry={r * 0.92} fill={`url(#${pal}-i)`} opacity=".55" />
      {ring(9, r * 0.5, r * 0.42, r * 0.52, `url(#${pal}-o)`)}
      {ring(7, r * 0.3, r * 0.32, r * 0.38, `url(#${pal}-i)`, 20)}
      {ring(6, r * 0.14, r * 0.22, r * 0.24, `url(#${pal}-o)`, 40)}
      <circle r={r * 0.16} fill={`url(#${pal}-i)`} />
      <path d={`M${-r * 0.12} 0 q${r * 0.12} ${-r * 0.16} ${r * 0.24} 0`} stroke="#fff" strokeOpacity=".6" strokeWidth={r * 0.03} fill="none" />
    </g>
  )
}

function Leaf({ x, y, s, rot }: { x: number; y: number; s: number; rot: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0 C 14 -12, 40 -12, 56 0 C 40 12, 14 12, 0 0 Z" fill="url(#leaf)" opacity=".75" />
      <path d="M2 0 H 52" stroke="#e9ece3" strokeWidth=".8" opacity=".6" />
    </g>
  )
}

/** باقة في زاوية — المرسوم يتكثّف حول النقطة (0,0) */
const Cluster = memo(function Cluster({ seed, density = 1 }: { seed: number; density?: number }) {
  const r = rng(seed)
  const leaves = Array.from({ length: Math.round(26 * density) }, () => ({
    x: r() * 260,
    y: r() * 260,
    s: 0.6 + r() * 0.9,
    rot: r() * 360,
  }))
  const flowers = Array.from({ length: Math.round(16 * density) }, (_, i) => {
    const d = Math.pow(r(), 1.4) * 250
    const a = r() * Math.PI * 0.5
    return {
      x: Math.cos(a) * d + 10,
      y: Math.sin(a) * d + 10,
      r: 16 + r() * 30 * (1 - d / 340),
      pal: PALETTES[Math.floor(r() * PALETTES.length)],
      rot: r() * 360,
      k: i,
    }
  }).sort((a, b) => a.r - b.r)
  const buds = Array.from({ length: Math.round(18 * density) }, () => ({ x: r() * 280, y: r() * 280, r: 2 + r() * 5, c: ['#f3d8d4', '#ffffff', '#e8c4bf', '#ead9e0'][Math.floor(r() * 4)] }))

  return (
    <svg viewBox="0 0 300 300" className="h-full w-full overflow-visible">
      <Defs />
      <g filter="url(#haze)" opacity=".55">
        {flowers.slice(0, 5).map((f) => (
          <circle key={f.k} cx={f.x + 30} cy={f.y + 30} r={f.r * 1.8} fill="#f0dcd8" />
        ))}
      </g>
      <g filter="url(#paint)">
        {leaves.map((l, i) => (
          <Leaf key={i} {...l} />
        ))}
        {buds.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={b.c} opacity=".9" />
        ))}
        {flowers.map((f) => (
          <Peony key={f.k} x={f.x} y={f.y} r={f.r} pal={f.pal} rot={f.rot} />
        ))}
      </g>
    </svg>
  )
})

export default function FloralBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {/* السماء */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 18%, #eef0f0 0%, transparent 55%), radial-gradient(ellipse at 50% 100%, #f1e2dc 0%, transparent 60%), linear-gradient(180deg, #e3e6e5 0%, #f2ebe4 45%, #f3e6e1 100%)',
        }}
      />
      {/* ملمس القماش */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.12] mix-blend-multiply">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.35  0 0 0 .6 0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>

      {/* الزوايا */}
      <div className="absolute -right-10 -top-10 h-[62vw] max-h-[460px] w-[62vw] max-w-[460px] opacity-95">
        <Cluster seed={11} />
      </div>
      <div className="absolute -left-10 -top-10 h-[62vw] max-h-[460px] w-[62vw] max-w-[460px] -scale-x-100 opacity-95">
        <Cluster seed={23} />
      </div>
      <div className="absolute -bottom-10 -right-10 h-[70vw] max-h-[520px] w-[70vw] max-w-[520px] -scale-y-100 opacity-95">
        <Cluster seed={37} density={1.2} />
      </div>
      <div className="absolute -bottom-10 -left-10 h-[70vw] max-h-[520px] w-[70vw] max-w-[520px] -scale-100 opacity-95">
        <Cluster seed={41} density={1.2} />
      </div>
      {/* الأطراف */}
      <div className="absolute -right-24 top-[38%] h-[48vw] max-h-[380px] w-[48vw] max-w-[380px] rotate-45 opacity-80">
        <Cluster seed={53} density={0.7} />
      </div>
      <div className="absolute -left-24 top-[30%] h-[48vw] max-h-[380px] w-[48vw] max-w-[380px] -scale-x-100 rotate-[-45deg] opacity-80">
        <Cluster seed={67} density={0.7} />
      </div>

      {/* حجاب ناعم في الوسط لراحة القراءة */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 55% at 50% 50%, rgb(248 242 234 / .55), transparent 75%)' }} />
    </div>
  )
}

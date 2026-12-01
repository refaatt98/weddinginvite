/** زخارف SVG مرسومة يدوياً — ورد، أغصان، فواصل */

type P = { className?: string }

export function Rose({ className, tone = 'var(--color-rose)' }: P & { tone?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <circle cx="20" cy="20" r="14" fill={tone} opacity="0.35" />
      <path d="M20 8c6 0 11 5 11 11 0 7-5 12-11 12S9 26 9 19c0-6 5-11 11-11z" fill={tone} opacity="0.55" />
      <path d="M20 13c4 0 7 3 7 7s-3 7-7 7-7-3-7-7 3-7 7-7z" fill={tone} opacity="0.75" />
      <path d="M20 16c2.5 0 4 1.8 4 4s-1.8 4-4 4c-1.6 0-3-1.2-3-3 0-1.4 1-2.4 2.3-2.4" fill="none" stroke="var(--color-ivory)" strokeWidth="1.1" strokeLinecap="round" opacity="0.9" />
    </svg>
  )
}

export function Leaf({ className }: P) {
  return (
    <svg viewBox="0 0 24 12" className={className} aria-hidden>
      <path d="M1 6c5-6 15-6 22 0-7 6-17 6-22 0z" fill="#b9b08f" opacity="0.7" />
      <path d="M2 6h20" stroke="#fffdf9" strokeWidth="0.6" opacity="0.7" />
    </svg>
  )
}

/** غصن ورد للزوايا */
export function FloralCorner({ className }: P) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden>
      <g fill="none" stroke="#b9b08f" strokeWidth="1.2" strokeLinecap="round" opacity="0.8">
        <path d="M4 150C30 110 60 70 120 30" />
        <path d="M40 104c-10-12-8-26 4-32" />
        <path d="M70 70c-4-14 4-26 18-26" />
        <path d="M96 48c8-4 18-2 24 6" />
      </g>
      <g fill="#c9bf9b" opacity="0.75">
        <ellipse cx="30" cy="118" rx="10" ry="4" transform="rotate(-50 30 118)" />
        <ellipse cx="52" cy="96" rx="11" ry="4.5" transform="rotate(30 52 96)" />
        <ellipse cx="62" cy="76" rx="10" ry="4" transform="rotate(-60 62 76)" />
        <ellipse cx="88" cy="60" rx="11" ry="4.2" transform="rotate(25 88 60)" />
        <ellipse cx="108" cy="36" rx="9" ry="3.6" transform="rotate(-30 108 36)" />
      </g>
      <g>
        <circle cx="44" cy="70" r="13" fill="#e9b8c0" />
        <circle cx="44" cy="70" r="8.5" fill="#d48e9b" />
        <path d="M44 65c3 0 5 2 5 5s-2 5-5 5-4-1.6-4-3.6 1.5-3 3-3" stroke="#fffdf9" strokeWidth="1" fill="none" />
        <circle cx="90" cy="40" r="9" fill="#f4dadd" />
        <circle cx="90" cy="40" r="5.5" fill="#e9b8c0" />
        <circle cx="124" cy="26" r="4" fill="#dcc6a3" />
        <circle cx="20" cy="132" r="5" fill="#f4dadd" />
        <circle cx="70" cy="50" r="3" fill="#dcc6a3" />
        <circle cx="34" cy="92" r="3.2" fill="#e9b8c0" />
      </g>
    </svg>
  )
}

export function Divider({ className = '' }: P) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden>
      <span className="h-px w-12 bg-gradient-to-l from-gold/70 to-transparent sm:w-20" />
      <svg viewBox="0 0 40 16" className="h-3.5 w-9 text-gold">
        <path d="M20 2c3 4 3 8 0 12-3-4-3-8 0-12z" fill="var(--color-rose)" opacity=".8" />
        <path d="M2 8h12M26 8h12" stroke="currentColor" strokeWidth="1" />
        <circle cx="8" cy="8" r="1.6" fill="currentColor" />
        <circle cx="32" cy="8" r="1.6" fill="currentColor" />
      </svg>
      <span className="h-px w-12 bg-gradient-to-r from-gold/70 to-transparent sm:w-20" />
    </div>
  )
}

/** إطار القوس العلوي للدعوة */
export function Arch({ className }: P) {
  return (
    <svg viewBox="0 0 300 380" className={className} preserveAspectRatio="none" aria-hidden>
      <path d="M8 372V150C8 72 71 8 150 8s142 64 142 142v222z" fill="none" stroke="var(--color-gold)" strokeWidth="1.2" opacity=".7" />
      <path d="M18 364V152C18 80 77 18 150 18s132 62 132 134v212z" fill="none" stroke="var(--color-gold)" strokeWidth=".6" opacity=".5" strokeDasharray="2 4" />
    </svg>
  )
}

export function Monogram({ className = '' }: P) {
  return (
    <div className={`relative grid place-items-center ${className}`}>
      <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="32" cy="32" r="30" fill="none" stroke="var(--color-gold)" strokeWidth="1" />
        <circle cx="32" cy="32" r="26.5" fill="none" stroke="var(--color-gold)" strokeWidth=".5" strokeDasharray="1.5 3" />
      </svg>
      <span className="relative font-display text-[0.95em] leading-none text-rose-deep">
        م<span className="mx-0.5 text-gold">&</span>أ
      </span>
    </div>
  )
}

import type { GalleryItem } from '../types'

const tones: Record<GalleryItem['tone'], [string, string]> = {
  blush: ['#f4dadd', '#fbeff0'],
  sand: ['#efe3d3', '#f9f3ea'],
  ivory: ['#fffdf9', '#f3ebe0'],
  rose: ['#e9b8c0', '#f4dadd'],
}

/** رسومات توضيحية لبطاقات المعرض */
export default function GalleryArt({ art, tone }: Pick<GalleryItem, 'art' | 'tone'>) {
  const [a, b] = tones[tone]
  const id = `g-${art}-${tone}`
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id={id} cx="50%" cy="35%" r="75%">
          <stop offset="0" stopColor={b} />
          <stop offset="1" stopColor={a} />
        </radialGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#${id})`} />
      <circle cx="100" cy="100" r="70" fill="#fffdf9" opacity=".35" />
      {art === 'rings' && (
        <g fill="none" strokeWidth="7">
          <circle cx="85" cy="110" r="30" stroke="#c3a173" />
          <circle cx="118" cy="104" r="30" stroke="#dcc6a3" />
          <path d="M108 70l10-14 10 14-10 8z" fill="#fffdf9" stroke="#c3a173" strokeWidth="2" />
        </g>
      )}
      {art === 'bouquet' && (
        <g>
          <path d="M100 170 L80 110 M100 170 L100 105 M100 170 L120 110" stroke="#9e9677" strokeWidth="3" />
          <path d="M86 140h28l-14 34z" fill="#e6d5c0" />
          <circle cx="80" cy="100" r="18" fill="#e9b8c0" /><circle cx="80" cy="100" r="10" fill="#d48e9b" />
          <circle cx="120" cy="100" r="18" fill="#f4dadd" /><circle cx="120" cy="100" r="10" fill="#e9b8c0" />
          <circle cx="100" cy="82" r="20" fill="#d48e9b" /><circle cx="100" cy="82" r="11" fill="#b4677a" />
          <circle cx="66" cy="78" r="5" fill="#fffdf9" /><circle cx="134" cy="76" r="5" fill="#fffdf9" /><circle cx="100" cy="56" r="4" fill="#fffdf9" />
          <ellipse cx="62" cy="120" rx="12" ry="5" fill="#b9b08f" transform="rotate(-30 62 120)" />
          <ellipse cx="138" cy="120" rx="12" ry="5" fill="#b9b08f" transform="rotate(30 138 120)" />
        </g>
      )}
      {art === 'letter' && (
        <g>
          <rect x="45" y="65" width="110" height="75" rx="6" fill="#fffdf9" stroke="#dcc6a3" strokeWidth="2" />
          <path d="M45 70l55 40 55-40" fill="none" stroke="#dcc6a3" strokeWidth="2" />
          <circle cx="100" cy="110" r="12" fill="#b4677a" />
          <path d="M100 116s-6-3.6-6-7.4a3.3 3.3 0 016-1.8 3.3 3.3 0 016 1.8c0 3.8-6 7.4-6 7.4z" fill="#fffdf9" />
        </g>
      )}
      {art === 'moon' && (
        <g>
          <path d="M120 50a50 50 0 100 100 40 40 0 110-100z" fill="#fffdf9" opacity=".95" />
          {[[50, 50], [160, 70], [150, 150], [60, 150], [40, 100], [170, 115]].map(([x, y], i) => (
            <path key={i} d={`M${x} ${y - 5}l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z`} fill="#c3a173" />
          ))}
        </g>
      )}
      {art === 'cake' && (
        <g>
          <rect x="60" y="120" width="80" height="40" rx="4" fill="#fffdf9" stroke="#dcc6a3" strokeWidth="2" />
          <rect x="72" y="88" width="56" height="34" rx="4" fill="#fffdf9" stroke="#dcc6a3" strokeWidth="2" />
          <rect x="84" y="62" width="32" height="28" rx="4" fill="#fffdf9" stroke="#dcc6a3" strokeWidth="2" />
          <path d="M60 132c10 6 20-6 27 0s20 6 26 0 20-6 27 0" fill="none" stroke="#e9b8c0" strokeWidth="3" />
          <circle cx="100" cy="56" r="8" fill="#d48e9b" /><circle cx="88" cy="60" r="4" fill="#e9b8c0" /><circle cx="112" cy="60" r="4" fill="#e9b8c0" />
        </g>
      )}
      {art === 'doves' && (
        <g fill="#fffdf9" stroke="#dcc6a3" strokeWidth="1.5">
          <path d="M60 110c10-20 30-26 45-18 -6-14 2-30 18-34 -4 14 2 22 10 28 14 2 22 8 26 16-16-2-24 4-34 10-20 12-50 10-65-2z" />
          <path d="M70 140c8-14 22-18 34-12-4-10 2-22 14-24-3 10 2 16 8 20 10 2 16 6 18 12-12-2-18 3-25 7-15 9-37 7-49-3z" opacity=".9" />
          <path d="M96 76c6-2 10 0 12 4" fill="none" stroke="#c3a173" />
        </g>
      )}
    </svg>
  )
}

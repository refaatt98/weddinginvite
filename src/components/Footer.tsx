import { Heart } from 'lucide-react'
import { Link } from 'react-router'
import { Divider, Monogram } from './Ornaments'
import { navItems } from './nav'

export default function Footer() {
  return (
    <footer className="relative z-10 mt-16 border-t border-linen/70 bg-sand/40 pb-24 pt-10 md:pb-10">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
        <Monogram className="mx-auto h-14 w-14 text-[22px]" />
        <p className="mt-4 font-display text-[22px] text-ink">محمد & أروى</p>
        <p className="mt-1 font-latin text-[13px] italic text-gold">Friday · April 16 · 2027</p>
        <Divider className="my-5" />
        <nav className="mb-5 hidden flex-wrap justify-center gap-x-5 gap-y-2 text-[13px] text-cocoa md:flex">
          {navItems.map((n) => (
            <Link key={n.to} to={n.to} className="hover:text-rose-deep">
              {n.label}
            </Link>
          ))}
        </nav>
        <p className="text-[13px] text-cocoa">
          شاركونا صوركم على الوسم <span className="font-medium text-rose-deep">#محمد_وأروى</span>
        </p>
        <p className="mt-4 flex items-center justify-center gap-1.5 text-[11.5px] text-muted">
          صُنعت بكل الحب <Heart className="h-3 w-3 fill-rose text-rose" /> ٢٠٢٧
        </p>
      </div>
    </footer>
  )
}

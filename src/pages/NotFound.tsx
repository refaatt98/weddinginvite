import { Link } from 'react-router'
import PageHeader from '../components/PageHeader'

export default function NotFound() {
  return (
    <div className="px-4 pb-10 text-center">
      <PageHeader eyebrow="404" title="الصفحة غير موجودة" subtitle="يبدو أنك ضللت الطريق إلى الحفل…" />
      <Link to="/" className="btn-primary mt-4">العودة إلى الدعوة</Link>
    </div>
  )
}

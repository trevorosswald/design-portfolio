import Link from 'next/link'

/** A homepage row that opens a case study. */
export default function CaseStudyLink({ href, title, note }: { href: string; title: string; note?: string }) {
  return <Link className="index-row" href={href}>
    <span className="row-title">{title}</span>
    {note && <span className="row-meta">{note}</span>}
  </Link>
}

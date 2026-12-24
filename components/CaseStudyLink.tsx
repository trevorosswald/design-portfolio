'use client'

import Link from 'next/link'
import { homeNavigation } from './homeNavigation'

/** A homepage row that lets the page it opens return here at the same scroll position. */
export default function CaseStudyLink({ href, title, note }: { href: string; title: string; note?: string }) {
  return <Link className="index-row" href={href} onClick={event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    homeNavigation.openedFromHome = true
  }}>
    <span className="row-title">{title}</span>
    {note && <span className="row-meta">{note}</span>}
  </Link>
}

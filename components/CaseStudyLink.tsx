'use client'

import Link from 'next/link'
import { galleryNavigation } from './galleryNavigation'

/** A homepage row that lets the page it opens return here at the same scroll position. */
export default function CaseStudyLink({ href, title, note }: { href: string; title: string; note?: string }) {
  return <Link className="index-row" href={href} onClick={event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    galleryNavigation.position = { top: window.scrollY, left: 0, keyboard: event.detail === 0, cardId: '' }
  }}>
    <span className="row-title">{title}</span>
    {note && <span className="row-meta">{note}</span>}
  </Link>
}

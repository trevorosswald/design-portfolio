/** A homepage row that opens a live project in a new tab. */
export default function ProjectLink({ href, title, note }: { href: string; title: string; note?: string }) {
  return <a className="index-row" href={href} target="_blank" rel="noopener noreferrer">
    <span className="row-title">{title}</span>
    <svg className="row-arrow" aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 8.5l5-5M4.5 3.5h4v4" /></svg>
    {note && <span className="row-meta">{note}</span>}
  </a>
}

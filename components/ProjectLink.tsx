/** A homepage row that opens a live project in a new tab. */
export default function ProjectLink({ href, title, note }: { href: string; title: string; note?: string }) {
  return <a className="index-row" href={href} target="_blank" rel="noopener noreferrer">
    <span className="row-title">{title}</span>
    <svg className="row-arrow" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 11.5l7-7M5.5 4.5h6v6" /></svg>
    {note && <span className="row-meta">{note}</span>}
  </a>
}

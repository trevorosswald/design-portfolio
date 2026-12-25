/** The blue button that opens the live product. */
export default function PrototypeLink({ href, children }: { href: string; children: string }) {
  return <a className="prototype-link" href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

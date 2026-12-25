import type { ReactNode } from 'react'
import CaseReadingTools from './CaseReadingTools'
import Footer from './Footer'
import PrototypeLink from './PrototypeLink'

type CaseStudyProps = {
  title: string
  description: string
  markdownHref: string
  role: string
  actionLabel?: string
  prototypeUrl: string
  children: ReactNode
}

export default function CaseStudyPage({ title, description, role, markdownHref, prototypeUrl, actionLabel = 'Try Prototype', children }: CaseStudyProps) {
  return <div className="portfolio case-reading">
    <CaseReadingTools title={title} prototypeUrl={prototypeUrl} actionLabel={actionLabel} />
    <main className="portfolio-bio">
      <article className="case-story">
        <header className="case-opening">
          <h1>{title}</h1>
          <p>{description}</p>
          <p>{role}</p>
          <div className="case-inline-prototype"><PrototypeLink href={prototypeUrl}>{actionLabel}</PrototypeLink></div>
        </header>
        {children}
      </article>
    </main>
    <Footer markdownHref={markdownHref} />
  </div>
}

import type { ReactNode } from 'react'
import { LinkButton } from './Button'
import CaseReadingTools from './CaseReadingTools'
import Footer from './Footer'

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
  return <div className="portfolio case-calm case-reading">
    <CaseReadingTools title={title} prototypeUrl={prototypeUrl} actionLabel={actionLabel} />
    <main className="portfolio-bio">
      <article className="case-story">
        <header className="case-opening" id="intro">
          <h1>{title}</h1>
          <p>{description}</p>
          <p>{role}</p>
          <div className="project-actions case-inline-prototype">
            <LinkButton variant="primary" className="project-action" href={prototypeUrl} target="_blank" rel="noopener noreferrer">{actionLabel}</LinkButton>
          </div>
        </header>
        {children}
      </article>
    </main>
    <Footer markdownHref={markdownHref} />
  </div>
}

/* Native document navigation enables the shared canvas transition in both directions. */
/* eslint-disable @next/next/no-html-link-for-pages */
import type { Metadata } from 'next'
import PortfolioTheme from '@/components/PortfolioTheme'
import ZellerMakeStory from '@/components/ZellerMakeStory'
import './case-study.css'

export const metadata: Metadata = {
  title: 'Zeller Make — Trevor Osswald',
  description: 'Designing and building a shoe-creation canvas for Zellerfeld, from an editable foundation to guided shaping and contextual feedback.',
  robots: { index: false, follow: false },
}

export default function ZellerMakeCaseStudy() {
  return <div className="portfolio case-calm">
    <header className="portfolio-header"><a className="case-return" href="/" aria-label="Back to Portfolio"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7M5 12h14" /></svg><span>Back to Portfolio</span></a><PortfolioTheme /></header>
    <main className="portfolio-bio">
      <ZellerMakeStory />
    </main>
  </div>
}

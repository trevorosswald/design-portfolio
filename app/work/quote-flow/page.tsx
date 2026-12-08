/* Native document navigation matches the Zeller Make case study. */
/* eslint-disable @next/next/no-html-link-for-pages */
import type { Metadata } from 'next'
import PortfolioTheme from '@/components/PortfolioTheme'
import QuoteFlowStory from '@/components/QuoteFlowStory'
import '../zeller-make/case-study.css'

export const metadata: Metadata = {
  title: 'MyCarrier Quote Flow — Trevor Osswald',
  description: 'Redesigning how shippers quote, compare, and book LTL freight at MyCarrier, prototyped in code with user testing built in.',
  robots: { index: false, follow: false },
}

export default function QuoteFlowCaseStudy() {
  return <div className="portfolio case-calm">
    <header className="portfolio-header"><a className="case-return" href="/" aria-label="Back to Portfolio"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7M5 12h14" /></svg><span>Back to Portfolio</span></a><PortfolioTheme /></header>
    <main className="portfolio-bio">
      <QuoteFlowStory />
    </main>
  </div>
}

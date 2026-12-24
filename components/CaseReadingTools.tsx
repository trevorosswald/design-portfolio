'use client'

import Link from 'next/link'
import { useLayoutEffect } from 'react'
import { LinkButton } from './Button'
import { playInterfaceSound } from './interfaceSound'
import PortfolioTheme from './PortfolioTheme'

import { galleryNavigation, galleryReturn } from './galleryNavigation'

export default function CaseReadingTools({ title, prototypeUrl, actionLabel }: { title: string; prototypeUrl: string; actionLabel: string }) {
  useLayoutEffect(() => {
    document.documentElement.dataset.entered = 'true'
    if (galleryNavigation.position) {
      history.replaceState({ ...history.state, fromZellerGallery: true }, '')
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [])
  return <aside className="case-rail" aria-label={title + ' navigation'}>
    <div className="case-rail-top">
      <Link className="theme-toggle case-back-arrow" href="/" data-click-sound="handled" onNavigate={event => {
        playInterfaceSound('close')
        if (galleryNavigation.position || history.state?.fromZellerGallery) {
          galleryReturn.sounded = true
          event.preventDefault()
          history.back()
        }
      }} aria-label="Back to homepage">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m12 19-7-7 7-7M5 12h14" />
        </svg>
      </Link>
      <PortfolioTheme />
    </div>
    <div className="project-actions case-rail-prototype">
      <LinkButton className="project-action" href={prototypeUrl} target="_blank" rel="noopener noreferrer">{actionLabel}</LinkButton>
    </div>
  </aside>
}

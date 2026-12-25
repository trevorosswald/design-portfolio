import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/Footer'
import PortfolioTheme from '@/components/PortfolioTheme'
import ProfilePortrait from '@/components/ProfilePortrait'

export const metadata: Metadata = { title: 'Page Not Found' }

export default function NotFound() {
  return <div className="portfolio portfolio-home">
    <header className="portfolio-header">
      <ProfilePortrait />
      <PortfolioTheme />
    </header>
    <main className="portfolio-bio">
      <section className="intro-section" aria-labelledby="not-found-title">
        <h1 id="not-found-title" className="intro-name">Page Not Found</h1>
        <p>There’s nothing at this address. It may have moved, or the link may be wrong. You can start again from the <Link href="/">homepage</Link>.</p>
      </section>
    </main>
    <Footer />
  </div>
}

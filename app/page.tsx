import CopyEmail from '@/components/CopyEmail'
import IntroCompany from '@/components/IntroCompany'
import Footer from '@/components/Footer'
import ProfilePortrait from '@/components/ProfilePortrait'
import PortfolioTheme from '@/components/PortfolioTheme'
import SelectedWorkPreview from '@/components/SelectedWorkPreview'

export default function Home() {
  return <div className="portfolio portfolio-home" id="top">
    <header className="portfolio-header">
      <ProfilePortrait />
      <PortfolioTheme />
    </header>
    <main className="portfolio-bio" aria-label="About Trevor Osswald">
      <section id="about" className="intro-section" aria-labelledby="intro-title">
        <h1 id="intro-title" className="sr-only">Trevor Osswald — Head of Design at MyCarrier</h1>
        <p>Hey, I’m <a href="https://linkedin.com/in/trevorosswald" target="_blank" rel="noopener noreferrer">Trevor Osswald</a>. I lead design at <IntroCompany name="MyCarrier" />, where we help shippers compare freight rates and book pickups.</p>
        <p>Previously, I designed tools for managing healthcare claims at <IntroCompany name="Experian" /> and trading grain at <IntroCompany name="Bushel" />.</p>
        <p>You can find me on <a href="https://x.com/trevorosswald" target="_blank" rel="noopener noreferrer">X</a>, see my code on <a href="https://github.com/trevorosswald" target="_blank" rel="noopener noreferrer">GitHub</a>, or copy my email address: <CopyEmail />.</p>
      </section>

      <section className="portfolio-section work-section" aria-labelledby="work-title"><SelectedWorkPreview /></section>
    </main>
    <Footer />
  </div>
}

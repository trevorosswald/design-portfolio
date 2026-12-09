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
        <h1 id="intro-title" className="sr-only">Trevor Osswald — Design Engineer</h1>
        <p>Hey, I’m <a href="https://linkedin.com/in/trevorosswald" target="_blank" rel="noopener noreferrer">Trevor Osswald</a>, a design engineer.</p>
        <p>Over the past six years, I’ve designed software for moving freight, managing healthcare claims, and trading grain. Different industries, with a lot of complicated work happening behind the scenes.</p>
        <p>I design and build. I like taking an idea beyond the mockup, working through how it behaves, trying it in code, and refining it until it feels right.</p>
      </section>

      <section className="portfolio-section work-section" aria-labelledby="work-title"><SelectedWorkPreview /></section>

      <section className="portfolio-section" aria-label="Personal Projects">
        <p>My background is in graphic design and photography. That’s where I developed an eye for composition and the small details that make something feel considered.</p>
        <p>Outside of work, I make room for ideas of my own. I’m building <a href="https://www.thesword.app/" target="_blank" rel="noopener noreferrer">The Sword</a>, an app for reading and listening to the Bible. The design system behind my projects lives in <a href="https://www.figma.com/design/KAAWh1heETtlHeEk8txVRc/Loren-Ispem?node-id=30158-276971" target="_blank" rel="noopener noreferrer">Loren Ipsum</a>.</p>
      </section>

      <section className="portfolio-section" aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        <dl className="experience-list">
          <div><dt>2026 — Now</dt><dd><span>Product Designer</span><small>MyCarrier</small></dd></div>
          <div><dt>2023 — 2026</dt><dd><span>Product Designer</span><small>Experian</small></dd></div>
          <div><dt>2021 — 2023</dt><dd><span>Product Designer</span><small>Bushel Powered</small></dd></div>
        </dl>
      </section>

      <section className="portfolio-section" aria-labelledby="services-title">
        <h2 id="services-title">Services</h2>
        <ul className="plain-list"><li>Product Design</li><li>Design Systems</li><li>Prototyping</li><li>Design Engineering</li><li>Product Strategy</li><li>AI Workflows</li></ul>
      </section>
      <section className="portfolio-section" aria-labelledby="stack-title">
        <h2 id="stack-title">Stack</h2>
        <ul className="plain-list"><li>Figma</li><li>GitHub</li><li>Codex</li><li>Claude</li><li>Linear</li><li>Vercel</li></ul>
      </section>
      <section className="portfolio-section" aria-labelledby="contact-title">
        <h2 id="contact-title">Contact</h2>
        <ul className="plain-list contact-list"><li><a href="https://x.com/trevorosswald" target="_blank" rel="noopener noreferrer">X</a></li><li><a href="https://github.com/trevorosswald" target="_blank" rel="noopener noreferrer">GitHub</a></li><li><a href="mailto:trevorosswald@gmail.com">Email</a></li></ul>
      </section>
    </main>
    <Footer />
  </div>
}

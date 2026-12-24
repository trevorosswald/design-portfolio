import CaseStudyLink from '@/components/CaseStudyLink'
import ProjectLink from '@/components/ProjectLink'
import ExperienceTree from '@/components/ExperienceTree'
import Footer from '@/components/Footer'
import PortfolioTheme from '@/components/PortfolioTheme'
import ProfilePortrait from '@/components/ProfilePortrait'

const caseStudies = [
  { href: '/work/quote-flow', title: 'MyCarrier Quote Flow', note: 'Freight Booking' },
  { href: '/work/design-system', title: 'MyCarrier Design System', note: 'Component Library' },
]

const personalProjects = [
  { href: 'https://www.thesword.app/', title: 'The Sword', note: 'Audio Bible' },
  { href: 'https://zeller-make.vercel.app/', title: 'Zeller Make', note: '3D Shoe Editor' },
]

export default function Home() {
  return <div className="portfolio portfolio-home" id="top">
    <header className="portfolio-header">
      <ProfilePortrait />
      <PortfolioTheme />
    </header>
    <main className="portfolio-bio">
      <section id="about" className="intro-section" aria-labelledby="intro-title">
        <h1 id="intro-title" className="intro-name">Trevor Osswald</h1>
        <p>I lead design at <a href="https://go.mycarrier.io/" target="_blank" rel="noopener noreferrer">MyCarrier</a>, where we’re making freight easier for the teams who ship it. They can compare carrier rates, schedule a pickup, and get their shipping documents in one place. I also built <a href="https://www.thesword.app/" target="_blank" rel="noopener noreferrer">The Sword</a>, an iPhone app for reading Scripture and listening to it without distractions. You can reach me on <a href="https://x.com/trevorosswald" target="_blank" rel="noopener noreferrer">X</a>, or see my code on <a href="https://github.com/trevorosswald" target="_blank" rel="noopener noreferrer">GitHub</a>.</p>
      </section>

      <section className="index-section" aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        <ExperienceTree />
      </section>

      <section className="index-section" aria-labelledby="case-studies-title">
        <h2 id="case-studies-title">Case Studies</h2>
        <ul className="index-list">
          {caseStudies.map(study => <li key={study.href}><CaseStudyLink {...study} /></li>)}
        </ul>
      </section>

      <section className="index-section" aria-labelledby="projects-title">
        <h2 id="projects-title">Personal Projects</h2>
        <ul className="index-list">
          {personalProjects.map(project => <li key={project.href}><ProjectLink {...project} /></li>)}
        </ul>
      </section>
    </main>
    <Footer />
  </div>
}

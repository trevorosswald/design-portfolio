export default function Home() {
  return (
    <div className="portfolio">
      <main className="portfolio-bio" aria-label="About Trevor Osswald">
        <p>
          Hi, I&apos;m Trevor Osswald. I am a product designer based in Austin,
          Texas, with a growing focus on design engineering.
        </p>

        <p>
          Studied graphic design and photography at Taylor University, spent a
          semester in Seville, Spain, and later earned a BA from Arizona State
          University.
        </p>

        <section className="portfolio-section" aria-labelledby="professional-work">
          <h2 id="professional-work">Professional Work</h2>
          <ul>
            <li>MyCarrier — Currently designing and shipping software.</li>
            <li>Experian Health — Previously designed claims tools.</li>
            <li>Bushel Powered — Previously worked in agriculture tech.</li>
          </ul>
        </section>

        <section className="portfolio-section" aria-labelledby="personal-projects">
          <h2 id="personal-projects">Personal Projects</h2>
          <ul>
            <li>
              <a href="https://www.thesword.app/" target="_blank" rel="noopener noreferrer">The Sword</a>
              {' '}— An audio layer for reading scripture.
            </li>
            <li>
              <a href="https://www.figma.com/design/KAAWh1heETtlHeEk8txVRc/Loren-Ispem?node-id=30158-276971" target="_blank" rel="noopener noreferrer">Loren Ipsum</a>
              {' '}— A tokenized design system I maintain as the foundation for my projects.
            </li>
            <li>
              <a href="https://zellerfeld-studio.vercel.app/" target="_blank" rel="noopener noreferrer">Zellerfeld Studio</a>
              {' '}— An independent canvas editor prototype for shaping shoes in 3D.
            </li>
          </ul>
        </section>

        <p>
          You can find me on{' '}
          <a href="https://x.com/trevorosswald" target="_blank" rel="noopener noreferrer">X</a>
          {' '}and{' '}
          <a href="https://github.com/trevorosswald" target="_blank" rel="noopener noreferrer">GitHub</a>,
          {' '}or reach me via{' '}
          <a href="mailto:trevorosswald@gmail.com">trevorosswald@gmail.com</a>
        </p>
      </main>
    </div>
  )
}

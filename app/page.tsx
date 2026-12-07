export default function Home() {
  return (
    <div className="portfolio">
      <main className="portfolio-bio" aria-label="About Trevor Osswald">
        <p>
          Hi, I&apos;m Trevor Osswald. I am a product designer based in Austin,
          Texas, with a growing focus on design engineering.
        </p>

        <p>
          Currently designing and shipping software at MyCarrier. Previously
          I worked on claims tools at Experian Health and agriculture tech at
          Bushel Powered.
        </p>

        <p>
          Founded an iOS app called{' '}
          <a href="https://www.thesword.app/" target="_blank" rel="noopener noreferrer">The Sword</a>,
          which is an audio layer for reading scripture. Built a tokenized
          design system called{' '}
          <a href="https://www.figma.com/design/KAAWh1heETtlHeEk8txVRc/Loren-Ispem?node-id=30158-276971" target="_blank" rel="noopener noreferrer">Loren Ipsum</a>,
          which I maintain as the foundation for my projects. Built{' '}
          <a href={process.env.NEXT_PUBLIC_ZELLERFELD_CANVAS_URL || 'https://zellerfeld-studio.vercel.app/canvas'} target="_blank" rel="noopener noreferrer">Zellerfeld Studio</a>,
          a canvas tool for creating shoes in 3D.
        </p>

        <p>
          Studied graphic design and photography at Taylor University, spent a
          semester in Seville, Spain, and later earned a BA from Arizona State
          University.
        </p>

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

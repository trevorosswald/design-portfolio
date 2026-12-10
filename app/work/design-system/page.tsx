import type { Metadata } from 'next'
import CaseStudyPage from '@/components/CaseStudyPage'
import DesignSystemStory from '@/components/DesignSystemStory'
import '../zeller-make/case-study.css'

export const metadata: Metadata = {
  title: 'MyCarrier Design System — Trevor Osswald',
  description: 'Building MyCarrier’s design system twice: once alone in code, then with engineering, written so people and AI agents build from the same rules.',
  robots: { index: false, follow: false },
}

export default function DesignSystemCaseStudy() {
  return <CaseStudyPage
    markdownHref="/work/design-system.md"
    title="MyCarrier Design System"
    description="MyCarrier’s design system is the set of components and rules that product managers, designers, and front-end engineers build the freight platform from, mostly through AI."
    role="I built it twice in one year: first on my own, in code, and then with the head of front end. The second one is written so people and AI agents build from the same rules."
    prototypeUrl="https://mainline-ui.vercel.app/"
    actionLabel="View Mainline"
  >
    <DesignSystemStory />
  </CaseStudyPage>
}

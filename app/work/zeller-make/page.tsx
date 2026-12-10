import type { Metadata } from 'next'
import CaseStudyPage from '@/components/CaseStudyPage'
import ZellerMakeStory from '@/components/ZellerMakeStory'
import './case-study.css'

export const metadata: Metadata = {
  title: 'Zeller Make — Trevor Osswald',
  description: 'Designing and building a shoe-creation canvas for Zellerfeld, from an editable foundation to guided shaping and contextual feedback.',
  robots: { index: false, follow: false },
}

export default function ZellerMakeCaseStudy() {
  return <CaseStudyPage
    markdownHref="/work/zeller-make.md"
    title="Zeller Make"
    description="Zeller Make is a browser-based 3D shoe editor. Creators can drag handles on the shoe to shape its silhouette, fine-tune the fit with sliders, and try different colors."
    role="I designed and built the editor for desktop and mobile, then delivered the working editor, source code, and developer handoff to Zellerfeld."
    prototypeUrl="https://zeller-make.vercel.app/"
  >
    <ZellerMakeStory />
  </CaseStudyPage>
}

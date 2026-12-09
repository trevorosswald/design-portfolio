import type { Metadata } from 'next'
import CaseStudyPage from '@/components/CaseStudyPage'
import SwordStory, { swordAppStoreUrl } from '@/components/SwordStory'
import '../zeller-make/case-study.css'

export const metadata: Metadata = {
  title: 'The Sword — Trevor Osswald',
  description: 'Designing, building, and shipping a Scripture reader for iPhone.',
}

export default function SwordCaseStudy() {
  return <CaseStudyPage
    markdownHref="/work/the-sword.md"
    title="The Sword"
    description="The Sword is an iPhone app for reading Scripture and listening to it aloud. Readers can follow a verse word by word or keep listening with the screen locked."
    role="I designed the reader, built the iOS app, and launched it on the App Store."
    prototypeUrl={swordAppStoreUrl}
    actionLabel="View on the App Store"
  >
    <SwordStory />
  </CaseStudyPage>
}

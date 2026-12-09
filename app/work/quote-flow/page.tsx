import type { Metadata } from 'next'
import CaseStudyPage from '@/components/CaseStudyPage'
import QuoteFlowStory from '@/components/QuoteFlowStory'
import '../zeller-make/case-study.css'

export const metadata: Metadata = {
  title: 'MyCarrier Quote Flow — Trevor Osswald',
  description: 'Redesigning how shippers quote, compare, and book LTL freight at MyCarrier, prototyped in code with user testing built in.',
  robots: { index: false, follow: false },
}

export default function QuoteFlowCaseStudy() {
  return <CaseStudyPage
    markdownHref="/work/quote-flow.md"
    title="MyCarrier Quote Flow"
    description="MyCarrier Quote Flow takes shippers from comparing less-than-truckload freight rates to scheduling a pickup and printing shipping documents."
    role="I redesigned the four-step flow and built a working prototype with the MyCarrier design system so we could test booking decisions with shippers."
    prototypeUrl="https://mycarrier-quote-flow.vercel.app/"
  >
    <QuoteFlowStory />
  </CaseStudyPage>
}

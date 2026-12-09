import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { GeistSerifRegular } from 'geist/font/serif/regular'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import PortfolioSounds from '@/components/PortfolioSounds'
import ScrollRail from '@/components/ScrollRail'
import './globals.css'
import './portfolio.css'

export const metadata: Metadata = {
  title: 'Trevor Osswald',
  description: 'Product designer based in Austin, Texas, with a growing focus on design engineering. Currently at MyCarrier, previously Experian Health and Bushel Powered. Founder of The Sword.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={GeistSerifRegular.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("portfolio-theme");document.documentElement.dataset.theme=t==="light"||t==="dark"?t:"system"}catch(e){}` }} /></head>
      <body id="portfolio-document">
        {children}
        <PortfolioSounds />
        <ScrollRail />
        <Analytics />
      </body>
    </html>
  )
}

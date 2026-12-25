import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import PortfolioSounds from '@/components/PortfolioSounds'
import './globals.css'
import './portfolio.css'
import './case-study.css'
import './home.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.trevorosswald.com'),
  title: { default: 'Trevor Osswald', template: '%s — Trevor Osswald' },
  description: 'Lead product designer at MyCarrier, based in Austin, Texas. Previously at Experian Health and Bushel. Founder of The Sword.',
  openGraph: { type: 'website', siteName: 'Trevor Osswald' },
  twitter: { card: 'summary', creator: '@trevorosswald' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("portfolio-theme");document.documentElement.dataset.theme=t==="light"||t==="dark"?t:"system"}catch(e){}` }} /></head>
      <body id="portfolio-document">
        {children}
        <PortfolioSounds />
        <Analytics />
      </body>
    </html>
  )
}

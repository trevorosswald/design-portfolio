import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { GeistSerifRegular } from 'geist/font/serif/regular'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import './globals.css'
import './portfolio.css'

export const metadata: Metadata = {
  title: 'Trevor Osswald - Product Designer',
  description: 'Product designer based in Austin, Texas, with a growing focus on design engineering. Currently at MyCarrier, previously Experian Health and Bushel Powered. Founder of The Sword.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={GeistSerifRegular.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

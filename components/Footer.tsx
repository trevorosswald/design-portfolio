'use client'

import { useEffect, useState } from 'react'

const austinTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Chicago', hour: 'numeric', minute: '2-digit',
})

function AustinClock() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    let timer: number
    function update() {
      const date = new Date()
      setNow(date)
      timer = window.setTimeout(update, 60000 - date.getTime() % 60000)
    }
    timer = window.setTimeout(update, 0)
    return () => window.clearTimeout(timer)
  }, [])
  return <span>{now && <><time dateTime={now.toISOString()}>{austinTime.format(now).replace(/\s/g, '').toLowerCase()}</time> in </>}Austin, Texas</span>
}

export default function Footer({ markdownHref = '/index.md' }: { markdownHref?: string }) {
  return <footer id="elsewhere" className="portfolio-footer portfolio-section">
    <span className="footer-clock"><AustinClock /><span className="footer-horse" aria-hidden="true" /></span>
    <a className="footer-index" href={markdownHref}>{markdownHref.split('/').pop()}</a>
  </footer>
}

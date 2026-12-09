'use client'

import { useEffect, useState } from 'react'

const austinTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Chicago', hour: 'numeric', minute: '2-digit',
})

function AustinClock() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    function update() { setNow(new Date()) }
    const initial = window.setTimeout(update, 0)
    const interval = window.setInterval(update, 1000)
    return () => { window.clearTimeout(initial); window.clearInterval(interval) }
  }, [])
  return <span>{now && <><time dateTime={now.toISOString()}>{austinTime.format(now).replace(/\s/g, '').toLowerCase()}</time> in </>}Austin, Texas</span>
}

export default function Footer() {
  return <footer id="elsewhere" className="portfolio-footer portfolio-section">
    <span className="footer-clock"><AustinClock /><span className="footer-horse" aria-hidden="true" /></span>
    <a className="footer-index" href="/index.md">index.md</a>
  </footer>
}

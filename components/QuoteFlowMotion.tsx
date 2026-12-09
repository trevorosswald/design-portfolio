'use client'

import { useEffect, useRef, useState } from 'react'
import { usePreviewPreferences } from './ProjectMotionPreview'
import QuoteFlowPreview from './QuoteFlowPreview'

/** Looping walkthrough of the coded prototype, with the still as its poster. */
export default function QuoteFlowMotion({ sizes, priority = false }: { sizes?: string; priority?: boolean }) {
  const container = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)
  const { theme, mobile, reducedMotion } = usePreviewPreferences()
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      const inView = entry.intersectionRatio >= .15
      setVisible(inView)
      if (inView) setLoaded(true)
    }, { threshold: .15 })
    if (container.current) observer.observe(container.current)
    const update = () => setPageVisible(!document.hidden)
    update()
    document.addEventListener('visibilitychange', update)
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', update) }
  }, [])
  const shouldPlay = visible && pageVisible && !reducedMotion
  const source = loaded && !reducedMotion ? `/work/quote-flow/flow-${theme}${mobile ? '-mobile' : ''}.mp4` : undefined
  useEffect(() => {
    const element = video.current
    if (!element) return
    if (shouldPlay) void element.play().catch(() => { /* The still remains when autoplay is blocked. */ })
    else element.pause()
  }, [shouldPlay, source])
  return <div className="quote-motion" ref={container}>
    <QuoteFlowPreview variant="card" sizes={sizes} priority={priority} />
    <video ref={video} src={source} loop muted playsInline preload="none" aria-label="Quote Flow walkthrough: entering a quote, comparing rates, scheduling the pickup, and the booked shipment" onPlaying={event => { event.currentTarget.dataset.playing = 'true' }} onEmptied={event => { delete event.currentTarget.dataset.playing }} onError={event => { delete event.currentTarget.dataset.playing }} />
  </div>
}

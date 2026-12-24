'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { usePreviewPreferences } from './ProjectMotionPreview'

const alt = 'Mainline, the MyCarrier design system site, open on the Button page: a live primary button above its code, beside a sidebar of foundations and components'

/** Looping walkthrough of the Mainline docs site, with its opening frame as the still. */
export default function DesignSystemMotion({ sizes = '(max-width: 639px) calc(100vw - 48px), 540px', priority = false }: { sizes?: string; priority?: boolean }) {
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
  const source = loaded && !reducedMotion ? `/work/design-system/mainline-${theme}${mobile ? '-mobile' : ''}.mp4` : undefined
  useEffect(() => {
    const element = video.current
    if (!element) return
    if (shouldPlay) void element.play().catch(() => { /* The still remains when autoplay is blocked. */ })
    else element.pause()
  }, [shouldPlay, source])
  return <div className="quote-motion" ref={container}>
    <div className="quote-preview">
      {(['light', 'dark'] as const).map(mode => <Image key={mode} className={`quote-${mode}`} src={`/work/design-system/card-${mode}.png`} width={2400} height={1680} alt={alt} sizes={sizes} unoptimized priority={priority} />)}
    </div>
    <video ref={video} src={source} loop muted playsInline preload="none" aria-label="Mainline walkthrough: the button sizes, tabs being switched, options being checked in a multi-select filter, and a tooltip appearing on hover" onPlaying={event => { event.currentTarget.dataset.playing = 'true' }} onEmptied={event => { delete event.currentTarget.dataset.playing }} onError={event => { delete event.currentTarget.dataset.playing }} />
  </div>
}

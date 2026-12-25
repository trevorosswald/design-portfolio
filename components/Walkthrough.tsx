'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { usePreviewPreferences } from './previewPreferences'

/**
 * A looping recording over its opening still, which is passed as children.
 * `source` is the start of the file name: the theme, and `-mobile` on phones, are added here.
 * It loads when first seen and plays only while it is on screen.
 */
export default function Walkthrough({ source, label, children }: { source: string; label: string; children: ReactNode }) {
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
  const file = loaded && !reducedMotion ? `${source}-${theme}${mobile ? '-mobile' : ''}.mp4` : undefined
  useEffect(() => {
    const element = video.current
    if (!element) return
    if (shouldPlay) void element.play().catch(() => { /* The still remains when autoplay is blocked. */ })
    else element.pause()
  }, [shouldPlay, file])
  return <div className="walkthrough" ref={container}>
    {children}
    <video ref={video} src={file} loop muted playsInline preload="none" aria-label={label}
      onPlaying={event => { event.currentTarget.dataset.playing = 'true' }}
      onEmptied={event => { delete event.currentTarget.dataset.playing }}
      onError={event => { delete event.currentTarget.dataset.playing }} />
  </div>
}

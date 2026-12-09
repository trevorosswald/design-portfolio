'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import ZellerMakePreview from './ZellerMakePreview'

function subscribe(notify: () => void) {
  const theme = window.matchMedia('(prefers-color-scheme: dark)')
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const mobile = window.matchMedia('(max-width: 700px)')
  const observer = new MutationObserver(notify)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  theme.addEventListener('change', notify)
  motion.addEventListener('change', notify)
  mobile.addEventListener('change', notify)
  return () => { observer.disconnect(); theme.removeEventListener('change', notify); motion.removeEventListener('change', notify); mobile.removeEventListener('change', notify) }
}
function snapshot() {
  const theme = document.documentElement.dataset.theme
  const dark = theme === 'dark' || (theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches)
  return `${dark ? 'dark' : 'light'}:${matchMedia('(prefers-reduced-motion: reduce)').matches}:${matchMedia('(max-width: 700px)').matches}`
}
export function usePreviewPreferences() {
  const value = useSyncExternalStore(subscribe, snapshot, () => 'light:true:false')
  return { theme: value.split(':')[0], reducedMotion: value.split(':')[1] === 'true', mobile: value.split(':')[2] === 'true' }
}

export default function ProjectMotionPreview({ paused, resumeFromGallery = false }: { paused: boolean; resumeFromGallery?: boolean }) {
  const container = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)
  const { theme, mobile } = usePreviewPreferences()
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
  const shouldPlay = visible && pageVisible && !paused
  const source = loaded && !paused ? `/work/zeller-make/canvas-${theme}-${mobile ? 'mobile' : 'demo'}.mp4` : undefined
  useEffect(() => {
    const element = video.current
    if (!element) return
    if (shouldPlay) void element.play().catch(() => { /* The poster remains available when autoplay is blocked. */ })
    else element.pause()
  }, [shouldPlay, source])
  return <div className="project-motion" ref={container}>
    <ZellerMakePreview variant="demo" />
    <video ref={video} src={source} loop muted playsInline preload="none" onLoadedMetadata={event => {
      if (!resumeFromGallery) return
      try {
        const saved = sessionStorage.getItem('zeller-preview-position')
        sessionStorage.removeItem('zeller-preview-position')
        const position = Number(saved)
        if (saved !== null && Number.isFinite(position) && position >= 0 && position < event.currentTarget.duration) event.currentTarget.currentTime = position
      } catch { /* A fresh visit starts at the beginning. */ }
    }} aria-label="Zeller Make walkthrough: silhouette, top-down shaping, collar, and color in 3D" onPlaying={event => { event.currentTarget.dataset.playing = 'true' }} onEmptied={event => { delete event.currentTarget.dataset.playing }} onError={event => { delete event.currentTarget.dataset.playing }} />
  </div>
}

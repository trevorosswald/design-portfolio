'use client'

import { useEffect, useRef } from 'react'
import { usePreviewPreferences } from './ProjectMotionPreview'

type ScreenVideoProps = {
  source: string
  poster: string
  label: string
}

export function SwordScreenVideo({ source, poster, label }: ScreenVideoProps) {
  const video = useRef<HTMLVideoElement>(null)
  const { reducedMotion } = usePreviewPreferences()

  // Clear a previous theme’s recording even when playback is paused.
  useEffect(() => {
    const player = video.current
    return () => {
      if (player?.hasAttribute('src')) {
        player.removeAttribute('src')
        player.load()
      }
    }
  }, [source])

  useEffect(() => {
    const player = video.current
    if (!player || reducedMotion) return

    let visible = false
    function syncPlayback() {
      if (!player) return
      if (visible && !document.hidden) {
        if (!player.hasAttribute('src')) player.src = source
        void player.play().catch(() => { /* Keep the poster if autoplay is blocked. */ })
      } else {
        player.pause()
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.15
      syncPlayback()
    }, { threshold: 0.15 })
    observer.observe(player)
    document.addEventListener('visibilitychange', syncPlayback)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', syncPlayback)
      player.pause()
    }
  }, [reducedMotion, source])

  return <video ref={video} muted loop playsInline preload="none" poster={poster}
    aria-label={label} />
}

export function SwordDuoPreview() {
  const { theme } = usePreviewPreferences()
  return <div className="sword-duo">
    <SwordScreenVideo source={`/work/the-sword/duo-${theme}.mp4`}
      poster={`/work/the-sword/duo-${theme}.webp`}
      label="Psalm 23 playing across the unfolded iPhone Duo, with each word highlighted as it is spoken" />
  </div>
}

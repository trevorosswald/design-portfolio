'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { usePreviewPreferences } from './ProjectMotionPreview'

type ScreenVideoProps = {
  source: string
  poster: string
  label: string
  paused?: boolean
}

export function SwordScreenVideo({ source, poster, label, paused = false }: ScreenVideoProps) {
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
    if (!player || reducedMotion || paused) return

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
  }, [reducedMotion, paused, source])

  return <video ref={video} muted loop playsInline preload="none" poster={poster}
    aria-label={label} />
}

export default function SwordPreview({ paused = false }: { paused?: boolean }) {
  const { theme } = usePreviewPreferences()
  return <div className="sword-phone"><SwordScreenVideo source={`/work/the-sword/oliver-${theme}.mp4`}
    poster={`/work/the-sword/poster-${theme}.webp`} paused={paused}
    label="The Sword on iPhone, highlighting the words of Psalm 23 during narration" /></div>
}

export function SwordBooksPreview() {
  const { theme } = usePreviewPreferences()
  return <div className="sword-phone">
    <Image src={`/work/the-sword/flows/${theme}-books.webp`} width={600} height={1304}
      unoptimized alt="Books drawer showing reading progress beside each book" />
  </div>
}

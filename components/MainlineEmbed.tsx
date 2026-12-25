'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { usePreviewPreferences } from './previewPreferences'

/** The Mainline site. To try unpublished examples, set this to a local docs server in .env.local. */
const origin = process.env.NEXT_PUBLIC_MAINLINE_ORIGIN ?? 'https://mainline-ui.vercel.app'

const subscribeNever = () => () => {}

type Props = { name: string; title: string; height: number }

/** One live Mainline example with its code, served by the Mainline site and themed to match this page. */
export default function MainlineEmbed({ name, title, height: initialHeight }: Props) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [height, setHeight] = useState(initialHeight)
  const { theme } = usePreviewPreferences()
  // The server cannot know the theme, so the frame waits for the browser rather than loading light first.
  const themeKnown = useSyncExternalStore(subscribeNever, () => true, () => false)
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== origin || event.source !== frame.current?.contentWindow) return
      const data = event.data as { type?: string; height?: number } | null
      if (data?.type === 'mainline-embed-height' && typeof data.height === 'number' && data.height > 0) setHeight(data.height)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])
  return <div className="system-live" style={{ minHeight: height }}>
    {themeKnown && <iframe ref={frame} src={`${origin}/embed/${name}?theme=${theme}`} title={title} height={height} loading="lazy" />}
  </div>
}

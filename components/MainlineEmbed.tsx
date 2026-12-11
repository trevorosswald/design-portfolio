'use client'

import { useEffect, useRef, useState } from 'react'
import { usePreviewPreferences } from './ProjectMotionPreview'

/** The Mainline site. In development the examples come from the local docs server. */
const origin = process.env.NODE_ENV === 'development' ? 'http://localhost:4200' : 'https://mainline-ui.vercel.app'

type Props = { name: string; title: string; height: number }

/** One live Mainline example with its code, served by the Mainline site and themed to match this page. */
export default function MainlineEmbed({ name, title, height: initialHeight }: Props) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [height, setHeight] = useState(initialHeight)
  const { theme } = usePreviewPreferences()
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== origin || event.source !== frame.current?.contentWindow) return
      const data = event.data as { type?: string; height?: number } | null
      if (data?.type === 'mainline-embed-height' && typeof data.height === 'number' && data.height > 0) setHeight(data.height)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])
  return <div className="system-live">
    <iframe ref={frame} src={`${origin}/embed/${name}?theme=${theme}`} title={title} height={height} loading="lazy" />
  </div>
}

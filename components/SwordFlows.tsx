'use client'

import { usePreviewPreferences } from './ProjectMotionPreview'
import { SwordScreenVideo } from './SwordPreview'

const previews = {
  progress: { poster: 'books', label: 'Marking John 8 as read updates progress in the Books drawer' },
  search: { poster: 'search', label: 'Typing “still waters” and opening the matching verse in Psalm 23' },
  offline: { poster: 'reader', label: 'Opening the chapter picker and downloading John' },
  moment: { poster: 'settings', label: 'Starting a guided prayer from Settings and adjusting the audio mix' },
} as const

export default function SwordFlow({ kind }: { kind: keyof typeof previews }) {
  const { theme } = usePreviewPreferences()
  const { poster, label } = previews[kind]
  const base = '/work/the-sword/flows/'

  return <div className="sword-phone">
    <SwordScreenVideo source={base + theme + '-' + kind + '.mp4'}
      poster={base + theme + '-' + poster + '.webp'} label={label} />
  </div>
}

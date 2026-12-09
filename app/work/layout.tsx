import type { ReactNode } from 'react'
import ScrollRail from '@/components/ScrollRail'

export default function WorkLayout({ children }: { children: ReactNode }) {
  return <>{children}<ScrollRail /></>
}

'use client'

import { useEffect, useState, type KeyboardEvent, type PointerEvent } from 'react'

const tickCount = 21

function scrollRange(element: Element) {
  return element.scrollHeight - element.clientHeight
}

export default function ScrollRail({ regionId }: { regionId?: string }) {
  function scrollElement() {
    return regionId ? document.getElementById(regionId)! : document.documentElement
  }

  const [percent, setPercent] = useState<number | null>(null)

  useEffect(() => {
    const element = regionId ? document.getElementById(regionId) : document.documentElement
    if (!element) return
    const scrollEvents = regionId ? element : window
    function sync() {
      const range = scrollRange(element!)
      setPercent(range > 0 ? Math.round(100 * Math.min(1, Math.max(0, element!.scrollTop / range))) : null)
    }
    const observer = new ResizeObserver(sync)
    observer.observe(element)
    observer.observe(regionId ? element.firstElementChild ?? element : document.body)
    scrollEvents.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    window.addEventListener('pageshow', sync)
    return () => {
      observer.disconnect()
      scrollEvents.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
      window.removeEventListener('pageshow', sync)
    }
  }, [regionId])

  function seek(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect()
    const progress = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height))
    const element = scrollElement()
    element.scrollTo({ top: progress * scrollRange(element), behavior: 'instant' })
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const element = scrollElement()
    const y = element.scrollTop
    const targets: Record<string, number> = {
      ArrowUp: y - 40, ArrowDown: y + 40,
      PageUp: y - element.clientHeight, PageDown: y + element.clientHeight,
      Home: 0, End: scrollRange(element),
    }
    if (event.key in targets) {
      event.preventDefault()
      element.scrollTo({ top: targets[event.key], behavior: 'instant' })
    }
  }

  if (percent === null) return null
  const active = Math.round(percent * (tickCount - 1) / 100)
  return <div className="scroll-rail" role="scrollbar" aria-label={regionId ? 'Case study scroll position' : 'Page scroll position'}
    aria-controls={regionId ?? 'portfolio-document'} aria-orientation="vertical" aria-valuemin={0}
    aria-valuemax={100} aria-valuenow={percent} aria-valuetext={percent + '%'} tabIndex={0}
    onKeyDown={onKeyDown}
    onPointerDown={event => {
      if (event.button !== 0 || !event.isPrimary) return
      event.currentTarget.setPointerCapture(event.pointerId)
      seek(event)
    }}
    onPointerMove={event => {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) seek(event)
    }}>
    {Array.from({ length: tickCount }, (_, index) => (
      <span key={index} aria-hidden="true" data-distance={Math.min(3, Math.abs(index - active))} />
    ))}
  </div>
}

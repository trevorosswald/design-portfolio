'use client'

import { useEffect, useState, type KeyboardEvent, type PointerEvent } from 'react'

const tickCount = 21

function scrollRange() {
  const page = document.documentElement
  return page.scrollHeight - page.clientHeight
}

function scrollTo(top: number) {
  window.scrollTo({ top, behavior: 'instant' })
}

/** A quiet scrollbar for case studies: 21 ticks that can be dragged or moved with the keyboard. */
export default function ScrollRail() {
  const [percent, setPercent] = useState<number | null>(null)

  useEffect(() => {
    function sync() {
      const range = scrollRange()
      setPercent(range > 0 ? Math.round(100 * Math.min(1, Math.max(0, window.scrollY / range))) : null)
    }
    const observer = new ResizeObserver(sync)
    observer.observe(document.documentElement)
    observer.observe(document.body)
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    window.addEventListener('pageshow', sync)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
      window.removeEventListener('pageshow', sync)
    }
  }, [])

  function seek(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect()
    scrollTo(scrollRange() * Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height)))
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const y = window.scrollY
    const page = document.documentElement.clientHeight
    const targets: Record<string, number> = {
      ArrowUp: y - 40, ArrowDown: y + 40,
      PageUp: y - page, PageDown: y + page,
      Home: 0, End: scrollRange(),
    }
    if (event.key in targets) {
      event.preventDefault()
      scrollTo(targets[event.key])
    }
  }

  if (percent === null) return null
  const active = Math.round(percent * (tickCount - 1) / 100)
  return <div className="scroll-rail" role="scrollbar" aria-label="Page scroll position"
    aria-controls="portfolio-document" aria-orientation="vertical" aria-valuemin={0}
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

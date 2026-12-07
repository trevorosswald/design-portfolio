'use client'

import { prepareAudio, playInterfaceSound } from './interfaceSound'
import Image from 'next/image'
import { useRef, useState } from 'react'

export default function ProfilePortrait() {
  const trigger = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [closing, setClosing] = useState(false)
  const closeStarted = useRef(false)
  function closePortrait() {
    if (!dialog.current?.open || closeStarted.current) return
    closeStarted.current = true
    playInterfaceSound('close')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) dialog.current?.close()
    else setClosing(true)
  }
  return <>
    <button ref={trigger} type="button" className="identity" aria-label="Enlarge Trevor’s portrait" onPointerDown={prepareAudio} onClick={() => { closeStarted.current = false; setClosing(false); playInterfaceSound('open'); dialog.current?.showModal() }}>
      <Image src="/profile_pic.jpeg" width={36} height={36} sizes="36px" alt="Trevor Osswald" priority />
    </button>
    <dialog ref={dialog} className="work-lightbox portrait-lightbox" data-closing={closing} onClose={() => trigger.current?.focus({ preventScroll: true })} onCancel={event => { event.preventDefault(); closePortrait() }} aria-label="Portrait of Trevor Osswald" onClick={event => { if (event.target === event.currentTarget) closePortrait() }}>
      <button type="button" aria-label="Close portrait" onClick={closePortrait} className="portrait-orbit" onAnimationEnd={event => { if (event.target === event.currentTarget && closing) dialog.current?.close() }}>
        <Image src="/profile_pic.jpeg" width={960} height={960} sizes="(max-width: 600px) 80vw, 480px" alt="Black and white portrait of Trevor Osswald" />

      </button>

    </dialog>
  </>
}

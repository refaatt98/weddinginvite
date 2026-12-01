import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { wedding } from '../data/wedding'
import { formatDate } from '../lib/format'
import { Rose } from './Ornaments'

const envelopeArtwork = '/champagne-envelope.webp'

export default function EnvelopeIntro({ onOpen }: { onOpen: () => void }) {
  const [opening, setOpening] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const element = dialog.current
    if (!element) return

    element.showModal()
    return () => element.close()
  }, [])

  return createPortal(
    <dialog
      ref={dialog}
      aria-labelledby="invitation-intro-title"
      className="invitation-intro garden-background"
      data-opening={opening}
      onCancel={(event) => {
        event.preventDefault()
        setOpening(true)
      }}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && opening) onOpen()
      }}
    >
      <div className="invitation-intro-content">
        <h1 id="invitation-intro-title" className="invitation-intro-title font-display text-[1.8rem] sm:text-[2.15rem]">
          دعوة زفاف
        </h1>

        <button
          type="button"
          autoFocus
          aria-label="افتح دعوة الزفاف"
          aria-disabled={opening}
          className="invitation-open"
          onClick={() => setOpening(true)}
        >
          <span className="invitation-envelope" aria-hidden="true">
            <span className="envelope-stage">
              <span className="envelope-back" />
              <span className="envelope-letter">
                <Rose className="mx-auto size-7 text-rose-deep" />
                <span className="font-display text-2xl text-ink sm:text-4xl">
                  {wedding.groom.name} و{wedding.bride.name}
                </span>
                <span className="font-serif text-sm text-cocoa">{formatDate(wedding.date)}</span>
              </span>
              <span className="envelope-pocket" />
              <img className="envelope-flap" src={envelopeArtwork} alt="" draggable={false} />
              <img className="envelope-art" src={envelopeArtwork} alt="" draggable={false} />
              <img className="envelope-seal" src={envelopeArtwork} alt="" draggable={false} />
            </span>
          </span>
          <span className="invitation-open-label">
            <span className="font-serif text-xl">اضغط للفتح</span>
            <span lang="en" className="font-latin text-base italic">Tap to open</span>
          </span>
        </button>
      </div>
    </dialog>,
    document.body,
  )
}

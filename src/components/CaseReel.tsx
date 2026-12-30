'use client'

import { useRef } from 'react'
import type { ReelFrame } from './work-data'

/**
 * A horizontal strip of screenshots for a case-study page.
 * Scrolls natively (touch, trackpad, keyboard); the buttons move one frame at a time.
 */
export default function CaseReel({ frames, title }: { frames: ReelFrame[]; title: string }) {
  const trackRef = useRef<HTMLDivElement | null>(null)

  const step = (dir: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    const first = track.querySelector('figure')
    const amount = first ? first.getBoundingClientRect().width + 22 : track.clientWidth * 0.8
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollBy({ left: dir * amount, behavior: reduce ? 'auto' : 'smooth' })
  }

  const single = frames.length === 1

  return (
    <div className={`cs-reel${single ? ' cs-reel--single' : ''}`}>
      <div
        className="cs-reel-track"
        ref={trackRef}
        tabIndex={single ? undefined : 0}
        role="group"
        aria-label={`Screens from the ${title} build`}
      >
        {frames.map((f, i) => (
          <figure key={f.src}>
            <div className="cs-reel-shot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.src} alt={f.alt} width={f.w} height={f.h} loading="lazy" decoding="async" />
            </div>
            <figcaption>
              <span className="n">{String(i + 1).padStart(2, '0')}</span> {f.caption}
            </figcaption>
          </figure>
        ))}
      </div>
      {!single && (
        <div className="cs-reel-nav">
          <button type="button" onClick={() => step(-1)} aria-label="Previous screen">←</button>
          <button type="button" onClick={() => step(1)} aria-label="Next screen">→</button>
        </div>
      )}
    </div>
  )
}

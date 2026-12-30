'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import type { CaseStudy } from './work-data'

type Props = {
  study: CaseStudy
  featured?: boolean
  long?: boolean
}

/**
 * One project card, drawn as a small browser window.
 *
 * - Tilt + spotlight follow the cursor (mouse only, never under reduced motion).
 * - If the study has a tall `scroll` capture, the card scrolls through it on
 *   hover, or when the hint button is pressed on touch screens.
 * - The whole card links to the case study through a stretched link on the
 *   title; "Visit live" sits above it as a separate link.
 */
export default function WorkCard({ study, featured = false, long = false }: Props) {
  const cardRef = useRef<HTMLElement | null>(null)
  const shotRef = useRef<HTMLDivElement | null>(null)
  const stripRef = useRef<HTMLImageElement | null>(null)
  const [playing, setPlaying] = useState(false)

  // Tilt + spotlight
  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    const max = featured ? 2.2 : 5
    let frame = 0

    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width
        const py = (e.clientY - r.top) / r.height
        el.style.setProperty('--ry', `${((px - 0.5) * max).toFixed(2)}deg`)
        el.style.setProperty('--rx', `${((0.5 - py) * max).toFixed(2)}deg`)
        el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
        el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
      })
    }
    const onLeave = () => {
      cancelAnimationFrame(frame)
      el.style.setProperty('--ry', '0deg')
      el.style.setProperty('--rx', '0deg')
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [featured])

  // Scroll preview: measure how far the tall capture can travel.
  useEffect(() => {
    const shot = shotRef.current
    const strip = stripRef.current
    if (!shot || !strip) return

    const measure = () => {
      const travel = Math.max(0, strip.offsetHeight - shot.clientHeight)
      shot.style.setProperty('--pan', `${-travel}px`)
      // Constant reading speed, whatever the size of the card.
      const seconds = Math.min(20, Math.max(6, travel / 170))
      shot.style.setProperty('--pan-dur', `${seconds.toFixed(1)}s`)
    }

    measure()
    strip.addEventListener('load', measure)
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    ro?.observe(shot)
    return () => {
      strip.removeEventListener('load', measure)
      ro?.disconnect()
    }
  }, [study.scroll])

  const href = `/work/${study.slug}`
  const hasScroll = Boolean(study.scroll)

  const chrome = (
    <div className="work-chrome" aria-hidden="true">
      <i></i><i></i><i></i>
      <span className="work-url">{study.domain}</span>
      <span className="work-live">Live</span>
    </div>
  )

  const shot = (
    <div
      ref={shotRef}
      className={['work-shot', hasScroll ? 'work-shot--scroll' : '', playing ? 'is-playing' : ''].filter(Boolean).join(' ')}
    >
      {study.badge && <span className="work-badge">{study.badge}</span>}
      {hasScroll ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={stripRef}
            src={study.scroll}
            alt={`${study.title} site, captured top to bottom`}
            loading="lazy"
            decoding="async"
          />
          <button
            type="button"
            className="work-hint"
            aria-pressed={playing}
            onClick={() => setPlaying((p) => !p)}
          >
            <span className="work-hint-hover">Hover to scroll the site</span>
            <span className="work-hint-tap">{playing ? 'Back to top' : 'Tap to scroll the site'}</span>
          </button>
        </>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={study.image} alt={`${study.title} home page`} loading="lazy" decoding="async" />
      )}
    </div>
  )

  const links = (
    <div className="work-links">
      <span className="work-link">View case study <span className="arrow">→</span></span>
      {study.liveUrl && (
        <a className="work-ext" href={study.liveUrl} target="_blank" rel="noopener noreferrer">
          Visit live <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  )

  const row = (
    <div className="work-row">
      {study.chips.map((c) => (
        <span key={c} className="work-chip">{c}</span>
      ))}
    </div>
  )

  if (featured) {
    return (
      <article ref={cardRef} className="work-card work-card--featured">
        <div className="work-spot" aria-hidden="true"></div>
        <div className="work-frame">
          {chrome}
          {shot}
        </div>
        <div className="work-body">
          <span className="work-flag">★ Flagship</span>
          {row}
          <h3><Link className="work-title" href={href}>{study.title}</Link></h3>
          <p>{study.blurb}</p>
          {study.stats && (
            <dl className="work-stats">
              {study.stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.n}</dd>
                </div>
              ))}
            </dl>
          )}
          {links}
        </div>
      </article>
    )
  }

  return (
    <article ref={cardRef} className="work-card">
      <div className="work-spot" aria-hidden="true"></div>
      {chrome}
      {shot}
      <div className="work-body">
        {row}
        <h3><Link className="work-title" href={href}>{study.title}</Link></h3>
        <div className="work-result">{study.result}</div>
        <p>{long ? study.blurbLong : study.blurb}</p>
        {links}
      </div>
    </article>
  )
}

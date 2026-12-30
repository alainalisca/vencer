'use client'

import { useEffect, useRef } from 'react'
type Cell = { to: number; prefix?: string; suffix?: string; label: string }

const CELLS: Cell[] = [
  { to: 100, suffix: '%', label: 'Client-owned code' },
  { to: 2, label: 'App stores shipped to' },
  { to: 1, prefix: '<', label: 'Business-day reply' },
]

/**
 * A thin band of three figures. The server renders the final values; on the
 * client they count up once, the first time the band scrolls into view.
 */
export default function ProofStrip() {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    const nums = Array.from(root.querySelectorAll<HTMLElement>('[data-to]'))
    let frame = 0

    const run = () => {
      const start = performance.now()
      const dur = 1100
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / dur)
        const eased = 1 - Math.pow(1 - t, 3)
        nums.forEach((el) => {
          const to = Number(el.dataset.to)
          el.textContent = String(Math.round(to * eased))
        })
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect()
          run()
        }
      },
      { threshold: 0.6 }
    )
    io.observe(root)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="proof-strip" ref={ref}>
      <div className="container-vc proof-row">
        {CELLS.map((c) => (
          <div key={c.label} className="proof-cell">
            <div className="proof-num">
              {c.prefix}<span data-to={c.to}>{c.to}</span>{c.suffix}
            </div>
            <div className="proof-label">{c.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

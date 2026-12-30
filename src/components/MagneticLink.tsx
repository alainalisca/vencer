'use client'

import Link from 'next/link'
import { useEffect, useRef, type ReactNode } from 'react'

/**
 * A link that leans a few pixels toward the cursor. Use it once per page,
 * on the primary action. Mouse only; does nothing under reduced motion.
 */
export default function MagneticLink({
  href,
  className,
  children,
  strength = 0.28,
}: {
  href: string
  className?: string
  children: ReactNode
  strength?: number
}) {
  const ref = useRef<HTMLAnchorElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    const reach = 70 // px around the button where the pull starts
    let frame = 0

    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const cx = r.left + r.width / 2
        const cy = r.top + r.height / 2
        const inside =
          e.clientX > r.left - reach && e.clientX < r.right + reach &&
          e.clientY > r.top - reach && e.clientY < r.bottom + reach
        if (!inside) {
          el.style.transform = ''
          return
        }
        const dx = Math.max(-10, Math.min(10, (e.clientX - cx) * strength))
        const dy = Math.max(-8, Math.min(8, (e.clientY - cy) * strength))
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`
      })
    }
    const reset = () => { el.style.transform = '' }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('blur', reset)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('blur', reset)
    }
  }, [strength])

  return (
    <Link ref={ref} href={href} className={className}>
      {children}
    </Link>
  )
}

'use client'

import { useEffect, useRef } from 'react'

type Props = {
  className?: string
  /** 0–1-ish multiplier for particle density (inner headers use less). */
  density?: number
}

/**
 * Lightweight animated background: a slow teal particle drift along a flow
 * field, with faint connecting lines (a quiet "network" that signals the
 * engineering without reading as a gimmick). Transparent — it layers over the
 * section's own dark background. Respects prefers-reduced-motion and pauses
 * when offscreen or when the tab is hidden.
 */
export default function HeroCanvas({ className, density = 1 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const parent = canvas.parentElement
    if (!parent) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const TEAL = '45, 212, 191'
    let w = 0
    let h = 0
    let particles: { x: number; y: number }[] = []
    let raf = 0
    let running = false

    const resize = () => {
      w = parent.clientWidth
      h = parent.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(w * dpr))
      canvas.height = Math.max(1, Math.floor(h * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const base = Math.round(((w * h) / 20000) * density)
      const count = Math.max(22, Math.min(base, 90))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
      }))
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      const time = t * 0.00006

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const d2 = dx * dx + dy * dy
          if (d2 < 130 * 130) {
            const a = (1 - Math.sqrt(d2) / 130) * 0.14
            ctx.strokeStyle = `rgba(${TEAL}, ${a})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()
          }
        }
      }

      for (const p of particles) {
        const angle =
          (Math.sin(p.x * 0.0016 + time) + Math.cos(p.y * 0.0016 - time * 0.8)) * Math.PI
        p.x += Math.cos(angle) * 0.35
        p.y += Math.sin(angle) * 0.35
        if (p.x < -10) p.x = w + 10
        else if (p.x > w + 10) p.x = -10
        if (p.y < -10) p.y = h + 10
        else if (p.y > h + 10) p.y = -10
        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.4, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${TEAL}, 0.55)`
        ctx.fill()
      }
    }

    const loop = (t: number) => {
      if (!running) return
      draw(t)
      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      if (running || reduce) return
      running = true
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(parent)

    if (reduce) {
      draw(0)
      return () => ro.disconnect()
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) start()
        else stop()
      },
      { threshold: 0 }
    )
    io.observe(parent)

    const onVis = () => {
      if (document.hidden) stop()
      else start()
    }
    document.addEventListener('visibilitychange', onVis)
    start()

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [density])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}

'use client'
import { useEffect, useRef, useState } from 'react'

export default function CountUp({
  end,
  start = 0,
  pad = 0,
  prefix = '',
  suffix = '',
  duration = 1800,
}: {
  end: number
  /** Value the count starts from, e.g. 2000 for a year. */
  start?: number
  /** Minimum number of digits, e.g. 2 shows 07. */
  pad?: number
  prefix?: string
  suffix?: string
  duration?: number
}) {
  const [count, setCount] = useState(start)
  const spanRef = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const node = spanRef.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frame = requestAnimationFrame(() => setCount(end))
      return () => cancelAnimationFrame(frame)
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return
        started.current = true
        observer.disconnect()
        const t0 = performance.now()
        const step = (now: number) => {
          const p = Math.min((now - t0) / duration, 1)
          const ease = 1 - Math.pow(1 - p, 3)
          setCount(Math.round(start + ease * (end - start)))
          if (p < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      },
      { threshold: 0.5 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [end, start, duration])

  return (
    <span ref={spanRef}>
      {prefix}{String(count).padStart(pad, '0')}{suffix}
    </span>
  )
}

import { useEffect, useRef, useState } from 'react'

function formatStat(raw: string, current: number) {
  const match = raw.match(/^([^\d]*)([\d,]+)(.*)$/)
  if (!match) return raw
  const [, prefix, digits, suffix] = match
  const hasComma = digits.includes(',')
  const rounded = Math.round(current)
  const formatted = hasComma ? rounded.toLocaleString('en-GB') : String(rounded)
  return `${prefix}${formatted}${suffix}`
}

export function CountUpNumber({ value, startFrom }: { value: string; startFrom?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const match = value.match(/^([^\d]*)([\d,]+)(.*)$/)
    if (!match) return

    const target = Number(match[2].replaceAll(',', ''))
    const from = startFrom ?? (target >= 1900 && target <= 2100 ? target - 28 : 0)

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || !('IntersectionObserver' in window)) {
      setDisplay(value)
      return
    }

    let rafId = 0
    let started = false

    const startAnimation = () => {
      if (started) return
      started = true
      cancelAnimationFrame(rafId)
      const duration = 900
      const startTime = performance.now()

      const tick = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration)
        const eased = 1 - (1 - progress) ** 3
        const current = from + (target - from) * eased
        setDisplay(progress < 1 ? formatStat(value, current) : value)
        if (progress < 1) {
          rafId = requestAnimationFrame(tick)
        }
      }

      setDisplay(formatStat(value, from))
      rafId = requestAnimationFrame(tick)
    }

    // Start from the low value and let the observer's first callback begin the
    // count if the number is already on screen, rather than measuring it here
    // and forcing a layout of the whole page during load
    setDisplay(formatStat(value, from))

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (entry.intersectionRatio >= 0.2 || entry.intersectionRect.height >= 16) {
              startAnimation()
            }
          } else if (started) {
            started = false
            cancelAnimationFrame(rafId)
            setDisplay(formatStat(value, from))
          }
        }
      },
      { threshold: [0, 0.2] },
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(rafId)
    }
  }, [value, startFrom])

  return <span ref={ref}>{display}</span>
}

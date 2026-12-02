import { useEffect, type RefObject } from 'react'

/**
 * Reveal `[data-reveal]` elements whenever they enter the viewport from either
 * scroll direction, resetting silently off-screen so scrolling back up replays motion.
 */
export function useScrollReveal(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = containerRef.current
    if (!root) return

    const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (targets.length === 0) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || !('IntersectionObserver' in window)) {
      for (const el of targets) {
        el.dataset.revealState = 'visible'
      }
      return
    }

    const revealThreshold = window.innerHeight * 0.96
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const target = entry.target as HTMLElement
          if (entry.isIntersecting) {
            if (
              target.dataset.revealState !== 'visible' &&
              (entry.intersectionRatio >= 0.06 || entry.intersectionRect.height >= 24)
            ) {
              target.dataset.revealState = 'visible'
            }
          } else if (target.dataset.revealState !== 'hidden') {
            target.dataset.revealFrom = entry.boundingClientRect.top < 0 ? 'top' : 'bottom'
            target.dataset.revealState = 'hidden'
          }
        }
      },
      { threshold: [0, 0.06], rootMargin: '0px' },
    )

    for (const el of targets) {
      const { top, bottom } = el.getBoundingClientRect()
      if (bottom <= 0) {
        el.dataset.revealFrom = 'top'
        el.dataset.revealState = 'hidden'
      } else if (top < revealThreshold) {
        el.dataset.revealFrom = 'bottom'
        el.dataset.revealState = 'visible'
      } else {
        el.dataset.revealFrom = 'bottom'
        el.dataset.revealState = 'hidden'
      }
      observer.observe(el)
    }

    return () => observer.disconnect()
  }, [containerRef])
}

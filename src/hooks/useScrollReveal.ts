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

    // No getBoundingClientRect here: measuring every target on mount forces a
    // layout of the whole page, including sections that content-visibility
    // would otherwise skip. The observer's first callback sets each target's
    // starting state instead; until then targets keep their default (visible)
    // styles, which is harmless because they are off-screen.
    for (const el of targets) {
      el.dataset.revealFrom = 'bottom'
      observer.observe(el)
    }

    return () => observer.disconnect()
  }, [containerRef])
}

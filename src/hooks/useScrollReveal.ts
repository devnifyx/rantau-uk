import { useEffect, type RefObject } from 'react'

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
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement
            target.dataset.revealState = 'visible'
            observer.unobserve(target)
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' },
    )

    for (const el of targets) {
      const { top } = el.getBoundingClientRect()
      if (top < revealThreshold) {
        el.dataset.revealState = 'visible'
      } else {
        el.dataset.revealState = 'hidden'
        observer.observe(el)
      }
    }

    return () => observer.disconnect()
  }, [containerRef])
}

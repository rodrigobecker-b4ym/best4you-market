'use client'

import { useEffect, useRef } from 'react'

export function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold }
    )

    // Observe the element itself and all children with reveal class
    const targets = el.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
    if (targets.length === 0) {
      // If no children, observe the element itself
      el.classList.add('reveal')
      observer.observe(el)
    } else {
      targets.forEach((t) => observer.observe(t))
    }

    return () => observer.disconnect()
  }, [threshold])

  return ref
}

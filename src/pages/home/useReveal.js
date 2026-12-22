import { useEffect } from 'react'
import './animations.css'

// Fades in every [data-reveal] element inside `ref` the first time it
// scrolls into view. Pass `deps` (e.g. [language]) to look again for new
// elements after a re-render.
export function useReveal(ref, deps = []) {
  useEffect(() => {
    const root = ref.current
    if (!root) return

    const elements = root.querySelectorAll('[data-reveal]:not([data-visible])')

    if (!('IntersectionObserver' in window)) {
      elements.forEach(el => { el.dataset.visible = 'true' })
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.dataset.visible = 'true'
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 }
    )

    elements.forEach(el => observer.observe(el))
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

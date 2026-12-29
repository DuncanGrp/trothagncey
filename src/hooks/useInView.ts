import { useEffect, useRef, useState } from 'react'

/**
 * Returns a ref and whether the element has entered the viewport.
 * Fires once — the observer disconnects after the first intersection.
 */
export function useInView<T extends Element>(
  rootMargin = '0px 0px -10% 0px',
  threshold = 0.12,
) {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin, threshold },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [rootMargin, threshold])

  return { ref, inView }
}

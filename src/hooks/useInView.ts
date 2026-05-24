import { useEffect, useRef, useState } from 'react'

/**
 * Lightweight intersection-observer hook.
 * Returns [ref, inView] — `inView` is true while any portion of the element is on screen.
 * Used to gate expensive animation loops so off-screen sections don't burn CPU.
 */
export function useInView<T extends Element>(rootMargin = '0px'): [React.RefObject<T>, boolean] {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin, threshold: 0 },
    )
    obs.observe(node)
    return () => obs.disconnect()
  }, [rootMargin])

  return [ref, inView]
}

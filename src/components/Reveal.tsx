import {
  createElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from 'react'
import { useReducedMotion } from '@/lib/useReducedMotion'

interface RevealProps {
  children: ReactNode
  /** Stagger index; capped so long lists never wait on a queue. */
  index?: number
  as?: ElementType
  className?: string
  style?: CSSProperties
}

const STAGGER_MS = 55
const MAX_STEPS = 6

/** Arrival motion only: one fade-and-rise per element, never repeated. */
export function Reveal({
  children,
  index = 0,
  as: Tag = 'div',
  className = '',
  style,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)
  const reduced = useReducedMotion()
  const [shown, setShown] = useState(false)

  useEffect(() => {
    if (reduced || shown) return
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [reduced, shown])

  const delay = Math.min(index, MAX_STEPS) * STAGGER_MS

  return createElement(
    Tag,
    {
      ref,
      className: `reveal${shown || reduced ? ' is-in' : ''}${className ? ` ${className}` : ''}`,
      style: { ...style, '--reveal-delay': `${delay}ms` } as CSSProperties,
    },
    children,
  )
}

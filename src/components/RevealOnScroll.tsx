import { useSyncExternalStore, type ReactNode } from 'react'
import type { Variants } from 'motion/react'
import * as m from 'motion/react-m'

const mobileQuery = '(max-width: 767px)'
const reducedQuery = '(prefers-reduced-motion: reduce)'
const viewport = { once: true, amount: 0.12 } as const
const pageViewport = { once: true, amount: 'some' } as const

function subscribe(callback: () => void) {
  const queries = [
    window.matchMedia(mobileQuery),
    window.matchMedia(reducedQuery),
  ]
  queries.forEach((query) => query.addEventListener('change', callback))
  return () =>
    queries.forEach((query) => query.removeEventListener('change', callback))
}

function getMotionSettings() {
  if (window.matchMedia(reducedQuery).matches) return 'reduced'
  return window.matchMedia(mobileQuery).matches ? 'mobile' : 'desktop'
}

function useEntrance() {
  const motion = useSyncExternalStore(
    subscribe,
    getMotionSettings,
    () => 'reduced',
  )
  const mobile = motion === 'mobile'
  const variants: Variants = {
    reveal: (delay: number = 0) => ({
      opacity: [0.84, 1],
      y: [mobile ? 10 : 18, 0],
      transition: {
        delay,
        duration: mobile ? 0.4 : 0.55,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
    page: { opacity: [0.97, 1], transition: { duration: 0.4 } },
  }
  return { variants, reduced: motion === 'reduced', mobile }
}

export function Reveal({
  children,
  className,
  page = false,
}: {
  children: ReactNode
  className?: string
  page?: boolean
}) {
  const { variants, reduced } = useEntrance()
  return (
    <m.div
      className={className}
      initial={false}
      variants={variants}
      whileInView={reduced ? undefined : page ? 'page' : 'reveal'}
      viewport={page ? pageViewport : viewport}
    >
      {children}
    </m.div>
  )
}

export function StaggerList({
  items,
  className,
}: {
  items: { key: string; content: ReactNode }[]
  className: string
}) {
  const { variants, reduced, mobile } = useEntrance()
  return (
    <ul className={className}>
      {items.map(({ key, content }, index) => (
        <m.li
          key={key}
          initial={false}
          variants={variants}
          viewport={viewport}
          whileInView={reduced ? undefined : 'reveal'}
          custom={(index % 3) * (mobile ? 0.025 : 0.055)}
        >
          {content}
        </m.li>
      ))}
    </ul>
  )
}

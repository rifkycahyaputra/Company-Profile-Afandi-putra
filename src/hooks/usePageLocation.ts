import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { getSeo } from '../utils/seo'

export function usePageLocation() {
  const { pathname } = useLocation()
  const previous = useRef(pathname)

  useEffect(() => {
    const seo = getSeo(pathname)
    document.title = seo.title
    const values = {
      description: seo.description,
      'og:title': seo.title,
      'og:description': seo.description,
      'og:url': seo.canonical ?? '',
      'og:image': seo.image,
      'og:image:alt': seo.imageAlt,
      robots: seo.indexable ? 'index, follow' : 'noindex, follow',
    }
    for (const [key, value] of Object.entries(values)) {
      document
        .querySelector(`meta[name="${key}"], meta[property="${key}"]`)
        ?.setAttribute('content', value)
    }
    const canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    )
    if (seo.canonical) {
      const link = canonical ?? document.createElement('link')
      link.rel = 'canonical'
      link.href = seo.canonical
      if (!canonical) document.head.append(link)
    } else {
      canonical?.remove()
    }
    if (previous.current !== pathname) {
      window.scrollTo(0, 0)
      document.getElementById('main')?.focus({ preventScroll: true })
      previous.current = pathname
    }
  }, [pathname])
}

import { company } from '../config/company'
import { notFound, pages } from '../data/site'

export const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': new URL('/#organization', company.siteUrl).href,
  name: company.name,
  url: new URL('/', company.siteUrl).href,
  logo: new URL(company.logo, company.siteUrl).href,
}

export function getSeo(path: string) {
  const normalized = path.replace(/\/+$/, '') || '/'
  const page = pages.find((item) => item.path === normalized)
  const current = page ?? notFound
  return {
    title: `${current.title} | ${company.name}`,
    description: current.description,
    canonical: page
      ? new URL(page.path === '/' ? '/' : page.path + '/', company.siteUrl).href
      : null,
    image: new URL('/images/architecture.jpg', company.siteUrl).href,
  }
}

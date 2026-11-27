import { demoPortfolioEnabled } from '../config/portfolio'
import { projectPath, projects } from '../data/projects'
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
  const project = projects.find(
    (item) => projectPath(item) === normalized + '/',
  )
  const current = page ?? notFound
  const canonicalPath = project
    ? projectPath(project)
    : page && (page.path === '/' ? '/' : page.path + '/')
  const previewListing =
    demoPortfolioEnabled && (normalized === '/' || normalized === '/portofolio')
  return {
    title: `${project ? project.title + (project.isDemo ? ' · Contoh Konsep' : '') : current.title} | ${company.name}`,
    description: project
      ? (project.isDemo ? 'Contoh konsep. ' : '') + project.description
      : current.description,
    canonical:
      canonicalPath && !project?.isDemo
        ? new URL(canonicalPath, company.siteUrl).href
        : null,
    indexable: Boolean(canonicalPath && !project?.isDemo && !previewListing),
    image: new URL(
      project?.coverImage.src ?? '/images/architecture.jpg',
      company.siteUrl,
    ).href,
    imageAlt: project?.coverImage.alt ?? 'Ilustrasi arsitektur hunian tropis',
  }
}

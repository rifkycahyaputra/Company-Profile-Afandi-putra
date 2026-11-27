import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Reveal, StaggerList } from './RevealOnScroll'
import { Photo } from './Sections'

export function EditorialHero({
  label,
  title,
  children,
  photo,
}: {
  label: string
  title: string
  children: ReactNode
  photo?: 'architecture' | 'interior'
}) {
  return (
    <header className="page-intro editorial-hero">
      <div className="wrap">
        <nav className="breadcrumbs" aria-label="Jejak halaman">
          <ol>
            <li>
              <Link to="/">Beranda</Link>
            </li>
            <li aria-current="page">{label}</li>
          </ol>
        </nav>
        <div className={photo ? 'split' : undefined}>
          <Reveal>
            <h1>{title}</h1>
            <p className="lede">{children}</p>
          </Reveal>
          {photo && (
            <Reveal>
              <Photo interior={photo === 'interior'} />
            </Reveal>
          )}
        </div>
      </div>
    </header>
  )
}

export function EditorialSection({
  title,
  children,
  intro,
  muted,
}: {
  title: string
  children: ReactNode
  intro?: string
  muted?: boolean
}) {
  return (
    <section
      className={
        muted ? 'section editorial-section muted' : 'section editorial-section'
      }
    >
      <div className="wrap">
        <Reveal>
          <h2>{title}</h2>
          {intro && <p className="lede">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

export function EditorialList({ entries }: { entries: string[][] }) {
  return (
    <StaggerList
      className="principles editorial-list"
      items={entries.map(([title, description]) => ({
        key: title,
        content: (
          <>
            <h3>{title}</h3>
            {description && <p>{description}</p>}
          </>
        ),
      }))}
    />
  )
}

export function Timeline({ steps }: { steps: string[][] }) {
  return (
    <Reveal>
      <ol className="project-timeline">
        {steps.map(([title, description]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </Reveal>
  )
}

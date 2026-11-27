import { useState } from 'react'
import { Link } from 'react-router-dom'
import { projectCategories } from '../data/projects'
import type { Project, ProjectCategory } from '../types/project'
import ProjectDetail, { PortfolioImage } from './ProjectDetail'
import { Reveal } from './RevealOnScroll'

const pageSize = 6

function ProjectCard({ project }: { project: Project }) {
  const details = [project.location, project.status, project.year].filter(
    Boolean,
  )
  return (
    <Reveal>
      <article className="project-card" id={project.slug}>
        <div className="project-cover">
          <PortfolioImage image={project.coverImage} />
        </div>
        <p className="eyebrow">{project.category}</p>
        <h3>{project.title}</h3>
        {details.length > 0 && (
          <p className="project-meta">{details.join(' · ')}</p>
        )}
        <p>{project.description}</p>
        {project.scopeOfWork?.length ||
        project.concept ||
        project.gallery?.length ? (
          <ProjectDetail project={project} />
        ) : null}
      </article>
    </Reveal>
  )
}

export default function PortfolioGallery({
  projects,
}: {
  projects: readonly Project[]
}) {
  const [category, setCategory] = useState<ProjectCategory | null>(null)
  const [limit, setLimit] = useState(pageSize)
  const filtered = category
    ? projects.filter((project) => project.category === category)
    : projects
  const featured = filtered.filter((project) => project.featured)
  const regular = filtered.filter((project) => !project.featured)
  // One shared budget keeps the mobile gallery short even with many featured projects.
  const visibleFeatured = featured.slice(0, limit)
  const visibleRegular = regular.slice(
    0,
    Math.max(0, limit - visibleFeatured.length),
  )

  return (
    <section className="section editorial-section">
      <div className="wrap">
        <Reveal>
          <h2>Jelajahi proyek</h2>
        </Reveal>
        <div
          className="project-filters"
          role="group"
          aria-label="Filter kategori proyek"
        >
          {[null, ...projectCategories].map((item) => (
            <button
              key={item ?? 'all'}
              type="button"
              aria-pressed={category === item}
              onClick={() => {
                setCategory(item)
                setLimit(pageSize)
              }}
            >
              {item ?? 'Semua Proyek'}
            </button>
          ))}
        </div>
        <p className="project-count" role="status">
          {projects.length > 0
            ? `${Math.min(limit, filtered.length)} dari ${filtered.length} proyek ditampilkan.`
            : 'Dokumentasi proyek belum tersedia.'}
        </p>
        {filtered.length === 0 && (
          <div className="portfolio-empty">
            <h3>
              {projects.length === 0
                ? 'Dokumentasi sedang disiapkan.'
                : 'Belum ada proyek di kategori ini.'}
            </h3>
            <p>
              {projects.length === 0
                ? 'Sementara itu, Anda dapat mendiskusikan kebutuhan konstruksi, arsitektur, atau interior bersama kami.'
                : 'Pilih kategori lain untuk melihat dokumentasi yang tersedia.'}
            </p>
            {projects.length === 0 && (
              <Link className="text-link" to="/kontak">
                Diskusikan proyek Anda
              </Link>
            )}
          </div>
        )}
        {visibleFeatured.length > 0 && (
          <div className="gallery-group">
            <p className="eyebrow">Proyek pilihan</p>
            <div className="project-grid featured-grid">
              {visibleFeatured.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}
        {visibleRegular.length > 0 && (
          <div className="project-grid gallery-group">
            {visibleRegular.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
        {filtered.length > limit && (
          <button
            type="button"
            className="button gallery-more"
            onClick={() => setLimit((count) => count + pageSize)}
          >
            Muat lebih banyak
          </button>
        )}
      </div>
    </section>
  )
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { projectCategories } from '../data/projects'
import type { Project, ProjectCategory } from '../types/project'
import { ProjectCard } from './ProjectCard'
import { Reveal } from './RevealOnScroll'

const pageSize = 6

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

  return (
    <section className="section editorial-section">
      <div className="wrap">
        <Reveal>
          <h2>Jelajahi proyek</h2>
          {projects.some((project) => project.isDemo) && (
            <p className="lede">
              Entri bertanda Contoh Konsep merupakan rancangan fiktif dengan
              visual ilustratif.
            </p>
          )}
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
        {filtered.length > 0 && (
          <div className="project-grid gallery-group">
            {filtered.slice(0, limit).map((project) => (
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
            Muat Lebih Banyak
          </button>
        )}
      </div>
    </section>
  )
}

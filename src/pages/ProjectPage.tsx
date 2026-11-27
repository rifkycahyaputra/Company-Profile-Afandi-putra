import { Link } from 'react-router-dom'
import { ProjectCard } from '../components/ProjectCard'
import ProjectDetail, { PortfolioImage } from '../components/ProjectDetail'
import { Reveal } from '../components/RevealOnScroll'
import { Consultation } from '../components/Sections'
import { projects } from '../data/projects'
import type { Project } from '../types/project'

export default function ProjectPage({ project }: { project: Project }) {
  const related = projects
    .filter(
      (item) =>
        item.id !== project.id &&
        item.category === project.category &&
        Boolean(item.isDemo) === Boolean(project.isDemo),
    )
    .slice(0, 3)
  return (
    <>
      <header className="page-intro editorial-hero">
        <div className="wrap">
          <nav className="breadcrumbs" aria-label="Jejak halaman">
            <ol>
              <li>
                <Link to="/">Beranda</Link>
              </li>
              <li>
                <Link to="/portofolio/">Portofolio</Link>
              </li>
              <li aria-current="page">{project.title}</li>
            </ol>
          </nav>
          <Reveal>
            <p className="eyebrow">
              {project.category}
              {project.isDemo && ' · Contoh Konsep'}
            </p>
            <h1>{project.title}</h1>
            <p className="lede">{project.description}</p>
            {project.location && (
              <p>
                {project.isDemo ? 'Lokasi ilustratif: ' : 'Lokasi: '}
                {project.location}
              </p>
            )}
            {(project.status || project.year) && (
              <p className="project-meta">
                {[project.status, project.year].filter(Boolean).join(' · ')}
              </p>
            )}
            {project.isDemo && (
              <p>
                Rancangan fiktif dengan visual ilustratif. Gambar tidak
                mendokumentasikan pekerjaan PT Afandi Putra.
              </p>
            )}
          </Reveal>
        </div>
      </header>
      <section className="section editorial-section">
        <div className="wrap">
          <Reveal>
            <div className="project-detail-cover">
              <PortfolioImage image={project.coverImage} priority />
            </div>
            <h2>Gambaran proyek</h2>
            <p className="lede">{project.overview ?? project.description}</p>
          </Reveal>
          <ProjectDetail project={project} />
        </div>
      </section>
      {related.length > 0 && (
        <section className="section muted editorial-section">
          <div className="wrap">
            <Reveal>
              <h2>Proyek terkait</h2>
            </Reveal>
            <div className="project-grid gallery-group">
              {related.map((item) => (
                <ProjectCard project={item} key={item.id} />
              ))}
            </div>
          </div>
        </section>
      )}
      <Consultation />
    </>
  )
}

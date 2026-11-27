import { Link } from 'react-router-dom'
import { projectPath } from '../data/projects'
import type { Project } from '../types/project'
import { PortfolioImage } from './ProjectDetail'
import { Reveal } from './RevealOnScroll'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Reveal>
      <article className="project-card">
        <Link className="project-card-link" to={projectPath(project)}>
          <div className="project-cover">
            <PortfolioImage image={project.coverImage} />
          </div>
          <p className="eyebrow">{project.category}</p>
          <h3>{project.title}</h3>
          {project.isDemo && <p className="project-meta">Contoh Konsep</p>}
        </Link>
        {project.location && (
          <p className="project-meta">
            {project.isDemo ? 'Lokasi ilustratif: ' : ''}
            {project.location}
          </p>
        )}
      </article>
    </Reveal>
  )
}

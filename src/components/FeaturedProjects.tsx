import { Link } from 'react-router-dom'
import { featuredProjects } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { Reveal } from './RevealOnScroll'

export default function FeaturedProjects() {
  return (
    <section className="section wrap">
      <Reveal>
        <p className="eyebrow">Portofolio</p>
        <h2>Proyek pilihan</h2>
      </Reveal>
      <div className="home-project-grid gallery-group">
        {featuredProjects.map((project) => (
          <ProjectCard project={project} key={project.id} />
        ))}
      </div>
      <Link className="button gallery-more" to="/portofolio/">
        Lihat Semua Proyek
      </Link>
    </section>
  )
}

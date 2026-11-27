import { EditorialHero } from '../components/Editorial'
import PortfolioGallery from '../components/PortfolioGallery'
import { Consultation } from '../components/Sections'
import { projects } from '../data/projects'

export default function Portfolio() {
  const hasDemo = projects.some((project) => project.isDemo)
  return (
    <>
      <EditorialHero
        label="Portofolio"
        title={hasDemo ? 'Portofolio ilustratif' : 'Dokumentasi proyek'}
      >
        {hasDemo
          ? 'Pratinjau rancangan fiktif untuk konstruksi, renovasi, arsitektur, interior, dan furnitur.'
          : 'Jelajahi dokumentasi konstruksi, renovasi, arsitektur, interior, dan furnitur PT Afandi Putra berdasarkan jenis pekerjaan.'}
      </EditorialHero>
      <PortfolioGallery projects={projects} />
      {projects.length > 0 && <Consultation />}
    </>
  )
}

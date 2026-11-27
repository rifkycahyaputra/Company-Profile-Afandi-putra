import { demoPortfolioEnabled } from '../config/portfolio'
import { createDemoProjects } from './demo-projects'
import type {
  DocumentationStage,
  Project,
  ProjectCategory,
} from '../types/project'

export const projectCategories: readonly ProjectCategory[] = [
  'Konstruksi',
  'Renovasi',
  'Arsitektur',
  'Interior',
  'Custom Furniture',
]

export const documentationStages: readonly DocumentationStage[] = [
  'Perencanaan dan desain',
  'Sebelum',
  'Proses konstruksi',
  'Progres pekerjaan',
  'Pengerjaan interior',
  'Sesudah',
  'Hasil akhir proyek',
]

// Add only projects approved for publication, with verified descriptions and images.
const officialProjects: readonly Project[] = []
export const projects = demoPortfolioEnabled
  ? [...officialProjects, ...createDemoProjects()]
  : officialProjects
export const featuredProjects = projects
  .filter((project) => project.featured)
  .slice(0, 4)

export function projectPath(project: Project) {
  return `/portofolio/${project.slug}/`
}

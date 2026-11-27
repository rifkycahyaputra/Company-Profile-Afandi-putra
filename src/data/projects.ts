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
export const projects: readonly Project[] = []

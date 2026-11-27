export type ProjectCategory =
  'Konstruksi' | 'Renovasi' | 'Arsitektur' | 'Interior' | 'Custom Furniture'

export type DocumentationStage =
  | 'Perencanaan dan desain'
  | 'Proses konstruksi'
  | 'Progres pekerjaan'
  | 'Pengerjaan interior'
  | 'Hasil akhir proyek'
  | 'Sebelum'
  | 'Sesudah'

export interface ProjectImage {
  src: string
  alt: string
  width: number
  height: number
}

export interface ProjectPhoto extends ProjectImage {
  stage: DocumentationStage
  caption?: string
}

export interface Project {
  id: string
  slug: string
  title: string
  category: ProjectCategory
  location?: string
  year?: number
  status?: string
  description: string
  overview?: string
  isDemo?: boolean
  scopeOfWork?: string[]
  concept?: string
  coverImage: ProjectImage
  gallery?: ProjectPhoto[]
  featured?: boolean
}

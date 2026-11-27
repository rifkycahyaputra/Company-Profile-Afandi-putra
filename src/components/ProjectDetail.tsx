import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { documentationStages } from '../data/projects'
import type { Project, ProjectImage, ProjectPhoto } from '../types/project'

export function PortfolioImage({
  image,
  priority = false,
}: {
  image: ProjectImage
  priority?: boolean
}) {
  return (
    <img
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  )
}

function ProjectGallery({
  photos,
  title,
  demo,
}: {
  photos: ProjectPhoto[]
  title: string
  demo?: boolean
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const [active, setActive] = useState(0)
  const photo = photos[active]

  function step(offset: number) {
    setActive((current) => (current + offset + photos.length) % photos.length)
  }

  return (
    <>
      <h2>{demo ? 'Galeri ilustrasi' : 'Galeri proyek'}</h2>
      {documentationStages.map((stage) => {
        const entries = photos.filter((item) => item.stage === stage)
        if (!entries.length) return null
        return (
          <div key={stage} className="project-stage">
            <h3>{stage}</h3>
            <ul className="project-thumbs">
              {entries.map((item) => (
                <li key={item.src}>
                  <button
                    type="button"
                    aria-label={`Perbesar foto: ${item.alt}`}
                    onClick={() => {
                      setActive(photos.indexOf(item))
                      dialog.current?.showModal()
                      closeButton.current?.focus()
                    }}
                  >
                    <PortfolioImage image={item} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
      <dialog
        className="project-lightbox"
        ref={dialog}
        aria-label={`Galeri ${title}`}
        onKeyDown={(event) => {
          if (photos.length < 2) return
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            step(event.key === 'ArrowLeft' ? -1 : 1)
          }
        }}
      >
        <div className="lightbox-controls">
          {photos.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Foto sebelumnya"
                onClick={() => step(-1)}
              >
                <ChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Foto berikutnya"
                onClick={() => step(1)}
              >
                <ChevronRight aria-hidden="true" />
              </button>
            </>
          )}
          <button
            type="button"
            aria-label="Tutup galeri"
            ref={closeButton}
            onClick={() => dialog.current?.close()}
          >
            <X aria-hidden="true" />
          </button>
        </div>
        <figure>
          <img
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading="lazy"
          />
          <figcaption aria-live="polite">
            {active + 1} / {photos.length} · {photo.caption ?? photo.alt}
          </figcaption>
        </figure>
      </dialog>
    </>
  )
}

export default function ProjectDetail({ project }: { project: Project }) {
  return (
    <div className="project-detail">
      <div className="project-detail-body">
        {project.scopeOfWork?.length ? (
          <>
            <h2>Lingkup pekerjaan</h2>
            <ul className="scope-list">
              {project.scopeOfWork.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </>
        ) : null}
        {project.concept && (
          <>
            <h2>Konsep desain</h2>
            <p>{project.concept}</p>
          </>
        )}
        {project.gallery?.length ? (
          <ProjectGallery
            photos={project.gallery}
            title={project.title}
            demo={project.isDemo}
          />
        ) : null}
      </div>
    </div>
  )
}

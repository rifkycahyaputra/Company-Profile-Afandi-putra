import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { services } from '../data/site'
import { Reveal, StaggerList } from './RevealOnScroll'

export function PageIntro({
  label,
  title,
  children,
}: {
  label: string
  title: string
  children: ReactNode
}) {
  return (
    <header className="page-intro">
      <Reveal className="wrap">
        <p className="eyebrow">{label}</p>
        <h1>{title}</h1>
        <p className="lede">{children}</p>
      </Reveal>
    </header>
  )
}

export function Photo({
  hero = false,
  interior = false,
}: {
  hero?: boolean
  interior?: boolean
}) {
  return (
    <figure className={hero ? 'hero-photo' : 'editorial-photo'}>
      <img
        src={interior ? '/images/interior.webp' : '/images/architecture.webp'}
        srcSet={
          interior
            ? '/images/interior-small.webp 800w, /images/interior.webp 1600w'
            : '/images/architecture-small.webp 800w, /images/architecture.webp 1600w'
        }
        sizes={
          hero
            ? '100vw'
            : '(min-width: 88rem) 39rem, (min-width: 52rem) 50vw, 100vw'
        }
        alt={
          interior
            ? 'Ilustrasi interior dengan furnitur kayu dan cahaya alami'
            : 'Ilustrasi hunian tropis dengan fasad beton dan kayu'
        }
        loading={hero ? 'eager' : 'lazy'}
        fetchPriority={hero ? 'high' : 'auto'}
        decoding="async"
        width={1600}
        height={900}
      />
      <figcaption>Ilustrasi visual · Foto sementara</figcaption>
    </figure>
  )
}

export function ServiceList({ limit = services.length }: { limit?: number }) {
  return (
    <StaggerList
      className="service-list"
      items={services.slice(0, limit).map((service) => ({
        key: service.name,
        content: (
          <>
            <h3>{service.name}</h3>
            <p>{service.description}</p>
          </>
        ),
      }))}
    />
  )
}

export function Consultation() {
  return (
    <section className="consult">
      <Reveal className="wrap consult-inner">
        <div>
          <p className="eyebrow">Konsultasi proyek</p>
          <h2>Mari bicarakan rencana Anda.</h2>
          <p>
            Ceritakan kebutuhan ruang, lokasi, dan lingkup pekerjaan yang Anda
            pertimbangkan.
          </p>
        </div>
        <Link className="button button-light" to="/kontak">
          Siapkan konsultasi
        </Link>
      </Reveal>
    </section>
  )
}

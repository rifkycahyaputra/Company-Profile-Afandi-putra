import { Link } from 'react-router-dom'
import {
  EditorialHero,
  EditorialSection,
  Timeline,
} from '../components/Editorial'
import { Reveal } from '../components/RevealOnScroll'
import { Consultation } from '../components/Sections'
import {
  projectTypes,
  serviceFaq,
  serviceScopes,
  serviceWorkflow,
} from '../data/service-details'
import { services } from '../data/site'

export default function Services() {
  return (
    <>
      <EditorialHero
        label="Layanan"
        title="Konstruksi dan desain di Surabaya"
        photo="interior"
      >
        Bahas kebutuhan bangun rumah, renovasi, desain arsitektur, interior,
        atau furnitur sesuai tahap proyek Anda.
      </EditorialHero>
      <EditorialSection
        title="Lingkup layanan"
        intro="Rincian berikut adalah contoh pekerjaan untuk dibahas saat konsultasi. Lingkup akhir mengikuti kondisi lokasi, kebutuhan, dan kesepakatan proyek."
      >
        <Reveal className="editorial-accordion">
          {services.map(({ name, description }) => (
            <details key={name}>
              <summary>
                <h3>{name === 'Perhitungan RAB' ? 'Jasa hitung RAB' : name}</h3>
              </summary>
              <div className="accordion-body">
                <p>{description}</p>
                <ul className="scope-list">
                  {serviceScopes[name].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {name === 'Custom Furniture' && (
                  <Link className="text-link" to="/elegant-interior">
                    Jelajahi Elegant Interior
                  </Link>
                )}
              </div>
            </details>
          ))}
        </Reveal>
      </EditorialSection>
      <EditorialSection
        title="Jenis proyek"
        intro="Ruang berikut dapat menjadi topik konsultasi. Kebutuhan teknis dan kesesuaian lingkup ditinjau per proyek."
        muted
      >
        <Reveal>
          <ul className="project-types">
            {projectTypes.map((type) => (
              <li key={type}>{type}</li>
            ))}
          </ul>
        </Reveal>
      </EditorialSection>
      <EditorialSection
        title="Alur pengerjaan"
        intro="Usulan alur untuk membantu Anda menyiapkan proyek. Tahapan dan tanggung jawab disepakati sesuai lingkup pekerjaan."
      >
        <Timeline steps={serviceWorkflow} />
      </EditorialSection>
      <EditorialSection title="Pertanyaan yang sering diajukan" muted>
        <Reveal className="editorial-accordion">
          {serviceFaq.map(([question, answer]) => (
            <details key={question}>
              <summary>
                <h3>{question}</h3>
              </summary>
              <p className="accordion-body">{answer}</p>
            </details>
          ))}
        </Reveal>
      </EditorialSection>
      <Consultation />
    </>
  )
}

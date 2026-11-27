import { useState, type FormEvent } from 'react'
import { MapPin } from 'lucide-react'
import { PageIntro } from '../components/Sections'
import { company, consultationUrl } from '../config/company'
import { services } from '../data/site'

export default function Contact() {
  const [draft, setDraft] = useState('')
  const [copied, setCopied] = useState(false)

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const message = `Halo PT Afandi Putra, saya ${String(fields.get('name')).trim()}.\n\nLayanan: ${fields.get('service')}\nLokasi proyek: ${String(fields.get('location')).trim()}\nRencana proyek: ${String(fields.get('details')).trim()}`
    setCopied(false)
    setDraft(message)
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft)
      setCopied(true)
    } catch {
      document.getElementById('message-draft')?.focus()
    }
  }

  return (
    <>
      <PageIntro label="Kontak" title="Ceritakan rencana proyek Anda.">
        Mulai dengan informasi singkat tentang lokasi, kebutuhan ruang, dan
        layanan yang Anda perlukan.
      </PageIntro>
      <section className="section wrap contact-grid">
        <div>
          <h2>PT Afandi Putra</h2>
          <p className="location">
            <MapPin size={20} aria-hidden="true" /> {company.city}
          </p>
          {company.email && (
            <p>
              <a className="text-link" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </p>
          )}
          {!company.whatsapp && !company.email && (
            <p>
              Kontak resmi sedang disiapkan. Anda dapat menyusun dan menyalin
              pesan konsultasi di sini.
            </p>
          )}
        </div>
        <div>
          <form
            className="contact-form"
            onSubmit={prepare}
            onChange={() => {
              setDraft('')
              setCopied(false)
            }}
          >
            <label>
              Nama
              <input name="name" autoComplete="name" required maxLength={100} />
            </label>
            <label>
              Layanan
              <select name="service" required defaultValue="">
                <option value="" disabled>
                  Pilih layanan
                </option>
                {services.map(({ name }) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            </label>
            <label>
              Lokasi proyek
              <input name="location" required maxLength={150} />
            </label>
            <label>
              Rencana proyek
              <textarea name="details" rows={4} required maxLength={800} />
            </label>
            <button className="button" type="submit">
              Siapkan pesan
            </button>
          </form>
          {draft && (
            <div className="draft">
              <label htmlFor="message-draft">Pesan konsultasi</label>
              <textarea id="message-draft" value={draft} readOnly rows={6} />
              <div className="actions">
                {company.whatsapp && (
                  <a className="button" href={consultationUrl(draft)}>
                    Buka WhatsApp
                  </a>
                )}
                {company.email && (
                  <a
                    className="button"
                    href={`mailto:${company.email}?subject=Konsultasi%20proyek&body=${encodeURIComponent(draft)}`}
                  >
                    Buka email
                  </a>
                )}
                <button
                  className="button"
                  type="button"
                  onClick={() => void copyDraft()}
                >
                  Salin pesan
                </button>
              </div>
              <p role="status">
                {copied ? 'Pesan disalin.' : 'Pesan siap digunakan.'}
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

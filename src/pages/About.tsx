import { Link } from 'react-router-dom'
import {
  EditorialHero,
  EditorialList,
  EditorialSection,
  Timeline,
} from '../components/Editorial'
import { Reveal } from '../components/RevealOnScroll'
import { Consultation, Photo } from '../components/Sections'
import {
  mission,
  projectApproach,
  strengths,
  values,
  vision,
} from '../data/company-profile'
import { services } from '../data/site'

export default function About() {
  return (
    <>
      <EditorialHero
        label="Tentang Kami"
        title="PT Afandi Putra"
        photo="architecture"
      >
        Perusahaan konstruksi, arsitektur, interior, dan custom furniture yang
        berbasis di Surabaya.
      </EditorialHero>
      <EditorialSection title="Dari perencanaan hingga pelaksanaan">
        <Reveal className="split editorial-overview">
          <p className="lede">
            PT Afandi Putra menangani kebutuhan bangunan dan interior, mulai
            dari bangun rumah dan renovasi hingga desain, pengerjaan interior,
            serta furnitur sesuai ukuran.
          </p>
          <div>
            <p>
              Untuk hunian maupun ruang komersial, pembahasan dimulai dari
              fungsi ruang, kondisi lokasi, dan kebutuhan penggunanya.
              Pertimbangan tersebut membantu menentukan tahap perencanaan dan
              pelaksanaan yang sesuai.
            </p>
            <p>
              Desain, perhitungan rencana anggaran biaya (RAB), dan pengerjaan
              dapat dibahas bersama agar keputusan tentang tata ruang, material,
              dan biaya saling mendukung.
            </p>
          </div>
        </Reveal>
      </EditorialSection>
      <EditorialSection title="Keahlian kami" muted>
        <EditorialList
          entries={services.map(({ name, description }) => [
            name === 'Jasa Bangun Rumah'
              ? 'Konstruksi bangunan'
              : name === 'Desain Arsitektur'
                ? 'Perencanaan arsitektur'
                : name,
            description,
          ])}
        />
        <Link className="text-link" to="/layanan">
          Pelajari layanan kami
        </Link>
      </EditorialSection>
      <EditorialSection
        title="Visi dan misi"
        intro="Draf untuk ditinjau dan disetujui oleh PT Afandi Putra."
      >
        <Reveal className="split editorial-overview draft-statements">
          <div>
            <h3>Visi</h3>
            <p>{vision}</p>
          </div>
          <div>
            <h3>Misi</h3>
            <ul className="scope-list">
              {mission.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </EditorialSection>
      <EditorialSection
        title="Nilai perusahaan"
        intro="Usulan nilai yang masih menunggu persetujuan perusahaan."
        muted
      >
        <EditorialList entries={values} />
      </EditorialSection>
      <EditorialSection
        title="Pendekatan kami"
        intro="Contoh tahapan untuk dibahas saat konsultasi. Alur ini masih berupa usulan dan dapat disesuaikan dengan kebutuhan proyek."
      >
        <Timeline steps={projectApproach} />
      </EditorialSection>
      <EditorialSection title="Mengapa PT Afandi Putra" muted>
        <EditorialList entries={strengths} />
      </EditorialSection>
      <section className="section editorial-section">
        <div className="wrap split">
          <Reveal>
            <Photo interior />
          </Reveal>
          <Reveal>
            <p className="eyebrow">Merek interior kami</p>
            <h2>Elegant Interior</h2>
            <p className="lede">
              Elegant Interior berfokus pada desain interior, pengerjaan ruang,
              dan custom furniture untuk hunian dan ruang komersial.
            </p>
            <p>
              Tata ruang, pencahayaan, dan furnitur dapat direncanakan sesuai
              aktivitas penghuni, staf, atau pengunjung.
            </p>
            <Link to="/elegant-interior" className="text-link">
              Kenali Elegant Interior
            </Link>
          </Reveal>
        </div>
      </section>
      <Consultation />
    </>
  )
}

import FeaturedProjects from '../components/FeaturedProjects'
import { featuredProjects } from '../data/projects'
import { Reveal, StaggerList } from '../components/RevealOnScroll'
import { Link } from 'react-router-dom'
import { Consultation, Photo, ServiceList } from '../components/Sections'

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <Photo hero />
        <Reveal className="wrap hero-content">
          <p className="eyebrow">Konstruksi &amp; desain · Surabaya</p>
          <h1>
            Membangun ruang.
            <br />
            <em>Mewujudkan visi.</em>
          </h1>
          <p>
            PT Afandi Putra melayani konstruksi, arsitektur, interior, dan
            custom furniture.
          </p>
          <div className="actions">
            <Link className="button button-light" to="/layanan">
              Jelajahi layanan
            </Link>
            <Link className="button button-ghost hero-secondary" to="/kontak">
              Konsultasi proyek
            </Link>
          </div>
        </Reveal>
      </section>
      <section className="section wrap">
        <Reveal>
          <div className="split intro-grid">
            <div>
              <p className="eyebrow">Tentang kami</p>
              <h2>Dari gambar pertama hingga detail akhir.</h2>
            </div>
            <div>
              <p className="lede">
                Dari Surabaya, PT Afandi Putra membantu Anda merencanakan dan
                mengerjakan proyek bangunan, interior, serta furnitur.
              </p>
              <Link className="text-link" to="/tentang-kami">
                Selengkapnya tentang kami
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
      <section className="section muted">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Layanan kami</p>
            <h2>Rancang. Bangun. Tata.</h2>
            <ServiceList limit={6} />
            <Link className="text-link" to="/layanan">
              Lihat semua layanan
            </Link>
          </Reveal>
        </div>
      </section>
      {featuredProjects.length > 0 ? (
        <FeaturedProjects />
      ) : (
        <section className="section wrap">
          <Reveal>
            <div className="split">
              <div>
                <p className="eyebrow">Portofolio</p>
                <h2>Proyek pilihan</h2>
                <p className="lede">
                  Dokumentasi proyek resmi akan ditampilkan setelah tersedia.
                </p>
                <Link className="text-link" to="/portofolio">
                  Lihat semua proyek
                </Link>
              </div>
              <Reveal>
                <Photo />
              </Reveal>
            </div>
          </Reveal>
        </section>
      )}
      <section className="section muted">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Pendekatan kerja</p>
            <h2>Mengapa memilih kami?</h2>
            <StaggerList
              className="principles"
              items={[
                {
                  key: 'lingkup',
                  content: (
                    <>
                      <h3>Lingkup yang jelas</h3>
                      <p>
                        Pembahasan dimulai dari kebutuhan ruang, prioritas, dan
                        anggaran.
                      </p>
                    </>
                  ),
                },
                {
                  key: 'desain',
                  content: (
                    <>
                      <h3>Desain dan pelaksanaan</h3>
                      <p>Pilih layanan sesuai tahap proyek Anda.</p>
                    </>
                  ),
                },
                {
                  key: 'detail',
                  content: (
                    <>
                      <h3>Detail sesuai ruang</h3>
                      <p>Material dan furnitur dipilih sesuai fungsi ruang.</p>
                    </>
                  ),
                },
              ]}
            />
          </Reveal>
        </div>
      </section>
      <section className="section wrap interior-preview">
        <Reveal>
          <div className="split">
            <Reveal>
              <Photo interior />
            </Reveal>
            <div>
              <p className="eyebrow">Merek interior kami</p>
              <h2>Elegant Interior</h2>
              <p className="lede">
                Desain interior, pengerjaan ruang, dan furnitur sesuai ukuran
                untuk kebutuhan sehari-hari.
              </p>
              <Link className="text-link" to="/elegant-interior">
                Kenali Elegant Interior
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
      <Consultation />
    </div>
  )
}

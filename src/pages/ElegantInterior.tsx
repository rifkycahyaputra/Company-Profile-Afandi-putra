import { Consultation, PageIntro, Photo } from '../components/Sections'
import { services } from '../data/site'

export default function ElegantInterior() {
  return (
    <>
      <PageIntro
        label="Merek interior PT Afandi Putra"
        title="Elegant Interior"
      >
        Desain dan pengerjaan interior serta furnitur sesuai ukuran, dengan
        perhatian pada fungsi dan detail ruang.
      </PageIntro>
      <section className="section wrap split">
        <Photo interior />
        <div>
          <h2>Interior yang mengikuti cara Anda menggunakan ruang.</h2>
          <ul className="interior-list">
            {services.slice(3, 6).map((item) => (
              <li key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Consultation />
    </>
  )
}

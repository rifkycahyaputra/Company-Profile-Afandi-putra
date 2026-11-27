import { Link } from 'react-router-dom'
import { PageIntro } from '../components/Sections'

export default function NotFound() {
  return (
    <>
      <PageIntro label="404" title="Halaman tidak ditemukan.">
        Alamat yang Anda buka mungkin sudah berubah atau kurang lengkap.
      </PageIntro>
      <div className="section wrap">
        <Link className="button" to="/">
          Kembali ke beranda
        </Link>
      </div>
    </>
  )
}

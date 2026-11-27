import type { PageMetadata, Service } from '../types/site'

export const pages = [
  {
    path: '/',
    label: 'Beranda',
    title: 'Konstruksi & Desain di Surabaya',
    description:
      'PT Afandi Putra menyediakan jasa konstruksi, desain arsitektur, desain interior, dan custom furniture di Surabaya.',
  },
  {
    path: '/tentang-kami',
    label: 'Tentang Kami',
    title: 'Profil Kontraktor dan Desain di Surabaya',
    description:
      'Kenali PT Afandi Putra di Surabaya, ruang lingkup konstruksi dan interior, pendekatan proyek, serta merek Elegant Interior.',
  },
  {
    path: '/layanan',
    label: 'Layanan',
    title: 'Jasa Bangun Rumah, Renovasi & Interior Surabaya',
    description:
      'Bahas jasa bangun rumah, renovasi, desain arsitektur, desain interior, custom furniture, serta jasa hitung RAB di Surabaya.',
  },
  {
    path: '/portofolio',
    label: 'Portofolio',
    title: 'Portofolio Konstruksi, Arsitektur & Interior',
    description:
      'Lihat kategori dokumentasi konstruksi, renovasi, arsitektur, interior, dan custom furniture PT Afandi Putra serta akses konsultasi proyek.',
  },
  {
    path: '/elegant-interior',
    label: 'Elegant Interior',
    title: 'Elegant Interior',
    description:
      'Kenali Elegant Interior, merek PT Afandi Putra untuk desain interior, pengerjaan interior, dan custom furniture.',
  },
  {
    path: '/kontak',
    label: 'Kontak',
    title: 'Kontak & Konsultasi',
    description:
      'Siapkan konsultasi proyek konstruksi, arsitektur, atau interior bersama PT Afandi Putra di Surabaya.',
  },
] satisfies PageMetadata[]

export const notFound = {
  path: '/404',
  label: 'Halaman tidak ditemukan',
  title: 'Halaman Tidak Ditemukan',
  description:
    'Temukan halaman yang Anda cari melalui navigasi PT Afandi Putra.',
}

export const services = [
  {
    name: 'Jasa Bangun Rumah',
    description:
      'Pengerjaan rumah baru berdasarkan gambar kerja, kebutuhan penghuni, dan lingkup pekerjaan yang disepakati.',
  },
  {
    name: 'Renovasi Bangunan',
    description:
      'Penataan ulang, perbaikan, atau penambahan ruang dengan mempertimbangkan kondisi bangunan yang ada.',
  },
  {
    name: 'Desain Arsitektur',
    description:
      'Perancangan tata ruang, bentuk bangunan, dan hubungan bangunan dengan tapaknya.',
  },
  {
    name: 'Desain Interior',
    description:
      'Perencanaan tata letak, material, pencahayaan, dan suasana untuk kegiatan sehari-hari.',
  },
  {
    name: 'Pengerjaan Interior',
    description:
      'Pelaksanaan desain interior, mulai dari pemasangan elemen ruang hingga penyelesaian akhir.',
  },
  {
    name: 'Custom Furniture',
    description:
      'Pembuatan furnitur sesuai ukuran ruang, kebutuhan penyimpanan, dan pilihan material.',
  },
  {
    name: 'Perhitungan RAB',
    description:
      'Penyusunan rencana anggaran biaya berdasarkan volume pekerjaan, kebutuhan material, dan lingkup proyek.',
  },
] as const satisfies Service[]

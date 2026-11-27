import { services } from './site'

export const serviceScopes = {
  'Jasa Bangun Rumah': [
    'Perencanaan pembangunan berdasarkan gambar kerja',
    'Pekerjaan struktur sesuai rencana teknis',
    'Pekerjaan arsitektural dan finishing',
    'Koordinasi tahapan pembangunan',
  ],
  'Renovasi Bangunan': [
    'Renovasi rumah dan ruang usaha',
    'Penataan ulang tata ruang',
    'Perbaikan dan pembaruan elemen bangunan',
    'Penambahan atau pengembangan ruang',
  ],
  'Desain Arsitektur': [
    'Konsep bangunan dan perencanaan tata ruang',
    'Desain fasad',
    'Visualisasi tiga dimensi',
    'Gambar kerja arsitektur',
  ],
  'Desain Interior': [
    'Konsep interior dan penataan ruang',
    'Pemilihan material dan warna',
    'Perencanaan pencahayaan dan furnitur',
    'Visualisasi interior',
  ],
  'Pengerjaan Interior': [
    'Pemasangan elemen interior',
    'Pengerjaan plafon dan partisi',
    'Panel dinding dan finishing',
    'Penataan ruang sesuai gambar kerja',
  ],
  'Custom Furniture': [
    'Kitchen set, lemari pakaian, dan panel TV',
    'Meja makan, meja kerja, dan rak sesuai ukuran',
    'Meja resepsionis, lemari pajang, dan meja kasir',
    'Furnitur untuk hunian dan ruang usaha',
  ],
  'Perhitungan RAB': [
    'Perhitungan volume pekerjaan',
    'Estimasi kebutuhan material dan biaya tenaga kerja',
    'Penyusunan anggaran per kelompok pekerjaan',
    'Perencanaan kebutuhan biaya konstruksi',
  ],
} satisfies Record<(typeof services)[number]['name'], string[]>

export const projectTypes = [
  'Rumah tinggal',
  'Apartemen',
  'Perkantoran',
  'Ruko',
  'Toko ritel',
  'Kafe dan restoran',
  'Ruang komersial',
  'Interior hunian',
]

export const serviceWorkflow = [
  ['Konsultasi', 'Sampaikan kebutuhan ruang, lokasi, dan prioritas anggaran.'],
  [
    'Survei lokasi bila diperlukan',
    'Tinjau ukuran, akses, dan kondisi eksisting.',
  ],
  [
    'Perencanaan desain',
    'Sepakati konsep dan keluaran desain yang diperlukan.',
  ],
  [
    'Penawaran dan estimasi biaya',
    'Tinjau lingkup dan asumsi yang menjadi dasar penawaran.',
  ],
  ['Pelaksanaan pekerjaan', 'Mulai setelah pekerjaan dan jadwal disepakati.'],
  [
    'Evaluasi pekerjaan',
    'Periksa progres dan kesesuaian dengan lingkup kerja.',
  ],
  [
    'Serah terima',
    'Tinjau hasil bersama dan bahas tindak lanjut jika diperlukan.',
  ],
]

export const serviceFaq = [
  [
    'Apakah menerima jasa desain saja?',
    'Anda dapat berkonsultasi untuk desain arsitektur atau interior saja. Sampaikan tahap desain dan dokumen yang dibutuhkan agar lingkupnya dapat dibahas.',
  ],
  [
    'Apakah menerima pengerjaan interior tanpa pembangunan rumah?',
    'Pengerjaan interior dapat dibahas untuk ruang yang sudah ada. Siapkan foto, ukuran ruang, atau gambar kerja jika tersedia.',
  ],
  [
    'Apakah furnitur bisa dibuat secara custom?',
    'Custom furniture direncanakan mengikuti ukuran ruang, fungsi, dan pilihan material. Bawa referensi bentuk dan kebutuhan penyimpanan saat konsultasi.',
  ],
  [
    'Bagaimana proses konsultasi proyek?',
    'Mulai dari halaman Kontak. Jelaskan lokasi, jenis pekerjaan, dan bagian yang ingin diprioritaskan. Jika tersedia, siapkan denah atau foto kondisi sekarang.',
  ],
  [
    'Bagaimana cara mendapatkan estimasi biaya?',
    'Sampaikan ukuran, kondisi lokasi, dan lingkup yang diinginkan. Estimasi atau RAB dapat dibahas berdasarkan informasi tersebut, tingkat detail gambar, dan pilihan material.',
  ],
  [
    'Apakah melayani renovasi bangunan?',
    'Renovasi bangunan termasuk dalam layanan. Jelaskan apakah kebutuhan Anda mencakup penataan ulang, perbaikan, atau penambahan ruang.',
  ],
  [
    'Apakah menerima proyek hunian dan komersial?',
    'Kebutuhan hunian dan ruang komersial dapat didiskusikan. Kesesuaian lingkup dibahas berdasarkan fungsi ruang, lokasi, dan kondisi proyek.',
  ],
]

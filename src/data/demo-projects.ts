import type { Project } from '../types/project'
const entries = [
  {
    id: 'demo-1',
    slug: 'modern-tropical-residence',
    title: 'Modern Tropical Residence',
    category: 'Konstruksi',
    location: 'Surabaya Barat',
    description: 'Hunian tropis dengan teras teduh dan bukaan lebar ke taman.',
    overview:
      'Konsep hunian dua lantai yang menempatkan ruang keluarga di sisi taman. Teras berkanopi menghubungkan area dalam dengan ruang luar saat hujan.',
    concept:
      'Kisi kayu, atap lebar, dan ventilasi silang mengatur cahaya dan aliran udara.',
    scopeOfWork: [
      'Perencanaan struktur dan selubung bangunan',
      'Pengerjaan teras dan bukaan',
      'Finishing fasad dan ruang keluarga',
    ],
    featured: true,
    isDemo: true,
  },
  {
    id: 'demo-2',
    slug: 'minimalist-family-house',
    title: 'Minimalist Family House',
    category: 'Konstruksi',
    location: 'Surabaya Timur',
    description:
      'Rumah keluarga dengan tata ruang sederhana dan pencahayaan alami.',
    overview:
      'Area berkumpul menempati lantai dasar dan ruang privat berada di lantai atas. Jalur masuk dirancang agar kegiatan harian tetap lancar.',
    concept:
      'Bidang putih, naungan di pintu masuk, dan bukaan terukur memberi kesan tenang.',
    scopeOfWork: [
      'Pembangunan struktur rumah',
      'Penataan bukaan dan fasad',
      'Pekerjaan finishing',
    ],
    featured: false,
    isDemo: true,
  },
  {
    id: 'demo-3',
    slug: 'residential-transformation',
    title: 'Residential Transformation',
    category: 'Renovasi',
    location: 'Surabaya',
    description:
      'Penataan ulang hunian lama untuk memperbaiki hubungan ruang dan taman.',
    overview:
      'Konsep renovasi mempertahankan bagian bangunan yang masih sesuai dan menata ulang bagian belakang untuk ruang keluarga dan makan.',
    concept:
      'Perpaduan pasangan dinding lama dan bukaan kaca baru mempertahankan karakter hunian.',
    scopeOfWork: [
      'Kajian kondisi eksisting',
      'Penataan ruang keluarga',
      'Pembaruan bukaan dan finishing',
    ],
    featured: false,
    isDemo: true,
  },
  {
    id: 'demo-4',
    slug: 'commercial-space-renovation',
    title: 'Commercial Space Renovation',
    category: 'Renovasi',
    location: 'Sidoarjo',
    description:
      'Penyegaran ruang ritel dengan sirkulasi dan pencahayaan yang lebih jelas.',
    overview:
      'Konsep memperbarui jalur pengunjung dari pintu masuk hingga area transaksi. Pencahayaan membantu pengunjung membaca susunan produk dan arah layanan.',
    concept:
      'Material netral dan cahaya terarah membantu membedakan area pajang dan jalur sirkulasi.',
    scopeOfWork: [
      'Penataan jalur pengunjung',
      'Pembaruan pencahayaan',
      'Penyelesaian area pajang',
    ],
    featured: false,
    isDemo: true,
  },
  {
    id: 'demo-5',
    slug: 'contemporary-villa-design',
    title: 'Contemporary Villa Design',
    category: 'Arsitektur',
    location: 'Surabaya',
    description:
      'Konsep vila kontemporer dengan teras tertutup dan hubungan kuat ke lanskap.',
    overview:
      'Susunan massa bertingkat menjaga privasi tiap ruang. Teras tertutup memberi tempat untuk berkegiatan di luar saat panas atau hujan.',
    concept:
      'Bidang batu, tepian atap yang tegas, dan vegetasi memperhalus peralihan ke taman.',
    scopeOfWork: [
      'Konsep massa dan fasad',
      'Perencanaan denah dan hubungan tapak',
      'Visualisasi arsitektur',
    ],
    featured: true,
    isDemo: true,
  },
  {
    id: 'demo-6',
    slug: 'modern-office-concept',
    title: 'Modern Office Concept',
    category: 'Arsitektur',
    location: 'Gresik',
    description:
      'Konsep kantor dengan fasad bernaung dan tata ruang yang mudah disesuaikan.',
    overview:
      'Ruang kerja dikelompokkan di sekitar inti sirkulasi. Lantai dasar menampung area penerima dan ruang pertemuan yang mudah dijangkau.',
    concept:
      'Peneduh fasad membatasi matahari langsung sambil mempertahankan cahaya alami.',
    scopeOfWork: [
      'Perencanaan zonasi kantor',
      'Studi fasad dan peneduh',
      'Visualisasi bangunan',
    ],
    featured: false,
    isDemo: true,
  },
  {
    id: 'demo-7',
    slug: 'warm-living-space',
    title: 'Warm Living Space',
    category: 'Interior',
    location: 'Surabaya Barat',
    description:
      'Ruang keluarga bernuansa hangat dengan kayu, kain linen, dan cahaya alami.',
    overview:
      'Penataan furnitur membuka jalur menuju jendela dan menyediakan tempat duduk untuk percakapan. Penyimpanan menyatu dengan panel dinding.',
    concept:
      'Kayu bernuansa hangat, batu terang, dan tekstil bertekstur membangun suasana santai.',
    scopeOfWork: [
      'Penataan ruang dan furnitur',
      'Palet material dan pencahayaan',
      'Rancangan penyimpanan',
    ],
    featured: true,
    isDemo: true,
  },
  {
    id: 'demo-8',
    slug: 'japandi-master-bedroom',
    title: 'Japandi Master Bedroom',
    category: 'Interior',
    location: 'Surabaya Timur',
    description: 'Kamar utama dengan penyimpanan terpadu dan suasana tenang.',
    overview:
      'Kebutuhan istirahat menjadi dasar penataan. Furnitur rendah dan lampu baca berlapis membantu menjaga kamar terasa lapang.',
    concept:
      'Kayu terang, serat alami, dan warna lembut menjadi dasar pendekatan Japandi.',
    scopeOfWork: [
      'Penataan kamar utama',
      'Konsep furnitur dan tekstil',
      'Perencanaan lampu baca',
    ],
    featured: false,
    isDemo: true,
  },
  {
    id: 'demo-9',
    slug: 'executive-meeting-room',
    title: 'Executive Meeting Room',
    category: 'Interior',
    location: 'Surabaya',
    description: 'Ruang rapat dengan fokus pada percakapan dan presentasi.',
    overview:
      'Meja oval memudahkan peserta saling melihat. Panel layar dan tata cahaya direncanakan untuk rapat tatap muka maupun presentasi.',
    concept:
      'Kayu gelap dan pencahayaan lembut memberi fokus tanpa mengurangi keterbacaan layar.',
    scopeOfWork: [
      'Penataan meja rapat',
      'Perencanaan panel presentasi',
      'Pemilihan material dan cahaya',
    ],
    featured: false,
    isDemo: true,
  },
  {
    id: 'demo-10',
    slug: 'premium-kitchen-set',
    title: 'Premium Kitchen Set',
    category: 'Custom Furniture',
    location: 'Surabaya',
    description:
      'Kitchen set sesuai ukuran dengan penyimpanan dan bidang kerja terpadu.',
    overview:
      'Kabinet dibagi menurut kegiatan persiapan, memasak, dan penyimpanan. Peralatan direncanakan menyatu dengan modul kabinet agar permukaan kerja tetap leluasa.',
    concept:
      'Veneer kayu diimbangi bidang kerja batu dan pencahayaan di bawah kabinet.',
    scopeOfWork: [
      'Pengukuran dan desain kabinet',
      'Penataan modul perangkat dapur',
      'Detail material dan sambungan',
    ],
    featured: true,
    isDemo: true,
  },
  {
    id: 'demo-11',
    slug: 'luxury-walk-in-closet',
    title: 'Luxury Walk-in Closet',
    category: 'Custom Furniture',
    location: 'Sidoarjo',
    description:
      'Lemari pakaian sesuai ukuran dengan rak terbuka dan pencahayaan terintegrasi.',
    overview:
      'Susunan penyimpanan mengakomodasi pakaian gantung, barang lipat, dan aksesori. Posisi rak mempertimbangkan jangkauan pengguna.',
    concept:
      'Kayu gelap dan pencahayaan lokal memberi kontras sekaligus membantu melihat isi rak.',
    scopeOfWork: [
      'Rancangan kabinet penuh tinggi',
      'Pembagian rak dan laci',
      'Detail pencahayaan kabinet',
    ],
    featured: false,
    isDemo: true,
  },
  {
    id: 'demo-12',
    slug: 'corporate-reception-counter',
    title: 'Corporate Reception Counter',
    category: 'Custom Furniture',
    location: 'Surabaya',
    description: 'Meja resepsionis khusus untuk area penerimaan kantor.',
    overview:
      'Bidang penerima menyembunyikan penyimpanan dan perangkat kerja dari pandangan pengunjung. Tinggi dan lebar meja mempertimbangkan aktivitas staf dan tamu.',
    concept:
      'Perpaduan batu dan kayu menegaskan meja sebagai titik orientasi lobi.',
    scopeOfWork: [
      'Rancangan meja resepsionis',
      'Integrasi penyimpanan dan kabel',
      'Detail material dan finishing',
    ],
    featured: false,
    isDemo: true,
  },
] as const
export function createDemoProjects(): readonly Project[] {
  return entries.map((entry) => {
    const coverImage = {
      src: `/images/projects/demo/${entry.slug}.webp`,
      alt: `Ilustrasi konsep ${entry.title}`,
      width: 840,
      height: 520,
    }
    return {
      ...entry,
      scopeOfWork: [...entry.scopeOfWork],
      coverImage,
      gallery: [
        {
          ...coverImage,
          stage: 'Perencanaan dan desain',
          caption: 'Ilustrasi tampak utama',
        },
        ...(entry.featured
          ? [
              {
                ...coverImage,
                src: `/images/projects/demo/${entry.slug}-detail.webp`,
                alt: `Ilustrasi detail ${entry.title}`,
                stage: 'Perencanaan dan desain' as const,
                caption: 'Ilustrasi detail rancangan',
              },
            ]
          : []),
      ],
    }
  })
}

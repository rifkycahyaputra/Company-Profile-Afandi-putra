# PT Afandi Putra

Situs profil berbahasa Indonesia dengan React, Vite, TypeScript, Tailwind CSS v4, React Router, Motion, dan Lucide.

## Pengembangan

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

`npm run build` menghasilkan HTML prarender untuk enam halaman, 404, sitemap, robots.txt, dan aset statis di `dist/`. `npm run format` merapikan kode dengan Prettier.

## Konten dan kontak

- Atur alamat email resmi dan nomor WhatsApp di `src/config/company.ts`. Gunakan nomor internasional dengan angka saja, misalnya format `628…`.
- Sebelum kontak diisi, gunakan Kontak pada navigasi bawah di ponsel atau tombol mengambang di desktop. Formulir menyusun dan menyalin pesan secara lokal. Setelah nomor WhatsApp diisi, tombol mengambang tampil di semua ukuran layar dan pesan yang disusun dapat dibuka di WhatsApp.
- Logo resmi menggunakan `public/images/logo.jpg`. Favicon PNG dibuat dari logo tersebut. Ilustrasi arsitektur dan interior masih sementara.
- Tambahkan proyek yang telah disetujui untuk publikasi di `src/data/projects.ts`. Gunakan tipe di `src/types/project.ts`, simpan foto resmi di `public/images/`, dan isi lokasi, tahun, serta status hanya bila terverifikasi.
- Perbarui draf visi, misi, nilai, dan pendekatan di `src/data/company-profile.ts` setelah persetujuan perusahaan. Konfirmasi contoh lingkup, kategori, usulan alur, dan FAQ di `src/data/service-details.ts` sebelum memperlakukannya sebagai ketentuan resmi.

## Deployment Apache/cPanel

Unggah seluruh isi `dist/`, termasuk `.htaccess`, ke document root domain. Apache harus mengizinkan pengaturan `DirectoryIndex`, `ErrorDocument`, dan modul `mod_rewrite`. Rute yang dikenal memiliki HTML statis dan dapat dibuka langsung. URL yang tidak ditemukan mendapat halaman 404 dengan status HTTP 404. Server Node dan basis data tidak diperlukan.

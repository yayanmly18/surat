# Persuratan Teknik Lingkungan

Persuratan Teknik Lingkungan adalah prototipe portal persuratan digital untuk mahasiswa dan administrator. Mahasiswa dapat membuat pengajuan surat dan melihat statusnya. Administrator dapat meninjau pengajuan, mengelola data yang tampil, dan melihat ringkasan laporan.

## Fitur

### Mahasiswa

- Masuk, membuat akun, dan membuka alur lupa kata sandi (antarmuka prototipe).
- Melihat dashboard dan ringkasan status surat.
- Mengajukan surat pengantar magang, surat keterangan aktif, atau surat pengantar penelitian.
- Melihat riwayat, mencari pengajuan, memfilter status, dan membuka detail surat.
- Mendapatkan notifikasi perubahan status dan membaca panduan di Pusat Bantuan.

### Administrator

- Melihat ringkasan pengajuan dan antrean yang perlu ditinjau.
- Mencari serta memfilter pengajuan mahasiswa.
- Menyetujui atau menolak pengajuan; penolakan dapat disertai alasan.
- Melihat data mahasiswa dan ringkasan laporan berdasarkan jenis serta status surat.

## Use case

![Diagram use case Persuratan Teknik Lingkungan](public/diagram/use-case-persuratan.svg)

Diagram use case menunjukkan hubungan antara dua aktor dan layanan yang tersedia di portal:

- **Mahasiswa** dapat mengelola akun dan masuk, mengajukan surat, memeriksa riwayat serta status, melihat detail dan alasan penolakan, serta membuka notifikasi dan panduan.
- **Administrator** dapat melihat ringkasan pengajuan, meninjau lalu menyetujui atau menolak surat, mencari data mahasiswa, dan melihat laporan.

## Penjelasan flowchart

## Alur utama pengajuan surat

Mahasiswa mengirim pengajuan, lalu administrator meninjau dan memberi keputusan. Mahasiswa dapat melihat status dan alasan penolakan dari riwayat surat.

![Diagram alur pengajuan surat Persuratan Teknik Lingkungan](public/diagram/alur-pengajuan-surat.svg)

Flowchart menjelaskan proses dari pengajuan sampai keputusan admin:

1. Mahasiswa memilih jenis surat: magang, keterangan aktif, atau penelitian.
2. Mahasiswa mengisi data dan keperluan, memeriksa kembali, lalu mengirim pengajuan.
3. Pengajuan masuk ke antrean admin dengan status **Diproses**.
4. Admin meninjau pengajuan dan memilih keputusan.
5. Jika disetujui, mahasiswa melihat status **Disetujui**. Jika ditolak, alasan penolakan tampil pada detail surat dan mahasiswa dapat memperbaiki data dengan membuat pengajuan baru.

## Teknologi dan arsitektur

- **Frontend:** React 19 dengan TypeScript dan JSX.
- **Build dan development server:** Vite 8.
- **Styling:** Tailwind CSS v4 melalui plugin Vite, dengan token tema di `src/index.css`.
- **Entrypoint:** `index.html` memuat `src/main.tsx`; file tersebut mengimpor CSS global dan merender `src/App.tsx`.
- **UI dan alur aplikasi:** sebagian besar komponen, navigasi, data contoh, dan state prototipe berada di `src/App.tsx`.
- **Penyimpanan:** role login demo disimpan di `sessionStorage`. Data pengajuan menggunakan state React dan data contoh di memori.

Saat ini aplikasi adalah **prototipe frontend**. Belum ada API/backend, database, autentikasi sungguhan, pengiriman email reset kata sandi, atau penyimpanan pengajuan permanen. Data pengajuan baru akan kembali ke data contoh ketika halaman dimuat ulang. Tombol masuk hanya mensimulasikan perpindahan ke ruang mahasiswa atau admin.

## Menjalankan aplikasi

Persyaratan: Node.js dan npm.

```bash
npm install
npm run dev
```

Perintah lain:

```bash
npm run build      # membuat build produksi di dist/
npm run preview    # melihat hasil build produksi
npm run format     # memformat kode dengan oxfmt
```

## Struktur proyek

```text
index.html          # shell HTML Vite
src/
  main.tsx          # entrypoint React
  App.tsx           # halaman, komponen, navigasi, dan state prototipe
  index.css         # Tailwind, token tema, dan style global
public/diagram/     # gambar diagram use case dan alur aplikasi
```

## Rute antarmuka

- `/login` — masuk mahasiswa
- `/register` — formulir pendaftaran prototipe
- `/forgot-password` — antarmuka pemulihan akun prototipe
- `/admin/login` — masuk administrator
- `/mahasiswa` — ruang mahasiswa setelah simulasi masuk
- `/admin` — ruang administrator setelah simulasi masuk

Navigasi halaman utama di dalam aplikasi memakai state React; tidak semua nama menu memiliki URL tersendiri.

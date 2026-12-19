# SIREK - Halaman Pendaftaran Lowongan

Sistem Rekrutmen SDM Kesehatan
Dinas Kesehatan Kabupaten Kutai Kartanegara

Pendaftaran lowongan SDM Kesehatan dilayani melalui dua jalur resmi:

- Email    : dinaskesehatan.kukar@gmail.com
- WhatsApp : 082130275800 (format internasional: 6282130275800)

## Struktur halaman (dashboard)

Dashboard utama (index.html) menampilkan **2 pilihan formasi**. Masing-masing
tombol/kartu mengarah ke dashboard masing-masing yang berbeda:

1. **TUGSUS** -> lowongan-tugsus-2027.html (dashboard terpisah)
2. **BLUD**   -> lowongan-blud-puskesmas.html (dashboard terpisah)

Kedua dashboard menggunakan mekanisme pendaftaran yang sama (email/WhatsApp),
lengkap dengan persyaratan dokumen dan tips pendaftaran.

## Isi paket

| File | Fungsi |
|------|--------|
| index.html | Dashboard UTAMA pendaftaran: info pendaftaran, 2 pilihan formasi (TUGSUS & BLUD), jalur email/WhatsApp, persyaratan dokumen, tombol pengumuman hasil seleksi |
| pengumuman-config.js | KONFIGURASI URL dokumen pengumuman (Google Drive). Satu-satunya file yang diubah administrator untuk mengganti tautan pengumuman |
| lowongan-tugsus-2027.html | Dashboard TUGSUS: gambaran program Tugsus Daerah 2027, 5 jenis unit penempatan, rumpun tenaga, 6 tahapan seleksi, rekap 17 formasi (35 kuota) di 17 unit kerja |
| lowongan-blud-puskesmas.html | Dashboard BLUD: daftar formasi BLUD Puskesmas/RS (4 unit kerja, 7 baris formasi, 8 kuota; sumber: LOWONGAN UNTUK FORMASI BLUD PUSKESMAS.pdf) |
| CNAME | Nama domain kustom GitHub Pages: sirek.sdmkdinkeskukar.org |
| .nojekyll | Mematikan pemrosesan Jekyll agar file disajikan apa adanya |
| README.md | Ringkasan paket (file ini) |
| PANDUAN-DEPLOY.md | Langkah unggah ke GitHub dan pengaktifan domain |

## Pengumuman hasil seleksi (Dashboard Utama)

Pada Dashboard Utama (index.html), tepat di sebelah tombol **Persyaratan Dokumen**,
tersedia dua tombol pengumuman dengan urutan:

`Persyaratan Dokumen | Pengumuman Hasil Seleksi Berkas | Pengumuman Hasil Akhir`

Ketika diklik, tombol membuka jendela berisi:

- pratinjau dokumen PDF yang dapat dibaca langsung di browser;
- tombol **Buka di Tab Baru** sebagai cadangan;
- tombol **Download PDF** untuk mengunduh dokumen.

Alamat dokumen **tidak** diatur di dalam HTML, melainkan pada file
`pengumuman-config.js`:

| Variabel | Dokumen |
|----------|---------|
| `URL_PENGUMUMAN_SELEKSI_BERKAS` | Pengumuman Hasil Seleksi Berkas |
| `URL_PENGUMUMAN_HASIL_AKHIR` | Pengumuman Hasil Akhir |

Cara mengisi: buka PDF di Google Drive -> Bagikan -> "Siapa saja yang memiliki
link" (Pembaca) -> salin tautan -> tempel di antara tanda kutip pada variabel
tersebut -> simpan dan unggah `pengumuman-config.js`. Selama variabel dibiarkan
kosong (`""`), sistem menampilkan pemberitahuan "Dokumen pengumuman belum
tersedia. Silakan periksa kembali secara berkala."

## Persyaratan dokumen lamaran (sama di ketiga halaman)

1. Surat lamaran pekerjaan
2. STR asli
3. Ijazah asli
4. Transkrip nilai asli
5. KTP
6. Pas foto terbaru ukuran 4 x 6 cm dengan latar belakang biru

Seluruh dokumen disampaikan kepada Dinas Kesehatan Kabupaten Kutai Kartanegara
melalui jalur pendaftaran email atau WhatsApp di atas.

## Dashboard TUGSUS (lowongan-tugsus-2027.html)

- Gambaran program Penugasan Khusus (Tugsus) Daerah Tahun 2027.
- Unit kerja penempatan: RSUD Dayaku Raja (Kota Bangun), RSUD Aji Muhammad
  Idris (Muara Badak), UPTD Puskesmas, PSC 119 (Tenggarong), UPTD Labkesda
  dan Elektromedis.
- Rumpun tenaga: medis, kesehatan profesional, vokasi, teknis pendukung.
- Tahapan seleksi: pendaftaran -> seleksi administrasi -> CBT -> wawancara
  -> penetapan hasil -> pemberkasan & penugasan.
- Rekapitulasi 17 formasi (35 kuota) dan rincian lowongan per unit kerja
  (RSUD Aji Muhammad Idris, RSUD Dayaku Raja, UPTD Labkesda dan Elektromedik,
  12 UPTD Puskesmas, PSC 119 Kutai Kartanegara).
- Jadwal & rincian formasi 2027 mengikuti pengumuman resmi
  (dinkes.kukarkab.go.id) + imbauan anti-percaloan.

## Dashboard BLUD (lowongan-blud-puskesmas.html)

- Daftar formasi BLUD Puskesmas/RS: UPTD Puskesmas Teluk Dalam, UPTD Badak
  Baru, UPTD Bunga Jadi, UPTD Handil Baru (Apoteker, Dokter Umum, Dokter
  Gigi, Perekam Medis - total 8 kuota).

## Navigasi antar-dashboard

- Dashboard utama -> kartu TUGSUS & kartu BLUD.
- Dashboard TUGSUS -> tombol "Halaman Utama SIREK" + tautan ke dashboard BLUD.
- Dashboard BLUD -> tombol "Halaman Utama SIREK" + tautan ke dashboard TUGSUS.

## Catatan teknis

- Ketiga halaman berdiri sendiri: satu file HTML per halaman, CSS & JS
  inline, tanpa dependensi eksternal.
- Tidak ada koneksi database: formulir online diganti jalur email/WhatsApp,
  sehingga data pelamar tersimpan dan sistem SIREK lain tidak tersentuh.

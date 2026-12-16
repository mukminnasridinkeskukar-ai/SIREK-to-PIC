# SIREK - Halaman Pendaftaran Lowongan

Sistem Rekrutmen SDM Kesehatan
Dinas Kesehatan Kabupaten Kutai Kartanegara

Pendaftaran lowongan SDM Kesehatan dilayani melalui dua jalur resmi:

- Email    : dinaskesehatan.kukar@gmail.com
- WhatsApp : 082130275800 (format internasional: 6282130275800)

## Isi paket

| File               | Fungsi                                                                 |
|--------------------|------------------------------------------------------------------------|
| index.html         | Halaman pendaftaran lowongan, siap tayang (CSS & JS sudah inline): info pendaftaran, jalur email/WhatsApp, persyaratan dokumen, rekap formasi (17 formasi, 35 kuota), rincian lowongan 17 unit kerja, dan info Tugsus Daerah 2027 |
| CNAME              | Nama domain kustom GitHub Pages: sirek.sdmkdinkeskukar.org             |
| .nojekyll          | Mematikan pemrosesan Jekyll agar file disajikan apa adanya             |
| README.md          | Ringkasan paket (file ini)                                             |
| PANDUAN-DEPLOY.md  | Langkah unggah ke GitHub dan pengaktifan domain                        |

## Persyaratan dokumen lamaran yang tercantum di halaman

1. Surat lamaran pekerjaan
2. STR asli
3. Ijazah asli
4. Transkrip nilai asli
5. KTP
6. Pas foto terbaru ukuran 4 x 6 cm dengan latar belakang biru

Seluruh dokumen disampaikan kepada Dinas Kesehatan Kabupaten Kutai Kartanegara
melalui jalur pendaftaran email atau WhatsApp di atas.

## Formasi dan lowongan (bagian bawah halaman)

- Tombol cepat Formasi dan Lowongan tersedia di samping tombol Persyaratan Dokumen.
- Rekapitulasi formasi: 17 formasi, 35 kuota lowongan, di 17 unit kerja
  (RSUD Aji Muhammad Idris, RSUD Dayaku Raja, UPTD Labkesda dan Elektromedik,
  12 UPTD Puskesmas, dan PSC 119 Kutai Kartanegara).
- Rincian lowongan per unit kerja disajikan dalam tabel lengkap dengan kolom:
  unit kerja, formasi lowongan, pendidikan, dan kuota.

## Penugasan Khusus (Tugsus) Daerah Tahun 2027

- Section di bagian paling bawah halaman (id="tugsus"), diakses dari tombol
  "Tugsus Daerah 2027" pada bagian hero.
- Berisi gambaran program, unit kerja penempatan (RSUD Dayaku Raja, RSUD Aji
  Muhammad Idris, UPTD Puskesmas, PSC 119, UPTD Labkesda dan Elektromedis),
  rumpun tenaga yang dibutuhkan, dan tahapan seleksi.
- Rincian formasi, kualifikasi, jumlah kebutuhan, dan jadwal pendaftaran
  Tahun 2027 mengikuti pengumuman resmi Dinas Kesehatan; halaman mengarahkan
  pelamar ke dinkes.kukarkab.go.id serta jalur email/WhatsApp.

## Catatan teknis

- Halaman berdiri sendiri: satu file HTML, tanpa dependensi eksternal.
- Tidak ada koneksi database: formulir online diganti jalur email/WhatsApp,
  sehingga data pelamar tersimpan dan sistem SIREK lain tidak tersentuh.

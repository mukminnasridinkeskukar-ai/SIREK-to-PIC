# Panduan Deploy ke GitHub Pages - sirek.sdmkdinkeskukar.org

Paket ini sudah lengkap untuk langsung diunggah. Pilih salah satu Opsi A atau Opsi B,
kemudian lanjutkan ke bagian "Aktifkan GitHub Pages + domain kustom".

## Opsi A - Unggah lewat situs GitHub (tanpa instalasi program)

1. Buka https://github.com dan masuk dengan akun mukminnasridinkeskukar-ai.
2. Buka repositori mukminnasridinkeskukar-ai.github.io.
   - Jika belum ada: klik New repository -> Repository name: mukminnasridinkeskukar-ai.github.io
     -> pilih Public -> Create repository.
3. Klik Add file -> Upload files.
4. Ekstrak zip ini di komputer, lalu seret index.html, pengumuman-config.js,
   lowongan-tugsus-2027.html, lowongan-blud-puskesmas.html, CNAME, README.md,
   dan PANDUAN-DEPLOY.md ke area unggah.
   - Catatan: file .nojekyll (berawalan titik) tidak bisa dipilih lewat dialog unggah
     web GitHub. File ini opsional untuk situs statis seperti ini, jadi boleh dilewati.
     Jika memakai git (Opsi B), .nojekyll otomatis ikut terunggah.
   - Wajib: pengumuman-config.js harus ikut diunggah. Tanpa file ini, tombol
     pengumuman tetap tampil namun selalu menampilkan pemberitahuan "belum tersedia".
5. Klik Commit changes, isi pesan commit, misal: "Dashboard 2 pilihan formasi: TUGSUS & BLUD".
6. Tunggu 1-2 menit, lalu buka https://sirek.sdmkdinkeskukar.org

## Opsi B - Lewat git di komputer

Jalankan di folder hasil ekstrak zip ini:

    git init
    git add .
    git commit -m "Dashboard 2 pilihan formasi: TUGSUS & BLUD"
    git branch -M main
    git remote add origin https://github.com/mukminnasridinkeskukar-ai/mukminnasridinkeskukar-ai.github.io.git
    git push -u origin main

PENTING soal login:

- GitHub TIDAK lagi menerima password akun. Saat diminta password, gunakan
  Personal Access Token: GitHub -> Settings -> Developer settings ->
  Personal access tokens -> Generate new token -> centang repo.
- Alternatif lebih mudah: pasang GitHub CLI lalu jalankan gh auth login satu kali.

Masalah push yang sering terjadi:

- Ditolak "fetch first": jalankan git pull --rebase origin main, lalu push ulang.
- Proyek berisi node_modules atau file besar: buat .gitignore berisi node_modules/,
  .next/, dist/, .env sebelum git add, lalu git rm -r --cached node_modules jika sudah tersimpan.
- Remote belum ada: git remote add origin <alamat repositori> seperti contoh di atas.
- Identitas git belum diset: git config --global user.name "Nama" dan
  git config --global user.email "email@contoh.com".

## Aktifkan GitHub Pages + domain kustom

1. Di repositori: Settings -> Pages.
2. Source: Deploy from a branch -> Branch: main -> Folder: / (root) -> Save.
3. Masih di menu Pages: pada Custom domain isi sirek.sdmkdinkeskukar.org -> Save.
   - DNS domain Anda sudah benar (terverifikasi: sirek mengarah ke
     mukminnasridinkeskukar-ai.github.io), sehingga cek DNS cepat lolos.
4. Setelah centang DNS muncul, aktifkan Enforce HTTPS. Sertifikat SSL diterbitkan
   otomatis (beberapa menit sampai 1 jam).
5. File CNAME pada paket ini menjaga domain kustom tidak terhapus saat commit berikutnya.

## Verifikasi akhir

- Buka https://sirek.sdmkdinkeskukar.org -> dashboard utama tampil dengan
  section "Pilih Dashboard Formasi Lowongan" berisi 2 kartu: Tugsus Daerah 2027
  dan BLUD Puskesmas/RS.
- Klik kartu TUGSUS -> terbuka lowongan-tugsus-2027.html: gambaran program 2027,
  unit penempatan, tahapan seleksi, rekap 17 formasi (35 kuota), dan tabel rincian
  17 unit kerja.
- Klik kartu BLUD -> terbuka lowongan-blud-puskesmas.html: tabel formasi BLUD
  (4 unit kerja, 8 kuota).
- Dari dashboard TUGSUS/BLUD, tombol "Halaman Utama SIREK" kembali ke index.html;
  tautan silang antar-dashboard juga tersedia di catatan bagian lowongan.
- Klik KIRIM LAMARAN VIA EMAIL -> aplikasi email terbuka dengan tujuan
  dinaskesehatan.kukar@gmail.com sudah terisi (sama di ketiga halaman).
- Klik HUBUNGI VIA WHATSAPP -> WhatsApp terbuka ke 6282130275800.
- Cek tampilan di HP: 2 kartu pilihan tersusun vertikal dan muncul bar tombol
  cepat Email/WhatsApp di bawah layar.
- Pada Dashboard Utama, tiga tombol dokumen tampil berurutan:
  Persyaratan Dokumen | Pengumuman Hasil Seleksi Berkas | Pengumuman Hasil Akhir.
- Klik salah satu tombol pengumuman:
  - bila URL belum diisi -> muncul pemberitahuan "Dokumen pengumuman belum
    tersedia. Silakan periksa kembali secara berkala.";
  - bila URL sudah diisi -> dokumen PDF tampil di jendela pratinjau dan tombol
    Download PDF dapat digunakan.

## Mengganti dokumen pengumuman

1. Buka file `pengumuman-config.js` (di root repositori, satu folder dengan index.html).
2. Isi variabel `URL_PENGUMUMAN_SELEKSI_BERKAS` dan/atau
   `URL_PENGUMUMAN_HASIL_AKHIR` dengan tautan Google Drive yang sudah dibagikan
   ke "Siapa saja yang memiliki link" (hak akses Pembaca).
3. Commit dan tunggu 1-2 menit (GitHub Pages), lalu muat ulang halaman.
   Bila perubahan belum terlihat, tunggu maksimal 10 menit atau muat ulang
   dengan Ctrl+F5.

## Jika masih 404

1. Pastikan repositori PUBLIK (GitHub Pages paket gratis hanya melayani repo publik).
2. Pastikan ketiga file HTML berada di ROOT repositori, bukan di dalam subfolder.
3. Cek tab Actions di repositori untuk melihat status build Pages.
4. Tunggu 1-5 menit, lalu muat ulang dengan Ctrl+F5 atau buka jendela incognito.
5. Jika repositori sudah berisi file SIREK lain, cukup pastikan ada index.html di root;
   pengaturan DNS dan domain tidak perlu diubah.

## Catatan DNS (opsional)

- Record A domain utama sdmkdinkeskukar.org saat ini mencampur IP GitHub Pages
  (185.199.108.153 - 185.199.111.153) dan IP Vercel (216.198.79.1). Gunakan salah
  satu platform saja agar tidak konflik.
- Subdomain sirek sudah benar dan tidak perlu diubah.

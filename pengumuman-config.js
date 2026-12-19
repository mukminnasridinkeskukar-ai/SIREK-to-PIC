/* ==========================================================================
   SIREK — KONFIGURASI PENGUMUMAN
   Dinas Kesehatan Kabupaten Kutai Kartanegara
   --------------------------------------------------------------------------
   File ini adalah SATU-SATUNYA tempat yang perlu diubah oleh administrator
   untuk mengganti / memperbarui tautan dokumen pengumuman. Struktur HTML,
   CSS, dan JavaScript aplikasi TIDAK perlu disentuh.

   CARA MENGGANTI URL:
   1. Buka dokumen PDF pengumuman di Google Drive (https://drive.google.com).
   2. Klik "Bagikan" (Share) -> pilih "Siapa saja yang memiliki link"
      (Anyone with the link) -> hak akses "Pembaca" (Viewer) -> Salin tautan.
      PENTING: bila hak akses dibatasi ("Dibatasi"), pelamar akan diminta
      meminta akses dan dokumen tidak dapat ditampilkan di SIREK.
   3. Tempel (paste) tautan tersebut ke antara tanda kutip pada variabel
      di bawah ini, lalu simpan file dan unggah kembali ke server.
   4. Muat ulang halaman (tunggu +/- 10 menit bila situs sudah online).

   FORMAT TAUTAN YANG DIKENALI (semuanya otomatis dikonversi):
   - https://drive.google.com/file/d/FILE_ID/view?usp=sharing
   - https://drive.google.com/open?id=FILE_ID
   - https://drive.google.com/uc?id=FILE_ID
   - https://drive.google.com/file/d/FILE_ID/preview
   - Tautan langsung ke file PDF di hosting lain (mis. https://.../file.pdf)

   BIARKAN KOSONG ("") APABILA DOKUMEN BELUM TERSEDIA.
   SIREK akan menampilkan pemberitahuan:
   "Dokumen pengumuman belum tersedia. Silakan periksa kembali secara berkala."
   ========================================================================== */

window.SIREK_PENGUMUMAN_CONFIG = {

  /* ------------------------------------------------------------------------
     1) PENGUMUMAN HASIL SELEKSI BERKAS
     ------------------------------------------------------------------------
     Contoh pengisian:
     URL_PENGUMUMAN_SELEKSI_BERKAS: "https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/view?usp=sharing",
     ------------------------------------------------------------------------ */
  URL_PENGUMUMAN_SELEKSI_BERKAS: "https://drive.google.com/file/d/1apJQyF9-bELalBgp5aaOuDeFWU4ULs0x/view?usp=sharing",

  /* ------------------------------------------------------------------------
     2) PENGUMUMAN HASIL AKHIR
     ------------------------------------------------------------------------ */
  URL_PENGUMUMAN_HASIL_AKHIR: "",

  /* ------------------------------------------------------------------------
     3) PESAN SISTEM
     ------------------------------------------------------------------------
     Pesan ini tampil di dalam jendela pratinjau ketika URL masih kosong atau
     dokumen belum dapat diakses. Dapat disesuaikan tanpa mengubah kode aplikasi.
     ------------------------------------------------------------------------ */
  PESAN_BELUM_TERSEDIA: "Dokumen pengumuman belum tersedia. Silakan periksa kembali secara berkala.",
  PESAN_URL_TIDAK_VALID: "Tautan dokumen pengumuman belum diatur dengan benar. Silakan hubungi administrator SIREK.",
  PESAN_TIDAK_BISA_DIAKSES: "Dokumen tidak dapat ditampilkan. Silakan coba buka di tab baru atau unduh terlebih dahulu."
};

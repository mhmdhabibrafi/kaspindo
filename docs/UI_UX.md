# Penyempurnaan UI/UX KASPINDO

Tanggal: 18 September 2026.

## Perubahan

- Sistem tampilan bersama: latar netral, warna hijau dengan kontras lebih jelas, kartu dan formulir lebih ringkas, jarak konsisten, serta fokus keyboard yang terlihat.
- Navigasi: menu tablet mengikuti breakpoint sidebar, pencarian menu desktop/ponsel, penanda halaman aktif, akses kasir untuk admin, dan label navigasi Bahasa Indonesia.
- Login: isian mendukung password manager, tombol tampil/sembunyikan kata sandi, dan tautan pendaftaran langsung yang berjalan tanpa rewrite.
- Tabel: area gulir dapat difokuskan dengan keyboard, nama area tabel, dan petunjuk gulir hanya ketika kolom melebihi ruang yang tersedia.
- Formulir/dialog: label terhubung ke isian, nama dialog untuk pembaca layar, pesan keberhasilan/error sebagai status, dan ukuran isian yang nyaman pada ponsel.
- Kasir: kategori aktif lebih jelas, foto produk jika tersedia, jumlah hasil pencarian, pesan hasil kosong dengan reset, tombol jumlah dengan label produk, dan tombol bayar tetap terlihat pada ponsel. Filter tidak lagi merusak tata letak kartu; Enter pada tombol jumlah tidak membuka pembayaran.
- Dashboard/laporan: teks instruksi lebih singkat, grafik bernama untuk pembaca layar, dan grafik QRIS pemilik tidak menunjukkan 100% ketika belum ada pembayaran.
- PWA: versi cache dan warna tema diperbarui; ada pemberitahuan ketika browser kehilangan koneksi.
- Folder `pos_flutter` dikeluarkan dari proyek ke Recycle Bin. Roadmap berfokus pada web responsif/PWA. README diperbaiki sesuai PHP native yang benar-benar digunakan.

## Validasi

Pengujian menggunakan salinan aplikasi dan MariaDB terpisah di `scratch/`, port database 33317. Aplikasi operasional, `.env`, dan `storage/` asli tidak dipakai untuk data pengujian.

- Pemeriksaan sintaks: 147 file PHP serta JavaScript UI dan service worker.
- Hasil akhir Playwright: **10 lulus, 2 dilewati** (integrasi eksternal), durasi sekitar 2,6 menit. Tidak ada error JavaScript pada pemeriksaan halaman per peran.
- Halaman admin diperiksa pada lebar 320, 768, 1000, dan 1440 px; halaman pemilik, kasir, dan superadmin pada 390 dan 1440 px.
- Pemeriksaan browser meliputi halaman publik, akses empat peran, pencarian, menu, formulir edit, dialog, serta transaksi tunai dari buka shift hingga tutup shift.
- Screenshot browser memakai data demo dari database terpisah; bukan data operasional.
- Hash berkas `app/` dan `public/` cocok dengan salinan aplikasi yang diuji.

Integrasi eksternal (Telegram, Drive/backup eksternal, AI, custom domain), pembayaran QRIS, printer, dan deployment produksi tidak diuji dalam pengerjaan UI ini. Aset Bootstrap/Tailwind/font/ikon masih memakai CDN; PWA belum menyediakan transaksi offline.

## Pratinjau

- [Login](screenshots/login.png)
- [Dashboard admin](screenshots/dashboard.png)
- [Produk desktop](screenshots/produk.png) / [ponsel](screenshots/produk-mobile.png)
- [Kasir desktop](screenshots/kasir.png) / [ponsel](screenshots/kasir-mobile.png)
- [Dashboard pemilik](screenshots/owner.png)
- [Superadmin desktop](screenshots/superadmin.png) / [ponsel](screenshots/superadmin-mobile.png)

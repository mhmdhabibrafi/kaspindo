# Catatan Rilis Sistem (Changelog)
**KASPINDO — Kasir Pintar Indonesia**

Semua perubahan dan pembaruan penting pada sistem KASPINDO dicatat dalam dokumen ini.

---

## [1.2.0] - 2026-09-18
### Ditambahkan
- Integrasi branding resmi **KASPINDO — Kasir Pintar Indonesia**.
- Tata letak seimbang (*2-column balanced grid*) pada halaman Informasi Toko.
- Tombol intip kata sandi (*toggle visibility*) responsif pada halaman login.

### Diubah
- **Transformasi Single-Store POS**: Mengeliminasi seluruh modul multi-tenant, approval mitra, dan kode referral agar sistem beroperasi mandiri untuk satu toko.
- **Penyempurnaan Antarmuka (UI/UX)**:
  - Redesain halaman login dengan logo *borderless* yang bersih dan kartu berukuran proporsional (`420px`).
  - Redesain topbar profil dengan avatar bundar minimalis dan tombol keluar yang menyatu.
  - Penataan sidebar yang terpusat (*center logo*), penghapusan kotak pencarian menu yang berlebih, dan penyembunyian scrollbar visual browser.
- **Dokumentasi Formal**: Pembaruan dokumentasi resmi sistem, panduan instalasi, dan spesifikasi arsitektur oleh Muhammad Habib Rafi.

### Dihapus
- File boilerplate open-source yang tidak relevan (`CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`).
- Halaman registrasi publik mitra (`store_register.php`, `daftar-mitra.php`).
- Pembatasan domain mitra dan validasi toko multi-tenant pada alur login.

---

## [1.1.0] - 2026-01-13
### Keamanan
- Penguatan sesi pengguna, perlindungan token CSRF, pembatasan percobaan login (*rate limiting*), dan pencatatan audit log.
- Migrasi hash kata sandi legacy ke standar Bcrypt otomatis.

### Point of Sale & Operasional
- Token idempotensi untuk pencegahan duplikasi pembayaran.
- Manajemen stok aman dan dukungan cetak struk termal 58mm / 80mm.
- Pencatatan alasan pada pembatalan atau pengembalian transaksi.
- Ekspor laporan penjualan ke format CSV dan perbaikan notifikasi Telegram.

---

© 2026 Muhammad Habib Rafi. All rights reserved.

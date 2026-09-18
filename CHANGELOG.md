# Catatan Rilis Sistem (Changelog)
**KASPINDO — Kasir Pintar Indonesia**

Semua perubahan dan pembaruan penting pada sistem KASPINDO dicatat dalam dokumen ini.

---

## [1.0.0] - 2026-09-18 — Rilis Perdana (Inaugural Release)
Rilis stabil perdana sistem Point of Sale (POS) mandiri **KASPINDO — Kasir Pintar Indonesia** yang dikembangkan oleh **Muhammad Habib Rafi**.

### Fitur Utama
- **Arsitektur POS Mandiri (*Single-Store*)**: Sistem Point of Sale mandiri untuk satu toko tunggal tanpa dependensi multi-tenant atau server eksternal.
- **Terminal Transaksi Cepat (POS)**: Penjualan kasir kilat dengan kalkulasi kembalian otomatis, dukungan printer struk termal (58mm/80mm), dan ekspor struk PDF resmi.
- **Manajemen Shift & Rekonsiliasi Kas**: Buka/tutup shift kasir terintegrasi dengan pencatatan kas modal awal dan perhitungan selisih kas fisik vs sistem.
- **Katalog Produk & Inventori Real-Time**: Pengelompokan multi-kategori, pelacakan stok masuk/keluar, dan peringatan dini stok menipis (*low stock warning*).
- **Dashboard Eksekutif Pemilik Toko (Owner)**: Pemantauan omzet harian, tren penjualan, analisa laba kotor, serta ekspor laporan keuangan format PDF dan CSV.
- **Multi-Level Role Access Control**: 4 level hak akses terisolasi untuk Administrator, Pemilik Toko (Owner/Bos), Kasir Operasional, dan Superadmin.
- **Keamanan Berlapis Enterprise**: Prepared Statements PDO MySQL (100% perlindungan terhadap SQL Injection), Password Hashing Bcrypt, proteksi CSRF token, session hardening, rate limiting, dan audit logging.
- **Antarmuka Pengguna Modern & Bersih (UI/UX)**:
  - Halaman login *borderless* yang bersih dan proporsional dengan branding resmi **KASPINDO — Kasir Pintar Indonesia**.
  - Navigasi sidebar terpusat (*center logo*) tanpa scrollbar visual dan menu yang rapi.
  - Topbar profil minimalis dengan avatar melingkar dan tombol keluar yang menyatu.
  - Penataan halaman informasi toko dengan grid 2 kolom seimbang.

### Pelaporan Masalah & Kendala
- Semua pelaporan bug atau kendala operasional diarahkan ke: [https://github.com/mhmdhabibrafi/kaspindo/issues](https://github.com/mhmdhabibrafi/kaspindo/issues).

---

© 2026 Muhammad Habib Rafi. All rights reserved.

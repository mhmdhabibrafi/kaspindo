# Rencana Pengembangan Produk (Product Roadmap)
**KASPINDO — Kasir Pintar Indonesia**

Dokumen ini menguraikan tahapan rilis dan peta jalan pengembangan fungsionalitas sistem **KASPINDO (Kasir Pintar Indonesia)** yang dirancang oleh **Muhammad Habib Rafi**.

---

## 🎯 Visi Pengembangan
Menyediakan solusi kasir mandiri (*single-store*) yang andal, cepat, elegan, dan berstandar *enterprise* untuk pelaku usaha retail dan UMKM di Indonesia, dengan fokus pada kemandirian operasional, efisiensi waktu transaksi, dan akurasi pelaporan keuangan.

---

## 🚀 Tahapan Rilis

### Fase 1: Fondasi Sistem & Operasional Inti (Rilis Perdana - v1.0.0)
- [x] **Arsitektur POS Mandiri**: Penyederhanaan sistem menjadi toko tunggal (*single-store*) berkinerja tinggi tanpa ketergantungan multi-tenant.
- [x] **Terminal Transaksi Cepat**: Keranjang kasir interaktif dengan kalkulasi kembalian otomatis dan cetak struk 58mm/80mm.
- [x] **Manajemen Shift & Rekonsiliasi Kas**: Buka/tutup shift kasir dengan pencatatan selisih kas fisik vs sistem.
- [x] **Katalog & Stok Opname**: Manajemen inventori multi-kategori dan peringatan dini stok menipis.
- [x] **Keamanan Sistem**: Proteksi CSRF, enkripsi kata sandi Bcrypt, rate limiting, dan Prepared Statement PDO MySQL.
- [x] **Redesain Antarmuka Modern**: Navigasi minimalis, tata letak seimbang, dan halaman login *borderless* yang bersih.

### Fase 2: Integrasi Perangkat Keras & Analitik Lanjutan (v1.5.0)
- [ ] **Dukungan Barcode Scanner Fisik**: Optimalisasi pemindaian barcode USB / Bluetooth secara *plug-and-play* pada terminal kasir.
- [ ] **Laci Uang Otomatis (*Cash Drawer Trigger*)**: Pengiriman sinyal RJ11/ESC-POS untuk membuka laci kasir saat transaksi tunai selesai.
- [ ] **Grafik Analitik Interaktif**: Visualisasi tren penjualan mingguan/bulanan dan perbandingan jam ramai toko (*peak hours*).
- [ ] **Pemberitahuan Otomatis Telegram**: Laporan rekap kas harian terkirim langsung ke akun Telegram pemilik toko setiap penutupan toko.

### Fase 3: Peningkatan Layanan & Skalabilitas (v2.0.0)
- [ ] **Integrasi Pembayaran Digital Dinamis**: Pembuatan QRIS statis/dinamis yang tertera langsung pada layar kasir dan struk pembayaran.
- [ ] **Modul Program Loyalitas & Member VIP**: Skema diskon berjenjang dan akumulasi poin belanja bagi pelanggan setia toko.
- [ ] **Penyempurnaan PWA Luring Terbatas**: Caching katalog lokal untuk melihat data produk saat jaringan terputus sementara.
- [ ] **Modul Pencadangan Cloud Terjadwal**: Otomatisasi pengunggahan file backup basis data terenkripsi ke media penyimpanan aman.

---

## 📬 Saluran Masukan & Pelaporan Masalah

Saran pengembangan fitur baru atau laporan kendala dapat diajukan melalui:
- **Pelaporan Masalah**: [https://github.com/mhmdhabibrafi/kaspindo/issues](https://github.com/mhmdhabibrafi/kaspindo/issues)
- **Pengembang**: **Muhammad Habib Rafi** ([@mhmdhabibrafi](https://github.com/mhmdhabibrafi))
- **Lisensi**: Proprietary Software — © 2026 Muhammad Habib Rafi. All rights reserved.

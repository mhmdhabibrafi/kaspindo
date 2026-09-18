# KASPINDO — Kasir Pintar Indonesia
**Modern, High-Performance & Secure Single-Store Point of Sale (POS) System**

[![Author](https://img.shields.io/badge/Author-Muhammad%20Habib%20Rafi-087f5b?style=flat-square)](https://github.com/mhmdhabibrafi)
[![Release](https://img.shields.io/badge/Release-v1.0.0-087f5b?style=flat-square&logo=github)](https://github.com/mhmdhabibrafi/kaspindo/releases/tag/v1.0.0)
[![Issues](https://img.shields.io/badge/Issues-Report%20Here-2563eb?style=flat-square&logo=github)](https://github.com/mhmdhabibrafi/kaspindo/issues)
[![PHP Version](https://img.shields.io/badge/PHP-%3E%3D%208.1-777bb4?style=flat-square&logo=php&logoColor=white)](https://www.php.net/)
[![Database](https://img.shields.io/badge/Database-MySQL%20%2F%20MariaDB-4479a1?style=flat-square&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![Architecture](https://img.shields.io/badge/Architecture-Single--Store%20POS-056345?style=flat-square)](#-tentang-kaspindo)
[![License](https://img.shields.io/badge/License-Proprietary-red?style=flat-square)](LICENSE)

---

## 📌 Tentang KASPINDO

**KASPINDO (Kasir Pintar Indonesia)** adalah perangkat lunak sistem *Point of Sale* (POS) dan manajemen toko mandiri berbasis web yang dikembangkan oleh **Muhammad Habib Rafi**. 

Aplikasi ini dirancang secara khusus untuk menjawab kebutuhan operasional retail, minimarket, kafe, dan UMKM yang menginginkan sistem kasir **berdiri sendiri (*standalone single-store*)**, berkecepatan tinggi, aman, dan dapat diandalkan tanpa ketergantungan pada server pihak ketiga ataupun biaya langganan multi-tenant yang rumit.

Dibangun menggunakan arsitektur **PHP 8.x Native dengan PDO MySQL**, KASPINDO menawarkan performa eksekusi instan dengan jejak memori yang sangat efisien (*zero framework bloat*), sehingga ideal untuk dijalankan pada server lokal toko (seperti XAMPP / local intranet server) maupun server cloud VPS.

---

## 🖼️ Tampilan Antarmuka (Interface Showcase)

| Halaman Login Minimalis | Dashboard Administrator |
| :---: | :---: |
| ![Login KASPINDO](docs/screenshots/login.png) | ![Dashboard Admin](docs/screenshots/dashboard.png) |

| Terminal Kasir (POS) | Monitoring Eksekutif (Owner) |
| :---: | :---: |
| ![Terminal POS](docs/screenshots/kasir.png) | ![Dashboard Owner](docs/screenshots/owner.png) |

---

## 🚀 Fitur Utama Sistem

### 1. Terminal Kasir & Transaksi (Point of Sale)
- **Katalog Penjualan Cepat**: Navigasi produk visual berdasarkan kategori dengan pencarian cepat instan.
- **Kalkulasi Otomatis**: Perhitungan subtotal, diskon item, total belanja, nominal bayar, dan uang kembalian secara *real-time*.
- **Cetak Struk Transaksi**: Mendukung format printer termal standar (58mm dan 80mm) serta ekspor struk PDF.
- **Token Idempotensi**: Menjamin transaksi aman dari risiko duplikasi pembayaran akibat penekanan ganda.

### 2. Manajemen Shift & Rekonsiliasi Kasir
- **Buka & Tutup Shift**: Kasir mencatat modal kas awal sebelum melayani transaksi.
- **Verifikasi Kas Fisik**: Sistem menghitung total penjualan tunai dan mencocokkan dengan kas fisik akhir untuk mendeteksi selisih (surplus/defisit).
- **Rekapitulasi Shift**: Riwayat shift tersimpan rapi untuk audit operasional harian.

### 3. Inventori & Manajemen Produk
- **Manajemen Katalog**: Tambah, ubah, dan kategorikan produk dengan harga beli (HPP), harga jual, dan stok.
- **Peringatan Stok Menipis (*Low Stock Alert*)**: Notifikasi otomatis ketika stok produk berada di bawah ambang batas minimum.
- **Penyesuaian Stok**: Pencatatan stok opname dan riwayat pergerakan stok barang.

### 4. Analitik & Laporan Keuangan Eksekutif (Owner)
- **Executive Dashboard**: Ringkasan omzet harian, total transaksi, tren penjualan mingguan/bulanan, dan margin laba.
- **Ekspor Laporan**: Fitur ekspor laporan transaksi dan kas ke format **PDF resmi** dan **CSV/Excel** untuk pembukuan.
- **Produk Terlaris (*Top Selling Products*)**: Analisa produk dengan perputaran paling cepat.

### 5. Multi-Level Role Access Control
Sistem dilengkapi pembagian hak akses terisolasi untuk 4 level peran:
1. **Administrator (`admin`)**: Pengendali penuh operasional toko, katalog barang, manajemen kasir/user, dan identitas toko.
2. **Pemilik Toko (`owner`)**: Pemantau performa bisnis, laporan penjualan, analitik laba rugi, dan audit operasional.
3. **Kasir (`kasir`)**: Akses khusus transaksi POS, buka/tutup shift kasir, cetak struk, dan riwayat transaksi pribadi.
4. **Superadmin (`superadmin`)**: Pemeliharaan teknis sistem, backup database, audit log, dan monitoring kesehatan server.

### 6. Keamanan Berlapis (Enterprise Security)
- **Prepared Statements PDO**: Menjamin 100% perlindungan terhadap ancaman *SQL Injection*.
- **Bcrypt Password Hashing**: Perlindungan kredensial pengguna dengan algoritma hashing standar industri.
- **CSRF Token Protection**: Setiap pengiriman formulir dan transaksi dilindungi token anti-pemalsuan.
- **Rate Limiting & Session Hardening**: Mencegah serangan *brute force* pada halaman autentikasi dan isolasi sesi pengguna.
- **Audit Trail Logging**: Pencatatan riwayat setiap tindakan penting yang dilakukan oleh staf di dalam sistem.

---

## 🛠️ Spesifikasi Teknologi

- **Bahasa Pemrograman**: PHP 8.1+ (Native OOP & PDO)
- **Database**: MySQL 8.0+ / MariaDB 10.4+
- **Antarmuka (Frontend)**: HTML5 Semantic, Vanilla CSS Modern Design System, Bootstrap 5.3, utilitas Tailwind CSS, dan Lucide Icons
- **Pencetakan Dokumen**: FPDF Engine untuk generasi berkas struk dan laporan keuangan PDF
- **Pengujian Kualitas**: Node.js Playwright untuk pengujian otomatis *End-to-End* (E2E) dan alur transaksi kasir

---

## 💻 Panduan Instalasi & Menjalankan Sistem

### Persyaratan Lingkungan
- Web Server: Apache 2.4+ / Nginx / PHP Built-in Server
- PHP Version: `>= 8.1`
- Ekstensi PHP yang Wajib Aktif: `pdo_mysql`, `mbstring`, `fileinfo`, `gd` (opsional untuk gambar)
- Database: MySQL atau MariaDB (misal: XAMPP)

### Langkah-langkah Setup (XAMPP / Lokal)

1. **Unduh / Clone Repositori**:
   ```bash
   git clone https://github.com/mhmdhabibrafi/kaspindo.git
   ```
   Tempatkan folder di direktori server web Anda (contoh: `D:\xampp\htdocs\kaspindo`).

2. **Konfigurasi Environment**:
   Salin file konfigurasi contoh menjadi `.env`:
   ```bash
   copy .env.example .env
   ```
   Sesuaikan parameter database di file `.env`:
   ```ini
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_NAME=kaspindo
   DB_USER=root
   DB_PASS=
   ```

3. **Inisialisasi Database**:
   - Buka phpMyAdmin atau MySQL CLI.
   - Buat database baru bernama `kaspindo` dengan collation `utf8mb4_unicode_ci`.
   - Impor skema dasar dari:
     ```text
     database/schema.sql
     ```
   - Aplikasi akan otomatis mengecek dan menerapkan migrasi skema lanjutan saat sistem pertama kali diakses.

4. **Akses Aplikasi Melalui Browser**:
   - Jika menggunakan XAMPP Apache:
     ```text
     http://localhost/kaspindo/public/login.php
     ```
   - Atau menggunakan PHP Development Server bawaan:
     ```bash
     php -S 127.0.0.1:8000 -t public
     ```
     dan buka `http://127.0.0.1:8000/login.php`.

---

## 🔑 Kredensial Pengguna Awal

Sistem menyediakan 4 akun siap pakai untuk verifikasi alur kerja seluruh peran:

| Peran (Role) | Username | Password Default | Akses Utama |
|---|---|---|---|
| **Administrator** | `admin` | `admin123` | Dashboard Toko, Produk, Kategori, Stok, Kasir, Laporan Kas |
| **Pemilik Toko (Bos)** | `owner` | `bos123` | Dashboard Eksekutif, Laporan Penjualan, Rekap Omzet, Audit |
| **Kasir Operasional** | `kasir` | `kasir123` | Point of Sale (POS), Buka/Tutup Shift Kasir, Cetak Struk |
| **Superadmin** | `superadmin` | `superadmin123` | Perawatan Sistem, Backup Database, Audit Log, System Health |

> **Perhatian**: Untuk implementasi di lingkungan bisnis nyata, segera ubah seluruh kata sandi bawaan melalui menu Manajemen Pengguna.

---

## 📂 Struktur Direktori Proyek

```text
kaspindo/
├── app/
│   ├── auth/            # Logika autentikasi dan middleware sesi
│   ├── config/          # Konfigurasi aplikasi dan database
│   ├── helpers/         # Utility functions (auth, format, audit, pdf, shift)
│   ├── lang/            # Berkas kamus bahasa (i18n)
│   ├── lib/             # Pustaka internal (FPDF untuk dokumen PDF)
│   ├── models/          # Model data domain (User, Product, Transaction, Category)
│   └── views/           # Template antarmuka (Admin, Kasir, Bos, Layouts)
├── database/
│   ├── migrations/      # Skrip migrasi skema database bertahap
│   └── schema.sql       # Struktur skema tabel MySQL lengkap
├── docs/
│   └── screenshots/     # Dokumentasi visual antarmuka aplikasi
├── public/
│   ├── assets/          # Aset gambar, logo toko, dan ikon aplikasi
│   ├── css/             # Lembar gaya utama (style.css)
│   ├── js/              # Logika frontend interaktif (ui.js)
│   ├── admin.php        # Gerbang utama operasional admin
│   ├── bos.php          # Gerbang utama laporan eksekutif pemilik toko
│   ├── kasir.php        # Terminal transaksi kasir (POS)
│   └── login.php        # Gerbang autentikasi sistem
├── storage/             # Penyimpanan log sistem, sesi, dan cadangan database
├── tests/               # Pengujian fungsional dan E2E browser (Playwright)
├── .env.example         # Template konfigurasi environment
├── LICENSE              # Informasi lisensi hak cipta
└── README.md            # Dokumentasi formal sistem KASPINDO
```

## 📬 Saluran Pelaporan Masalah & Bantuan

Untuk pelaporan kendala teknis, bug, atau pertanyaan implementasi sistem:
- **Pelaporan Masalah**: [https://github.com/mhmdhabibrafi/kaspindo/issues](https://github.com/mhmdhabibrafi/kaspindo/issues)
- **Pengembang**: **Muhammad Habib Rafi** ([@mhmdhabibrafi](https://github.com/mhmdhabibrafi))

---

## 👤 Pengembang & Hak Cipta

**KASPINDO (Kasir Pintar Indonesia)** dirancang dan dikembangkan oleh:

- **Pengembang**: **Muhammad Habib Rafi**
- **GitHub**: [@mhmdhabibrafi](https://github.com/mhmdhabibrafi)
- **Hak Cipta**: © 2026 Muhammad Habib Rafi. All rights reserved.

Perangkat lunak ini dilindungi oleh ketentuan lisensi *proprietary*. Penggunaan, modifikasi, dan instalasi operasional diatur di bawah lisensi resmi pencipta.

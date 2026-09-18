# KASPINDO — Sistem POS UMKM & Retail

Aplikasi kasir berbasis web untuk transaksi, shift, produk, stok, pelanggan, promo, retur, laporan, dan pengelolaan toko. Tampilan responsif dapat digunakan di desktop, tablet, dan ponsel. Pengembangan berfokus pada web dan PWA.

## Teknologi

- PHP 8.x native dengan PDO MySQL; bukan Laravel.
- MySQL / MariaDB.
- Template PHP, Bootstrap 5, utilitas Tailwind, dan JavaScript.
- Playwright untuk pengujian browser.

## Menjalankan lokal

1. Aktifkan PHP dengan ekstensi `pdo_mysql`, `mbstring`, `fileinfo`, dan MySQL/MariaDB.
2. Salin `.env.example` ke `.env` hanya jika `.env` belum ada. Atur `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, dan `DB_PASS` untuk database yang sesuai.
3. Untuk instalasi **baru pada database kosong**, impor `database/schema.sql`. Jangan impor ulang ke database operasional. Aplikasi menjalankan pembaruan skema otomatis ketika login/akses halaman terautentikasi.
4. Untuk pengembangan lokal, gunakan `APP_URL=http://127.0.0.1:8000`, `APP_FORCE_HTTPS=0`, dan kosongkan `APP_BASE_PATH`. Pengaturan domain publik pada contoh `.env` perlu disesuaikan.
5. Jalankan:

   ```powershell
   php -S 127.0.0.1:8000 -t public
   ```

6. Buka `http://127.0.0.1:8000/login.php`. Gunakan akun yang sudah tersedia. `database/seed.php` menyediakan akun/data demo dan hanya untuk database pengembangan terpisah; ganti sandi akun demo sebelum pemakaian nyata.

Untuk Apache, arahkan document root ke `public/` atau gunakan aturan `.htaccess` proyek untuk instalasi subfolder. Alias seperti `/daftar-mitra` memerlukan rewrite Apache; server bawaan PHP dapat menggunakan `store_register.php` secara langsung.

Tidak ada langkah Composer, Artisan, atau build NPM untuk menjalankan aplikasi. Bootstrap, Tailwind, font, dan ikon saat ini diambil dari CDN sehingga pemuatan tampilannya memerlukan koneksi internet. PWA tidak menyediakan transaksi offline.

## Pengujian

```powershell
npm.cmd ci
npx.cmd playwright install chromium
$env:E2E_BASE_URL='http://127.0.0.1:8000'
npm.cmd run test:e2e
```

Lihat [panduan pengujian](tests/e2e/README.md) untuk kredensial per peran dan tes transaksi. Jalankan tes yang menulis data hanya pada database pengujian. Hasil penyempurnaan UI dan batas pengujiannya dicatat di [catatan UI/UX](docs/UI_UX.md).

## Struktur

- `public/`: endpoint web/API, aset, dan PWA.
- `app/`: autentikasi, model, helper, dan template tampilan.
- `database/`: skema dan skrip data demo.
- `storage/`: data runtime, log, dan backup; jangan dihapus saat pembaruan UI.
- `tests/e2e/`: tes browser.

Lihat [roadmap](ROADMAP.md), [panduan kontribusi](CONTRIBUTING.md), dan [lisensi MIT](LICENSE).

# Kebijakan Keamanan Sistem (Security Policy)
**KASPINDO — Kasir Pintar Indonesia**

Keamanan data operasional, integritas transaksi, dan kerahasiaan informasi bisnis adalah prioritas utama dalam pengembangan sistem **KASPINDO (Kasir Pintar Indonesia)**.

---

## 🛡️ Standar Keamanan Internal

Sistem KASPINDO mengimplementasikan standar keamanan teknis berlapis:

1. **Injeksi SQL (SQL Injection Protection)**:
   Semua komunikasi database menggunakan *Prepared Statements* melalui driver PDO MySQL. Tidak ada input pengguna yang digabungkan langsung ke dalam kueri SQL mentah.

2. **Pemalsuan Permintaan Antarsitus (CSRF Protection)**:
   Setiap permintaan `POST` yang mengubah status sistem (transaksi, modifikasi produk, manajemen user) dilindungi oleh token CSRF unik berbasis sesi.

3. **Keamanan Kredensial Pengguna**:
   Seluruh kata sandi di-hash menggunakan algoritma **Bcrypt** dengan salt acak yang aman. Kata sandi mentah tidak pernah disimpan di database atau dicatat dalam log sistem.

4. **Isolasi Hak Akses (Role-Based Access Control)**:
   Sistem memvalidasi peran pengguna pada setiap endpoint untuk memastikan tidak ada eskalasi hak akses atau akses tidak sah ke modul manajerial.

5. **Mitigasi Brute Force**:
   Mekanisme pembatasan laju percobaan (*rate limiting*) aktif pada rute autentikasi untuk melindungi akun dari serangan tebak kata sandi otomatis.

---

## 🔒 Pelaporan Masalah & Kerentanan

Jika Anda menemukan kendala teknis, bug, atau potensi kerentanan keamanan pada sistem ini:

- Laporkan temuan secara resmi melalui:
  - **Pelaporan Masalah**: [https://github.com/mhmdhabibrafi/kaspindo/issues](https://github.com/mhmdhabibrafi/kaspindo/issues)
  - **Pengembang**: **Muhammad Habib Rafi** ([@mhmdhabibrafi](https://github.com/mhmdhabibrafi))

Setiap laporan yang masuk akan segera ditinjau dan ditindaklanjuti dengan prioritas penanganan terbaik.

---

Hak Cipta © 2026 Muhammad Habib Rafi. All rights reserved.

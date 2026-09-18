<?php

declare(strict_types=1);

require_once __DIR__ . '/../app/config/app.php';

// Sistem berjalan sebagai toko tunggal (Single Store POS), pendaftaran mitra dinonaktifkan.
header('Location: ' . base_url('login.php'));
exit;

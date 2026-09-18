<?php

declare(strict_types=1);

require_once __DIR__ . '/../app/auth/login.php';
require_once __DIR__ . '/../app/helpers/format_helper.php';

$title = 'Login KASPINDO';
$hideTopbar = true;
require_once __DIR__ . '/../app/views/layouts/header.php';
?>

<div class="kp-auth">
    <div class="kp-auth-shell row justify-content-center w-100 m-0">
        <div class="col-12 d-flex justify-content-center">
            <div class="kp-card kp-auth-card p-4 p-sm-5 w-100">
                <div class="text-center mb-4">
                    <div class="kp-logo-wrap mx-auto mb-3">
                        <img src="<?php echo e(base_url('assets/images/logo.jpg')); ?>" alt="KASPINDO">
                    </div>
                    <div class="kp-brand-title">KASPINDO</div>
                    <div class="kp-brand-subtitle">Kasir Pintar Indonesia</div>
                    <div class="pt-3 mt-3 border-t border-slate-100">
                        <h1 class="kp-login-title">Selamat datang kembali</h1>
                        <p class="kp-auth-subtitle">Masuk untuk mengelola toko dan transaksi Anda.</p>
                    </div>
                </div>
                <?php if (!empty($errors)): ?>
                    <div class="alert alert-danger py-2 px-3 mb-4 rounded-3 text-sm">
                        <?php foreach ($errors as $error): ?>
                            <div><?php echo e($error); ?></div>
                        <?php endforeach; ?>
                    </div>
                <?php endif; ?>

                <form method="POST">
                    <?php echo csrf_field(); ?>
                    <div class="mb-3">
                        <label for="username" class="form-label text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5 d-block">Username</label>
                        <input type="text" id="username" name="username" class="form-control kp-input rounded-3" value="<?php echo e($oldUsername ?? ''); ?>" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="Masukkan username" required>
                    </div>
                    <div class="mb-4">
                        <label for="password" class="form-label text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5 d-block">Kata sandi</label>
                        <div class="kp-password-field">
                            <input type="password" id="password" name="password" class="form-control kp-input rounded-3" autocomplete="current-password" placeholder="Masukkan kata sandi" required>
                            <button type="button" class="kp-password-toggle" data-password-toggle aria-controls="password" aria-label="Tampilkan kata sandi" aria-pressed="false"><span class="material-icons-outlined" aria-hidden="true">visibility</span></button>
                        </div>
                    </div>
                    <button class="btn kp-btn-primary kp-btn-auth w-100 rounded-3" type="submit">
                        <span class="material-icons-outlined">login</span>
                        Masuk
                    </button>
                </form>
            </div>
        </div>
    </div>
</div>

<?php
require_once __DIR__ . '/../app/views/layouts/footer.php';
?>

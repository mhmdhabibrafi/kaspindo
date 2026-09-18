<?php

declare(strict_types=1);

require_once __DIR__ . '/../../../helpers/auth_helper.php';

$user = current_user();
$role = $user['role'] ?? 'guest';
$pageTitle = $pageTitle ?? $title ?? 'Dashboard';
$todayLabel = date('d M Y');
$roleLabel = $role !== 'guest' ? __('role.' . $role) : 'guest';
?>

<nav class="kp-topbar w-full bg-white border-b border-slate-100 sticky top-0 z-30" aria-label="Bilah navigasi utama">
    <div class="w-full px-6 py-3 flex justify-between items-center min-h-[64px]">
        <!-- Sisi Kiri: Menu Mobile, Judul Halaman & Tanggal -->
        <div class="flex items-center gap-3 sm:gap-4 min-w-0">
            <button class="kp-menu-toggle p-2 -ml-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors md:hidden" type="button" data-bs-toggle="offcanvas" data-bs-target="#sidebarDrawer" aria-controls="sidebarDrawer" aria-label="Buka menu navigasi">
                <i data-lucide="menu" class="w-5 h-5"></i>
            </button>
            <div class="min-w-0">
                <h1 class="text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-tight truncate m-0">
                    <?php echo e($pageTitle); ?>
                </h1>
                <p class="text-xs text-slate-400 font-medium m-0 mt-0.5">
                    <?php echo e($todayLabel); ?>
                </p>
            </div>
        </div>

        <!-- Sisi Kanan: Profil User Bersih & Tombol Keluar -->
        <div class="flex items-center gap-3 flex-shrink-0">
            <?php if ($user): ?>
                <!-- Profil Pengguna Minimalis & Elegan -->
                <div class="flex items-center gap-2.5 py-1">
                    <div class="w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 font-bold flex items-center justify-center text-xs ring-1 ring-emerald-600/20 shadow-xs flex-shrink-0">
                        <?php echo e(strtoupper(substr($user['name'] ?? 'U', 0, 1))); ?>
                    </div>
                    <div class="hidden sm:flex flex-col text-left leading-tight">
                        <span class="text-xs font-semibold text-slate-800"><?php echo e($user['name']); ?></span>
                        <span class="text-[11px] text-slate-400 font-medium capitalize mt-0.5"><?php echo e($roleLabel); ?></span>
                    </div>
                </div>

                <!-- Pemisah Halus -->
                <div class="hidden sm:block h-5 w-px bg-slate-200"></div>

                <!-- Tombol Keluar yang Bersih -->
                <a href="<?php echo e(base_url('logout.php')); ?>" class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-500 hover:text-red-600 hover:bg-red-50/80 transition-colors" title="Keluar dari akun" aria-label="Keluar">
                    <i data-lucide="log-out" class="w-4 h-4"></i>
                    <span class="hidden sm:inline">Keluar</span>
                </a>
            <?php endif; ?>
        </div>
    </div>
</nav>
<script>
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
</script>

const { test, expect } = require('@playwright/test');
const base = (process.env.E2E_BASE_URL || 'http://localhost/kaspindo/public').replace(/\/$/, '');
const url = (path) => `${base}/${path}`;

async function login(page, username, password) {
  await page.goto(url('login.php'));
  await page.getByLabel('Username', { exact: true }).fill(username);
  await page.getByLabel('Kata sandi', { exact: true }).fill(password);
  await page.getByRole('button', { name: 'Masuk', exact: true }).click();
  await expect(page.locator('.kp-topbar')).toBeVisible();
}

async function fitsViewport(page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  // Body overflow hiding must not conceal content outside the viewport.
  const overflow = await page.locator('main').evaluate((main) => [...main.querySelectorAll('h1,h2,h3,form,.card,.kp-card,.kp-filter-form')]
    .filter((el) => el.getClientRects().length && !el.closest('.offcanvas,.modal,.table-wrapper,.table-responsive'))
    .filter((el) => el.getBoundingClientRect().right > innerWidth + 2 || el.getBoundingClientRect().left < -2)
    .map((el) => el.className));
  expect(overflow).toEqual([]);
}

test('login fits mobile, password visibility and offline notice work', async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(url('login.php'));
  await fitsViewport(page);
  const password = page.getByLabel('Kata sandi', { exact: true });
  await password.fill('test-only');
  await page.getByRole('button', { name: 'Tampilkan kata sandi' }).click();
  await expect(password).toHaveAttribute('type', 'text');
  await page.getByRole('button', { name: 'Sembunyikan kata sandi' }).click();
  await expect(password).toHaveAttribute('type', 'password');
  await context.setOffline(true);
  await expect(page.locator('#connectionNotice')).toBeVisible();
  await context.setOffline(false);
  await expect(page.locator('#connectionNotice')).toBeHidden();
  await page.getByRole('link', { name: 'Daftar Mitra KASPINDO' }).click();
  await expect(page.getByRole('heading', { name: 'Pendaftaran Toko', exact: true })).toBeVisible();
  await fitsViewport(page);
});

test('admin modules, tablet navigation, product search and accessible dialogs', async ({ page }) => {
  test.skip(!process.env.E2E_ADMIN_USER || !process.env.E2E_ADMIN_PASS, 'Requires an isolated admin account.');
  test.setTimeout(240_000);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await login(page, process.env.E2E_ADMIN_USER, process.env.E2E_ADMIN_PASS);
  const routes = ['admin.php', 'admin_products.php', 'admin_categories.php', 'admin_inventory.php',
    'admin_customers.php', 'admin_users.php', 'admin_transactions.php', 'admin_refunds.php',
    'admin_promos.php', 'admin_store.php', 'admin_cash_report.php', 'admin_audit.php',
    'admin_notifications.php', 'admin_ai_assistant.php', 'shift.php', 'kasir.php'];
  for (const route of routes) {
    const response = await page.goto(url(route));
    expect(response.status(), route).toBe(200);
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('body')).not.toContainText(/Fatal error|Warning:|Uncaught/);
    for (const width of [320, 768, 1000, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await fitsViewport(page);
    }
  }

  await page.goto(url('admin_products.php'));
  for (const width of [320, 768, 1000]) {
    await page.setViewportSize({ width, height: 900 });
    if (width < 992) {
      await page.getByRole('button', { name: 'Buka menu navigasi' }).click();
      await expect(page.locator('#sidebarDrawer')).toBeVisible();
      await page.locator('#sidebarDrawer [data-menu-search]').fill('zz-no-menu');
      await expect(page.locator('#sidebarDrawer .kp-menu-empty')).toBeVisible();
      await page.locator('#sidebarDrawer [data-menu-search]').fill('produk');
      await expect(page.locator('#sidebarDrawer nav a:visible')).toHaveCount(1);
      await page.getByRole('button', { name: 'Tutup menu', exact: true }).click();
      await expect(page.locator('#sidebarDrawer')).toBeHidden();
    } else {
      await expect(page.locator('.kp-sidebar')).toBeVisible();
    }
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.locator('#sidebarToggle').click();
  await expect(page.locator('html')).toHaveClass(/kp-sidebar-collapsed/);
  await page.locator('#sidebarToggle').click();
  await expect(page.locator('html')).not.toHaveClass(/kp-sidebar-collapsed/);
  await page.getByRole('button', { name: 'Tambah Produk', exact: true }).click();
  await expect(page.locator('#modalProductCreate')).toBeVisible();
  await expect(page.locator('#modalProductCreate')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.locator('#modalProductCreate')).toBeHidden();

  for (const [list, edit] of [['admin_products.php', 'admin_product_edit.php'], ['admin_categories.php', 'admin_category_edit.php'], ['admin_users.php', 'admin_user_edit.php']]) {
    await page.goto(url(list));
    const href = await page.locator(`main a[href*="${edit}?"]`).first().getAttribute('href');
    await page.goto(href);
    await expect(page.locator('main form')).toBeVisible();
    await page.setViewportSize({ width: 320, height: 900 });
    await fitsViewport(page);
  }
  await page.setViewportSize({ width: 1440, height: 900 });

  await page.goto(url('kasir.php'));
  await page.getByTestId('product-search').fill('zz-no-product');
  await expect(page.locator('#catalogEmpty')).toBeVisible();
  await page.getByRole('button', { name: 'Reset pencarian' }).click();
  await expect(page.locator('#catalogEmpty')).toBeHidden();
  await expect(page.getByTestId('product-card').first()).toHaveCSS('display', 'flex');
  const plus = page.locator('[data-testid="qty-plus"]:not([disabled])').first();
  await plus.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#cartPanel')).toBeHidden();
  await expect(page.getByTestId('product-card').first().locator('[id^="qty-view-"]')).toHaveText('1');
  await page.getByRole('button', { name: 'Ringkasan', exact: true }).click();
  await expect(page.locator('#cartPanel')).toBeVisible();
  expect(errors).toEqual([]);
});

for (const [role, pages] of Object.entries({
  BOS: ['bos.php', 'bos_items.php', 'admin_products.php', 'admin_users.php', 'admin_store.php', 'shift.php', 'kasir.php'],
  KASIR: ['kasir.php', 'shift.php', 'kasir_history.php'],
  SUPERADMIN: ['superadmin_store_requests.php', 'superadmin_store_requests.php?focus=referrals',
    'superadmin_store_requests.php?focus=requests', 'superadmin_store_requests.php?focus=stores',
    'superadmin_store_requests.php?focus=maintenance', 'superadmin_users.php', 'admin_audit.php',
    'admin_notifications.php', 'admin_ai_assistant.php', 'superadmin_backup.php', 'system_health.php'],
})) {
  test(`${role} pages remain usable on mobile and desktop`, async ({ page }) => {
    test.skip(!process.env[`E2E_${role}_USER`] || !process.env[`E2E_${role}_PASS`], 'Requires role credentials.');
    test.setTimeout(180_000);
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await login(page, process.env[`E2E_${role}_USER`], process.env[`E2E_${role}_PASS`]);
    for (const route of pages) {
      const response = await page.goto(url(route));
      expect(response.status(), route).toBe(200);
      await expect(page.locator('.kp-topbar')).toBeVisible();
      await expect(page.locator('body')).not.toContainText(/Fatal error|Warning:|Uncaught/);
      for (const width of [390, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await fitsViewport(page);
      }
    }
    expect(errors).toEqual([]);
  });
}

/* Shared progressive enhancements; forms still submit through their existing handlers. */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-menu-search]').forEach((input) => {
    const nav = input.parentElement.querySelector('nav');
    const empty = document.createElement('p');
    empty.className = 'kp-menu-empty';
    empty.textContent = 'Menu tidak ditemukan. Coba kata lain.';
    empty.hidden = true;
    empty.setAttribute('role', 'status');
    nav.after(empty);
    input.addEventListener('input', () => {
      const query = input.value.trim().toLocaleLowerCase('id');
      let count = 0;
      nav.querySelectorAll('a').forEach((link) => {
        const label = link.querySelector('span:last-child').textContent.toLocaleLowerCase('id');
        link.hidden = !label.includes(query);
        if (!link.hidden) count++;
      });
      empty.hidden = count > 0;
    });
  });

  document.querySelectorAll('[data-password-toggle]').forEach((button) => {
    const input = document.getElementById(button.getAttribute('aria-controls'));
    button.addEventListener('click', () => {
      const visible = input.type === 'password';
      input.type = visible ? 'text' : 'password';
      button.setAttribute('aria-pressed', String(visible));
      button.setAttribute('aria-label', visible ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
      button.querySelector('span').textContent = visible ? 'visibility_off' : 'visibility';
    });
  });

  // Associate existing adjacent labels without changing submitted field names.
  document.querySelectorAll('label:not([for])').forEach((label, index) => {
    const field = label.nextElementSibling;
    if (!field?.matches('input, select, textarea')) return;
    if (!field.id) field.id = `kp-field-${index}`;
    label.htmlFor = field.id;
  });

  document.querySelectorAll('.table-wrapper, .table-responsive').forEach((wrapper) => {
    wrapper.tabIndex = 0;
    wrapper.setAttribute('role', 'region');
    const title = wrapper.closest('.card, .kp-card')?.querySelector('h2, h3, .card-title');
    wrapper.setAttribute('aria-label', title?.textContent.trim() || 'Tabel data, geser untuk melihat kolom lainnya');
    const hint = document.createElement('p');
    hint.className = 'kp-table-hint';
    hint.textContent = 'Geser tabel ke samping untuk melihat kolom lainnya →';
    wrapper.before(hint);
    const sync = () => { hint.hidden = wrapper.scrollWidth <= wrapper.clientWidth + 1; };
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(sync).observe(wrapper);
    sync();
  });

  document.querySelectorAll('.alert').forEach((alert) => {
    alert.setAttribute('role', alert.matches('.alert-danger, .alert-error') ? 'alert' : 'status');
  });
  document.querySelectorAll('.modal, .offcanvas').forEach((dialog) => {
    const title = dialog.querySelector('.modal-title, .offcanvas-title, h2, h3, h4, h5');
    if (title && !dialog.hasAttribute('aria-labelledby') && !dialog.hasAttribute('aria-label')) {
      dialog.setAttribute('aria-label', title.textContent.trim());
    }
  });
  document.querySelectorAll('.material-icons-outlined, svg.lucide').forEach((icon) => {
    icon.setAttribute('aria-hidden', 'true');
  });

  const notice = document.getElementById('connectionNotice');
  const syncConnection = () => { if (notice) notice.hidden = navigator.onLine; };
  window.addEventListener('online', syncConnection);
  window.addEventListener('offline', syncConnection);
  syncConnection();
});

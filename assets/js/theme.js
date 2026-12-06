(() => {
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let preference;
  let button;

  try {
    preference = localStorage.getItem('theme');
  } catch { /* Storage is optional. */ }

  function applyTheme() {
    const dark = preference === 'dark-mode' || (preference !== 'light-mode' && system.matches);
    document.documentElement.classList.toggle('dark', dark);
    if (button) {
      button.setAttribute('aria-pressed', String(dark));
      button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    }
  }

  applyTheme();
  system.addEventListener('change', applyTheme);
  window.addEventListener('storage', event => {
    if (event.key === 'theme' || event.key === null) {
      preference = event.newValue;
      applyTheme();
    }
  });
  document.addEventListener('DOMContentLoaded', () => {
    button = document.getElementById('theme-button');
    if (!button) return;
    applyTheme();
    button.hidden = false;
    button.addEventListener('click', () => {
      preference = document.documentElement.classList.contains('dark') ? 'light-mode' : 'dark-mode';
      applyTheme();
      try {
        localStorage.setItem('theme', preference);
      } catch { /* The choice still applies on this page. */ }
    });
  });
})();

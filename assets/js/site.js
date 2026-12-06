const root = document.documentElement;
const menu = document.getElementById('menu-button');
const theme = document.getElementById('theme-button');

root.classList.add('interactive');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
});
document.querySelector('.sidebar').addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.offsetWidth && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});

function applyTheme(dark) {
  root.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed', String(dark));
}
try {
  applyTheme(localStorage.getItem('theme') === 'dark-mode');
} catch { /* Storage is optional. */ }
theme.addEventListener('click', () => {
  const dark = !root.classList.contains('dark');
  applyTheme(dark);
  try {
    localStorage.setItem('theme', dark ? 'dark-mode' : 'light-mode');
  } catch { /* Keep the selected appearance for this visit. */ }
});

document.addEventListener('click', async event => {
  if (!event.target.matches('.copy-btn')) return;
  const button = event.target;
  const citation = button.closest('.citation').querySelector('pre');
  try {
    await navigator.clipboard.writeText(citation.textContent);
    button.textContent = 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(citation);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    button.textContent = 'Citation selected';
  }
});

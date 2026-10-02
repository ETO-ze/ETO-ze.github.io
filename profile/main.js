const root = document.documentElement;
const themeButton = document.querySelector('[data-theme-toggle]');
const media = window.matchMedia('(prefers-color-scheme: dark)');
function currentTheme() { return root.dataset.theme || (media.matches ? 'dark' : 'light'); }
function updateThemeLabel() {
  const dark = currentTheme() === 'dark';
  themeButton.setAttribute('aria-label', dark ? '切换到浅色主题' : '切换到深色主题');
  themeButton.title = dark ? '切换到浅色主题' : '切换到深色主题';
  themeButton.setAttribute('aria-pressed', String(dark));
}
updateThemeLabel();
media.addEventListener('change', updateThemeLabel);
themeButton.addEventListener('click', () => {
  root.dataset.theme = currentTheme() === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('duskrain-theme', root.dataset.theme); } catch {}
  updateThemeLabel();
});
document.querySelector('[data-copy-email]').addEventListener('click', async () => {
  const status = document.querySelector('[data-copy-status]');
  try {
    await navigator.clipboard.writeText('prdusk.com@gmail.com');
    status.textContent = '邮箱已复制';
  } catch {
    status.textContent = '请手动复制：prdusk.com@gmail.com';
  }
});

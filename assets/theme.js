// Runs in <head>, before the page is drawn, so a saved dark choice never flashes white.
const root = document.documentElement;
let saved; try { saved = localStorage.getItem('theme'); } catch {}
// Phones colour the browser bar from this tag, so it follows the theme.
const bar = document.querySelector('meta[name="theme-color"]');
const paint = dark => {
  if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
  if (bar) bar.content = dark ? '#10141d' : '#f6f3ec';
};
paint(saved === 'dark');
document.addEventListener('DOMContentLoaded', () => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'theme';
  b.setAttribute('aria-label', root.lang === 'ar' ? 'الوضع الداكن' : 'Dark mode');
  b.setAttribute('aria-pressed', root.dataset.theme === 'dark');
  b.innerHTML = '<svg class="moon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/></svg>';
  b.onclick = () => {
    const dark = root.dataset.theme !== 'dark';
    paint(dark);
    b.setAttribute('aria-pressed', dark);
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
  };
  document.body.prepend(b);
});

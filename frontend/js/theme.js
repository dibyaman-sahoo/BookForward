// Dark / light theme switch.
// A saved choice wins; with no saved choice the page follows the device setting (see css/base.css).
const KEY = 'bf.theme';
const META_COLOR = { dark: '#0d1120', light: '#f6f3ec' };
const root = document.documentElement;
const prefersLight = matchMedia('(prefers-color-scheme: light)');

const saved = () => { try { const v = localStorage.getItem(KEY); return v === 'light' || v === 'dark' ? v : null; } catch { return null; } };
const persist = (t) => { try { localStorage.setItem(KEY, t); } catch { /* storage unavailable: choice lasts for this visit */ } };

export function currentTheme() {
  const a = root.getAttribute('data-theme');
  if (a === 'light' || a === 'dark') return a;
  return prefersLight.matches ? 'light' : 'dark';
}

function paint(btn) {
  const theme = currentTheme();
  const next = theme === 'dark' ? 'light' : 'dark';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META_COLOR[theme]);
  if (!btn) return;
  btn.textContent = theme === 'dark' ? '☀' : '🌙';   // shows the theme you will switch to
  btn.setAttribute('aria-label', `Switch to ${next} mode`);
  btn.title = `Switch to ${next} mode`;
}

export function initTheme(btn) {
  const s = saved();
  if (s) root.setAttribute('data-theme', s);
  paint(btn);
  btn?.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    persist(next);
    paint(btn);
  });
  // Without a saved choice, keep following the device setting.
  prefersLight.addEventListener?.('change', () => { if (!saved()) paint(btn); });
}

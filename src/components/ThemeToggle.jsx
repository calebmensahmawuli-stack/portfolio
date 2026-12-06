import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  // Starts as "light" on the server and in the first browser render so they match exactly,
  // then syncs with the theme that theme-init.js already applied. Icons are switched by CSS.
  const [theme, setTheme] = useState('light');
  useEffect(() => { setTheme(document.documentElement.dataset.theme || 'light'); }, []);

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch { /* storage blocked: choice just won't persist */ }
    setTheme(next);
  }

  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-pressed={theme === 'dark'}>
      <span className="sr-only">Dark theme</span>
      <svg className="i-moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
      <svg className="i-sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}

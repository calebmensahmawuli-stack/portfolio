import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../data/content.js';
import ThemeToggle from './ThemeToggle.jsx';

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Escape closes the phone menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={close}>{site.shortName}</Link>

        <nav id="site-nav" aria-label="Main" className={`nav ${open ? 'is-open' : ''}`}>
          <ul>
            {site.nav.map((item) => (
              <li key={item.id}>
                {/* Items with a "path" are separate pages; the others scroll to a section on the home page. */}
                <Link to={item.path ? item.path : { pathname: '/', hash: `#${item.id}` }} onClick={close}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="site-nav"
                  onClick={() => setOpen((o) => !o)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  );
}

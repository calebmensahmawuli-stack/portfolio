import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Things that fade and slide in as they scroll into view.
const TARGETS = [
  '.section h2', '.section .section-intro', '.about-grid', '.skills > div',
  '.project-grid > li', '.research-grid > li', '.pubs > li', '.timeline > li',
  '.post-list > li', '.contact-grid', '.resume-row', '.all-posts',
].join(',');

// Progressive enhancement: the server-rendered page is fully visible. This hook only hides
// things that are BELOW the fold once JavaScript runs, then reveals them on scroll.
// It does nothing for visitors who prefer reduced motion.
export function useReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const els = Array.from(document.querySelectorAll(TARGETS));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen
      // Stagger siblings slightly so grids and timelines cascade.
      const idx = Array.prototype.indexOf.call(el.parentElement.children, el);
      el.style.setProperty('--reveal-delay', `${Math.min(idx, 5) * 90}ms`);
      el.classList.add('reveal');
      io.observe(el);
    });

    return () => {
      io.disconnect();
      els.forEach((el) => el.classList.remove('reveal', 'is-visible'));
    };
  }, [pathname]);
}

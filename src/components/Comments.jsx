import { useRef, useState } from 'react';
import { giscus } from '../data/comments.js';

// Reader comments through giscus (GitHub Discussions). Nothing is loaded from giscus.app
// until the reader presses the button, which keeps pages fast and private.
export default function Comments() {
  const { repo, repoId, category, categoryId } = giscus;
  const [state, setState] = useState('idle');   // idle | loading | ready | error
  const box = useRef(null);
  if (!repo || !repoId || !category || !categoryId) return null;   // not set up: show nothing

  function load() {
    setState('loading');
    if (box.current) box.current.innerHTML = '';
    const s = document.createElement('script');
    s.src = 'https://giscus.app/client.js';
    s.async = true;
    s.crossOrigin = 'anonymous';
    Object.entries({
      'data-repo': repo, 'data-repo-id': repoId, 'data-category': category, 'data-category-id': categoryId,
      'data-mapping': 'pathname', 'data-strict': '0', 'data-reactions-enabled': '1', 'data-emit-metadata': '0',
      'data-input-position': 'bottom', 'data-lang': 'en',
      'data-theme': document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
    }).forEach(([k, v]) => s.setAttribute(k, v));
    s.onload = () => setState('ready');
    s.onerror = () => setState('error');
    box.current.appendChild(s);
  }

  return (
    <section className="comments" aria-labelledby="comments-title">
      <h2 id="comments-title">Comments</h2>
      {state === 'idle' && (
        <>
          <p>Comments are hosted on GitHub. You need a GitHub account to write one.</p>
          <button type="button" className="btn btn--ghost" onClick={load} aria-expanded="false">Show comments</button>
        </>
      )}
      {state === 'loading' && <p role="status">Loading comments…</p>}
      {state === 'error' && (
        <div role="alert">
          <p>The comments couldn't be loaded. Check your connection and try again.</p>
          <button type="button" className="btn btn--ghost" onClick={load}>Try again</button>
        </div>
      )}
      <div ref={box} className="giscus-box" />
    </section>
  );
}

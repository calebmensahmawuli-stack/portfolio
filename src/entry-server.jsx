import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import { beginHeadCapture, endHeadCapture, headToHtml } from './head.js';

// Called by scripts/prerender.mjs once per page at build time.
// `data.postBodies` carries the text of journal posts, so each post page is built with its full content.
export function render(url, data = {}) {
  globalThis.__POST_BODIES__ = data.postBodies || {};
  beginHeadCapture();
  const html = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
  const head = endHeadCapture();
  return { html, ...(head ? headToHtml(head) : { titleHtml: '', tagsHtml: '' }) };
}

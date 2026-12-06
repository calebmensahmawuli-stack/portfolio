import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import { beginHeadCapture, endHeadCapture, headToHtml } from './head.js';

// Called by scripts/prerender.mjs once per page at build time.
export function render(url) {
  beginHeadCapture();
  const html = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
  const head = endHeadCapture();
  return { html, ...(head ? headToHtml(head) : { titleHtml: '', tagsHtml: '' }) };
}

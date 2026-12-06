// Builds a page's <head> tags, writes them as HTML at build time (so crawlers see them),
// and keeps them updated in the browser when the visitor navigates.
import { SITE_URL } from './siteUrl.js';
import { site } from './data/content.js';

const IMAGE = { path: '/og-image.png', width: 1200, height: 630 };

export function buildHead({ title, description, path = '/', type = 'website', noindex = false, jsonLd = null }) {
  const url = SITE_URL + (path === '/' ? '/' : path.replace(/\/$/, ''));
  const desc = description.length > 160 ? description.slice(0, 157).trimEnd() + '…' : description;
  const image = SITE_URL + IMAGE.path;
  const imageAlt = `${site.name}, ${site.title}`;
  const metas = [
    ['name', 'description', desc],
    ['name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow'],
    ['property', 'og:type', type],
    ['property', 'og:site_name', site.name],
    ['property', 'og:title', title],
    ['property', 'og:description', desc],
    ['property', 'og:url', url],
    ['property', 'og:image', image],
    ['property', 'og:image:width', String(IMAGE.width)],
    ['property', 'og:image:height', String(IMAGE.height)],
    ['property', 'og:image:alt', imageAlt],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', desc],
    ['name', 'twitter:image', image],
    ['name', 'twitter:image:alt', imageAlt],
  ];
  return { title, metas, canonical: url, jsonLd };
}

// ---- Server side: collect the head while a page renders ----
let captured = null;
export const beginHeadCapture = () => { captured = null; };
export const capture = (head) => { captured = head; };
export const endHeadCapture = () => { const c = captured; captured = null; return c; };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function headToHtml(h) {
  const tags = h.metas.map(([kind, name, content]) => `<meta ${kind}="${esc(name)}" content="${esc(content)}" />`);
  tags.push(`<link rel="canonical" href="${esc(h.canonical)}" />`);
  if (h.jsonLd) {
    // "<" is escaped so the data can never close the script tag early.
    tags.push(`<script type="application/ld+json" data-seo>${JSON.stringify(h.jsonLd).replace(/</g, '\\u003c')}</script>`);
  }
  return { titleHtml: `<title>${esc(h.title)}</title>`, tagsHtml: tags.join('\n    ') };
}

// ---- Browser side: update the existing tags ----
export function applyHead(h) {
  document.title = h.title;
  for (const [kind, name, content] of h.metas) {
    let el = document.head.querySelector(`meta[${kind}="${name}"]`);
    if (!el) { el = document.createElement('meta'); el.setAttribute(kind, name); document.head.appendChild(el); }
    el.setAttribute('content', content);
  }
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
  link.href = h.canonical;

  let ld = document.head.querySelector('script[data-seo]');
  if (h.jsonLd) {
    if (!ld) { ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.setAttribute('data-seo', ''); document.head.appendChild(ld); }
    ld.textContent = JSON.stringify(h.jsonLd);
  } else if (ld) {
    ld.remove();
  }
}

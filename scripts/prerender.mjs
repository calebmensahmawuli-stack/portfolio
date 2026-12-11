// After `vite build`, turns every page into real HTML (so search engines and link previews can read it),
// and writes sitemap.xml and robots.txt. Run automatically by `npm run build`.
import { createServer } from 'vite';
import fs from 'node:fs/promises';
import path from 'node:path';
import { resolveSiteUrl } from './site-url.mjs';

const dist = path.resolve('dist');
const siteUrl = resolveSiteUrl();
const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');

for (const marker of ['<!--head-tags-->', '<!--app-html-->']) {
  if (!template.includes(marker)) throw new Error(`dist/index.html is missing ${marker}`);
}

// Preload the two main font files so text appears faster.
const assets = await fs.readdir(path.join(dist, 'assets'));
const preload = assets
  .filter((f) => /(fraunces|source-sans-3)-latin-wght-normal.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('\n    ');

// Journal posts: the list (for the sitemap) and each post's text.
let posts = [];
try { posts = JSON.parse(await fs.readFile('src/data/posts.index.json', 'utf8')); } catch { /* no posts yet */ }
const postBodies = {};
for (const p of posts) {
  postBodies[p.slug] = JSON.parse(await fs.readFile(path.join('public/posts-data', `${p.slug}.json`), 'utf8')).html;
}

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.jsx');
  const { projects } = await vite.ssrLoadModule('/src/data/sections.js');

  const pages = [
    { url: '/', file: 'index.html', inSitemap: true },
    { url: '/journal', file: 'journal/index.html', inSitemap: true },
    { url: '/roadmap', file: 'roadmap/index.html', inSitemap: true },
    ...projects.map((p) => ({ url: `/projects/${p.slug}`, file: `projects/${p.slug}/index.html`, inSitemap: true })),
    ...posts.map((p) => ({ url: `/journal/${p.slug}`, file: `journal/${p.slug}/index.html`, inSitemap: true, lastmod: p.date, slug: p.slug })),
    { url: '/404', file: '404.html', inSitemap: false },
  ];

  for (const page of pages) {
    const { html, titleHtml, tagsHtml } = render(page.url, { postBodies });
    let out = template
      .replace(/<title>.*?<\/title>/s, () => titleHtml || '<title>Page not found</title>')
      .replace('<!--head-tags-->', () => `${preload}\n    ${tagsHtml}`)
      .replace('<!--app-html-->', () => html);
    if (page.slug) {
      // The post's text is also stored in the page, so the browser can show it instantly without a second download.
      const data = JSON.stringify({ slug: page.slug, html: postBodies[page.slug] }).replace(/</g, '\\u003c');
      out = out.replace('</body>', () => `<script type="application/json" id="post-data">${data}</script>\n  </body>`);
    }
    const target = path.join(dist, page.file);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, out);
    console.log(`[prerender] ${page.url.padEnd(34)} -> ${page.file}`);
  }

  const today = new Date().toISOString().slice(0, 10);
  const urls = pages.filter((p) => p.inSitemap)
    .map((p) => `  <url><loc>${siteUrl}${p.url === '/' ? '/' : p.url}</loc><lastmod>${p.lastmod || today}</lastmod></url>`).join('\n');
  await fs.writeFile(path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  await fs.writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
  console.log(`[prerender] sitemap.xml and robots.txt written for ${siteUrl}`);
} finally {
  await vite.close();
}

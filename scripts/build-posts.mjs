// Turns the Markdown files in content/posts into the data the site uses.
//   node scripts/build-posts.mjs           -> published posts only (used by `npm run build`)
//   node scripts/build-posts.mjs --drafts  -> also includes drafts (used by `npm run dev`)
// Writes: src/data/posts.index.json (list of posts) and public/posts-data/<slug>.json (each post's text).
import fs from 'node:fs';
import path from 'node:path';

const SHOW_DRAFTS = process.argv.includes('--drafts');
const SRC = 'content/posts';
const OUT = 'public/posts-data';
const INDEX = 'src/data/posts.index.json';

const files = fs.existsSync(SRC) ? fs.readdirSync(SRC).filter((f) => f.endsWith('.md') && !f.startsWith('_')) : [];

let marked;
try {
  ({ marked } = await import('marked'));
} catch {
  if (files.length) { console.error('[posts] The "marked" package is missing. Install it with: npm install -D marked'); process.exit(1); }
  fs.mkdirSync(path.dirname(INDEX), { recursive: true });
  if (!fs.existsSync(INDEX)) fs.writeFileSync(INDEX, '[]\n');
  console.log('[posts] No posts yet.');
  process.exit(0);
}

const escapeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const safeUrl = (href) => /^(https?:|mailto:|\/|#|\.\/|\.\.\/)/i.test(href || '') ? href : null;

// Posts are written in Markdown only. Raw HTML is shown as plain text, and unsafe links are dropped.
const base = new marked.Renderer();
marked.use({
  gfm: true,
  renderer: {
    html: (token) => escapeHtml(token.text ?? token.raw ?? ''),
    heading(token) {
      const depth = Math.min(Math.max(token.depth, 2), 6);   // the post title is the page's h1, so body headings start at h2
      return `<h${depth}>${this.parser.parseInline(token.tokens)}</h${depth}>\n`;
    },
    link(token) {
      const href = safeUrl(token.href);
      const inner = this.parser.parseInline(token.tokens);
      if (!href) return inner;
      const external = /^https?:/i.test(href);
      const title = token.title ? ` title="${escapeHtml(token.title)}"` : '';
      return `<a href="${escapeHtml(href)}"${title}${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${inner}${external ? '<span class="sr-only"> (opens in a new tab)</span>' : ''}</a>`;
    },
    image(token) {
      const href = safeUrl(token.href);
      if (!href) return escapeHtml(token.text || '');
      const title = token.title ? ` title="${escapeHtml(token.title)}"` : '';
      return `<img src="${escapeHtml(href)}" alt="${escapeHtml(token.text || '')}"${title} loading="lazy" decoding="async">`;
    },
    table(token) {
      return `<div class="table-wrap">${base.table.call(this, token)}</div>`;
    },
  },
});

function parseFrontmatter(raw) {
  const m = raw.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error('the file must start with a --- block (see content/posts/_template.md)');
  const unquote = (s) => s.replace(/^(['"])(.*)\1$/, '$2');
  const meta = {};
  for (const line of m[1].split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const i = line.indexOf(':');
    if (i < 1) throw new Error(`cannot read this line: "${line}"`);
    const key = line.slice(0, i).trim();
    const val = line.slice(i + 1).trim();
    if (val.startsWith('[') && val.endsWith(']')) meta[key] = val.slice(1, -1).split(',').map((s) => unquote(s.trim())).filter(Boolean);
    else if (val === 'true' || val === 'false') meta[key] = val === 'true';
    else meta[key] = unquote(val);
  }
  return { meta, body: m[2] };
}

const plain = (html) => html.replace(/<(pre|table)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();

const posts = [];
const problems = [];
for (const file of files) {
  const slug = file.replace(/\.md$/, '');
  try {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) throw new Error('the file name may only use lowercase letters, numbers and hyphens, e.g. my-first-post.md');
    const { meta, body } = parseFrontmatter(fs.readFileSync(path.join(SRC, file), 'utf8'));
    if (!meta.title) throw new Error('missing "title:" line');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date || '') || Number.isNaN(Date.parse(meta.date))) throw new Error('"date:" must look like 2026-12-31');
    const draft = meta.draft === true;
    if (draft && !SHOW_DRAFTS) continue;
    const html = marked.parse(body);
    const text = plain(html);
    posts.push({
      slug, title: meta.title, date: meta.date,
      topics: Array.isArray(meta.topics) && meta.topics.length ? meta.topics : ['Notes'],
      summary: meta.summary || (text.length > 160 ? text.slice(0, 157).replace(/\s+\S*$/, '') + '…' : text),
      readingMinutes: Math.max(1, Math.ceil(text.split(' ').length / 220)),
      excerpt: text.slice(0, 300),
      ...(draft ? { draft: true } : {}),
      html,
    });
  } catch (err) {
    problems.push(`${file}: ${err.message}`);
  }
}

if (problems.length) {
  console.error(`\n[posts] ${problems.length} post(s) have a problem:\n` + problems.map((p) => '  - ' + p).join('\n') + '\n');
  if (!SHOW_DRAFTS) process.exit(1);   // a broken post must stop a real build instead of silently vanishing
}

posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) if (f.endsWith('.json')) fs.unlinkSync(path.join(OUT, f));
for (const { html, ...meta } of posts) {
  fs.writeFileSync(path.join(OUT, `${meta.slug}.json`), JSON.stringify({ slug: meta.slug, title: meta.title, date: meta.date, html }));
}
fs.mkdirSync(path.dirname(INDEX), { recursive: true });
fs.writeFileSync(INDEX, JSON.stringify(posts.map(({ html, ...meta }) => meta), null, 2) + '\n');
const drafts = posts.filter((p) => p.draft).length;
console.log(`[posts] ${posts.length - drafts} published${drafts ? `, ${drafts} draft(s) shown for local preview` : ''}`);

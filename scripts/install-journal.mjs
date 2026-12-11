// Adds the Journal and Roadmap to your site. Safe to run more than once.
// It edits: src/pages/Home.jsx, src/data/content.js (menu), package.json (scripts) and .gitignore.
import fs from 'node:fs';

const edit = (file, label, fn) => {
  if (!fs.existsSync(file)) return console.log(`SKIP   ${file} not found`);
  const before = fs.readFileSync(file, 'utf8');
  const after = fn(before);
  if (after === before) return console.log(`OK     ${label}: already done or pattern not found`);
  fs.writeFileSync(file, after);
  console.log(`DONE   ${label}`);
};

edit('src/pages/Home.jsx', 'Home page: add "From the journal" section', (s) => {
  if (s.includes('LatestPosts')) return s;
  s = s.replace(/(import Experience from '[^']+';\n)/, `$1import LatestPosts from '../components/LatestPosts.jsx';\n`);
  s = s.replace(/(\s*)<Experience \/>/, `$1<Experience />$1<LatestPosts />`);
  return s;
});

edit('src/data/content.js', 'Menu: add Journal and Roadmap links', (s) => {
  if (s.includes("id: 'journal'")) return s;
  return s.replace(/(\{ id: 'experience', label: 'Experience' \},)/,
    `$1\n    { id: 'journal', label: 'Journal', path: '/journal' },\n    { id: 'roadmap', label: 'Roadmap', path: '/roadmap' },`);
});

edit('package.json', 'package.json: build and dev scripts', (s) => {
  const pkg = JSON.parse(s);
  pkg.scripts = pkg.scripts || {};
  pkg.scripts.predev = 'node scripts/optimize-images.mjs && node scripts/build-posts.mjs --drafts';
  pkg.scripts.build = 'node scripts/optimize-images.mjs && node scripts/build-posts.mjs && vite build && node scripts/prerender.mjs';
  return JSON.stringify(pkg, null, 2) + '\n';
});

edit('.gitignore', '.gitignore: ignore generated post files', (s) => (s.includes('public/posts-data') ? s : s.replace(/\s*$/, '\n') + '# Regenerated on every build by scripts/build-posts.mjs\npublic/posts-data/\n'));

const home = fs.existsSync('src/pages/Home.jsx') ? fs.readFileSync('src/pages/Home.jsx', 'utf8') : '';
const content = fs.existsSync('src/data/content.js') ? fs.readFileSync('src/data/content.js', 'utf8') : '';
const ok = home.includes('<LatestPosts />') && content.includes("id: 'journal'");
console.log(ok ? '\nJournal and Roadmap are installed.' : '\nNot fully installed: see the messages above and tell me what they say.');

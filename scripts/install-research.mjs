// Adds the Research section to your site. Safe to run more than once.
// It edits src/pages/Home.jsx (adds the section), src/data/content.js (adds the menu link) and README.md.
import fs from 'node:fs';

const edit = (file, label, fn) => {
  if (!fs.existsSync(file)) return console.log(`SKIP   ${file} not found`);
  const before = fs.readFileSync(file, 'utf8');
  const after = fn(before);
  if (after === before) return console.log(`OK     ${label}: already done or pattern not found`);
  fs.writeFileSync(file, after);
  console.log(`DONE   ${label}`);
};

edit('src/pages/Home.jsx', 'Home page: add Research section', (s) => {
  if (s.includes("components/Research.jsx")) return s;
  s = s.replace(/(import Projects from '[^']+';\n)/, `$1import Research from '../components/Research.jsx';\n`);
  s = s.replace(/(\s*)<Projects \/>/, `$1<Projects />$1<Research />`);
  return s;
});

edit('src/data/content.js', 'Menu: add Research link', (s) => {
  if (s.includes("id: 'research'")) return s;
  return s.replace(/(\{ id: 'projects', label: 'Projects' \},)/, `$1\n    { id: 'research', label: 'Research' },`);
});

edit('README.md', 'README: mention research.js', (s) => {
  if (s.includes('src/data/research.js')) return s;
  return s.replace(/(\| Contact form address \| `src\/data\/contact\.js` \|\n)/, `$1| Research interests, projects, publications | \`src/data/research.js\` |\n`);
});

// Confirm
const home = fs.existsSync('src/pages/Home.jsx') ? fs.readFileSync('src/pages/Home.jsx', 'utf8') : '';
const content = fs.existsSync('src/data/content.js') ? fs.readFileSync('src/data/content.js', 'utf8') : '';
const ok = home.includes('<Research />') && content.includes("id: 'research'");
console.log(ok ? '\nResearch section is installed.' : '\nNot fully installed: see the messages above and tell me what they say.');

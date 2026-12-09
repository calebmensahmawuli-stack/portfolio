// Finds placeholder content you haven't replaced yet. Run: npm run prelaunch
import fs from 'node:fs';

const FILES = ['src/data/content.js', 'src/data/sections.js', 'src/data/research.js', 'src/data/contact.js'];
const RULES = [
  [/\bTODO\b/, 'TODO left in'],
  [/your-username/, 'placeholder profile link'],
  [/example\.com/, 'placeholder email or address'],
  [/placeholder\.svg/, 'placeholder image'],
  [/['"`]\[[A-Za-z]/, 'text in [brackets] to fill in'],
];

const problems = [];
for (const file of FILES) {
  if (!fs.existsSync(file)) { if (file.endsWith('research.js')) continue; problems.push(`${file}: file not found`); continue; }
  fs.readFileSync(file, 'utf8').split('\n').forEach((raw, i) => {
    if (/^\s*\/\//.test(raw)) return;                 // comment-only lines are instructions, not content
    const line = raw.replace(/\s\/\/.*$/, '');         // ignore trailing comments (URLs have no space before //)
    for (const [re, label] of RULES) {
      if (re.test(line)) { problems.push(`${file}:${i + 1}  ${label}\n      ${line.trim().slice(0, 100)}`); break; }
    }
  });
}

const contact = fs.existsSync('src/data/contact.js') ? fs.readFileSync('src/data/contact.js', 'utf8') : '';
if (/FORMSPREE_ID\s*=\s*['"]{2}/.test(contact)) problems.push('src/data/contact.js  Formspree ID is empty, so the contact form cannot send');

// The résumé is optional. Only warn if one is present and is still the tiny placeholder file.
const resume = 'public/Caleb-Mawuli-Mensah-Resume.pdf';
if (fs.existsSync(resume) && fs.statSync(resume).size < 4000) problems.push(`${resume}  looks like the small placeholder résumé`);

if (problems.length) {
  console.log(`\n${problems.length} thing(s) to fix before launch:\n`);
  problems.forEach((p) => console.log(`  - ${p}`));
  console.log('');
  process.exit(1);
}
console.log('\nNo placeholders found. Now work through LAUNCH-CHECKLIST.md.\n');

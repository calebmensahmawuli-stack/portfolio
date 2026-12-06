// Checks your theme colors against the WCAG AA contrast minimum (4.5:1 for text).
// Reads src/styles/tokens.css, so it always checks your current colors. Run: npm run contrast
import fs from 'node:fs';

const css = fs.readFileSync('src/styles/tokens.css', 'utf8');
const grab = (re) => {
  const vars = {};
  const m = css.match(re);
  if (m) for (const [, k, v] of m[1].matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) vars[k] = v;
  return vars;
};
const light = grab(/:root\s*{([^}]*)}/);
const dark = { ...light, ...grab(/\[data-theme='dark'\]\s*{([^}]*)}/) };

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const pairs = [
  ['text', 'bg'], ['muted', 'bg'], ['accent', 'bg'],
  ['text', 'surface'], ['muted', 'surface'], ['accent', 'surface'],
  ['accent-contrast', 'accent'],
];
let failed = 0;
for (const [name, theme] of [['Light', light], ['Dark', dark]]) {
  console.log(`\n${name} theme`);
  for (const [fg, bg] of pairs) {
    if (!theme[fg] || !theme[bg]) continue;
    const r = ratio(theme[fg], theme[bg]);
    const ok = r >= 4.5;
    if (!ok) failed++;
    console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${fg.padEnd(16)} on ${bg.padEnd(8)} ${r.toFixed(2)}:1`);
  }
}
console.log(failed ? `\n${failed} pair(s) below 4.5:1. Darken or lighten those colors in tokens.css.` : '\nAll text pairs meet WCAG AA.');
process.exit(failed ? 1 : 0);

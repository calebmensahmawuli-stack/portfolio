// Converts photos in public/images (.jpg, .jpeg, .png) into AVIF and WebP at several widths,
// and records them in src/data/images.generated.json. Runs automatically before `npm run dev` and `npm run build`.
// Safe to run again: unchanged images are skipped.
import fs from 'node:fs/promises';
import path from 'node:path';

const SRC = 'public/images';
const OUT = 'public/images/optimized';
const MANIFEST = 'src/data/images.generated.json';
const CANDIDATE_WIDTHS = [480, 800, 1200, 1600];

async function writeManifest(data) {
  await fs.writeFile(MANIFEST, JSON.stringify(data, null, 2) + '\n');
}

let sharp;
try {
  sharp = (await import('sharp')).default;
} catch {
  console.warn('[images] "sharp" is not installed, so images are used as they are. Install it with: npm install -D sharp');
  try { await fs.access(MANIFEST); } catch { await writeManifest({}); }
  process.exit(0);
}

await fs.mkdir(OUT, { recursive: true });
const files = (await fs.readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f));
const manifest = {};

const isFresh = async (out, inputTime) => {
  try { return (await fs.stat(out)).mtimeMs >= inputTime; } catch { return false; }
};

for (const file of files) {
  const input = path.join(SRC, file);
  const inputTime = (await fs.stat(input)).mtimeMs;
  const name = path.parse(file).name.replace(/[^a-zA-Z0-9_-]+/g, '-');
  const meta = await sharp(input).metadata();
  const swap = (meta.orientation || 1) >= 5;           // phone photos can be stored rotated
  const w0 = swap ? meta.height : meta.width;
  const h0 = swap ? meta.width : meta.height;
  const widths = [...new Set([...CANDIDATE_WIDTHS.filter((w) => w < w0), Math.min(w0, 1600)])].sort((a, b) => a - b);

  for (const w of widths) {
    for (const [ext, make] of [['webp', (s) => s.webp({ quality: 78 })], ['avif', (s) => s.avif({ quality: 50 })]]) {
      const out = path.join(OUT, `${name}-${w}.${ext}`);
      if (await isFresh(out, inputTime)) continue;
      await make(sharp(input).rotate().resize({ width: w, withoutEnlargement: true })).toFile(out);
    }
  }

  manifest[`/images/${file}`] = {
    base: `/images/optimized/${name}`,
    widths,
    width: w0,
    height: h0,
    fallback: `/images/optimized/${name}-${widths.at(-1)}.webp`,
  };
  console.log(`[images] ${file}: ${w0}x${h0} -> ${widths.join(', ')} px (AVIF + WebP)`);
}

await writeManifest(manifest);
if (!files.length) console.log('[images] No JPG or PNG files in public/images yet.');

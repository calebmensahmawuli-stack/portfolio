import manifest from '../data/images.generated.json';

// Shows an image in modern formats (AVIF, WebP) at several sizes, so each device downloads
// only what it needs. Falls back to a plain <img> for images the optimizer didn't process (like SVGs).
// Run `npm run dev` or `npm run build` to generate the optimized files (see scripts/optimize-images.mjs).
export default function Img({ src, alt, width, height, sizes, className, priority = false }) {
  const entry = manifest[src];
  const common = {
    alt,
    className,
    loading: priority ? 'eager' : 'lazy',
    fetchpriority: priority ? 'high' : undefined,   // React 18 needs this lowercase spelling
    decoding: 'async',
  };

  if (!entry) return <img src={src} width={width} height={height} {...common} />;

  const set = (ext) => entry.widths.map((w) => `${entry.base}-${w}.${ext} ${w}w`).join(', ');
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      {/* The real dimensions come from the optimizer, so the page never jumps while loading. */}
      <img src={entry.fallback} width={entry.width} height={entry.height} {...common} />
    </picture>
  );
}

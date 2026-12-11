export const slugify = (s) => String(s).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// Fixed to UTC and a fixed locale so the server and the browser always print the same text.
export function formatDate(iso) {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

export function matchesQuery(post, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const haystack = `${post.title} ${post.summary} ${post.topics.join(' ')} ${post.excerpt}`.toLowerCase();
  return words.every((w) => haystack.includes(w));
}

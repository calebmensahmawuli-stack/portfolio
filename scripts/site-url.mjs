// One place that decides the site's public address (canonical links, sharing tags, sitemap).
// 1. SITE_URL, if you set it (use this when you get a custom domain).
// 2. Vercel's production address, supplied automatically during Vercel builds.
// 3. Vercel's address for this particular deployment (a safe fallback, with a warning).
// 4. localhost, for local testing.
export function resolveSiteUrl() {
  const { SITE_URL, VERCEL_PROJECT_PRODUCTION_URL, VERCEL_URL, VERCEL } = process.env;
  let url;
  if (SITE_URL) url = SITE_URL;
  else if (VERCEL_PROJECT_PRODUCTION_URL) url = `https://${VERCEL_PROJECT_PRODUCTION_URL}`;
  else if (VERCEL_URL) {
    url = `https://${VERCEL_URL}`;
    console.warn(`[site-url] VERCEL_PROJECT_PRODUCTION_URL is missing, using ${url}. Set SITE_URL in Vercel to be safe.`);
  } else {
    url = 'http://localhost:5173';
    if (VERCEL) console.warn('[site-url] Running on Vercel but no address found. Set SITE_URL in Vercel project settings.');
  }
  return url.replace(/\/+$/, '');
}

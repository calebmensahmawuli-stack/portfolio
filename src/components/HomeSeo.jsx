import { site } from '../data/content.js';
import { SITE_URL } from '../siteUrl.js';
import Seo from './Seo.jsx';

export default function HomeSeo() {
  // Only real profile links go into the structured data (not placeholders or WhatsApp).
  const sameAs = site.socials.map((s) => s.href).filter((h) => !/your-username/.test(h) && !h.includes('wa.me'));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: site.title,
    url: `${SITE_URL}/`,
    address: { '@type': 'PostalAddress', addressLocality: site.location.split(',')[0].trim(), addressCountry: 'GH' },
    knowsAbout: ['Mathematics', 'Computer science', 'Web development'],
    ...(sameAs.length ? { sameAs } : {}),
  };

  return (
    <Seo
      title={`${site.name} | ${site.title}`}
      description={`${site.name} is a ${site.title.replace(' & ', ' and ').toLowerCase()} based in ${site.location}. ${site.tagline}`}
      path="/"
      jsonLd={jsonLd}
    />
  );
}

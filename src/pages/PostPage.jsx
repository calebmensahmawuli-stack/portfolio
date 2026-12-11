import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import posts from '../data/posts.index.json';
import { site } from '../data/content.js';
import { SITE_URL } from '../siteUrl.js';
import { formatDate } from '../lib/posts.js';
import Seo from '../components/Seo.jsx';
import Comments from '../components/Comments.jsx';
import NotFound from './NotFound.jsx';
import '../styles/blog.css';

// The post text arrives three ways: built into the page at deploy time (server), read back from the page
// when it loads in the browser, or fetched from /posts-data when you navigate here from another page.
function initialBody(slug) {
  if (typeof window === 'undefined') return globalThis.__POST_BODIES__?.[slug] ?? null;
  const el = document.getElementById('post-data');
  if (el) {
    try { const d = JSON.parse(el.textContent); if (d.slug === slug) return d.html; } catch { /* fall through to fetching */ }
  }
  return null;
}

function PostBody({ slug }) {
  const [body, setBody] = useState(() => initialBody(slug));
  const [status, setStatus] = useState(body === null ? 'loading' : 'ready');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (body !== null) return undefined;
    let cancelled = false;
    setStatus('loading');
    fetch(`/posts-data/${slug}.json`)
      .then((r) => { if (!r.ok) throw new Error('not ok'); return r.json(); })
      .then((d) => { if (!cancelled) { setBody(d.html); setStatus('ready'); } })
      .catch(() => { if (!cancelled) setStatus('error'); });
    return () => { cancelled = true; };
  }, [slug, body, attempt]);

  if (status === 'error') {
    return (
      <div className="state-note" role="alert">
        <p>This post couldn't be loaded. Check your connection and try again.</p>
        <button type="button" className="btn btn--ghost" onClick={() => setAttempt((n) => n + 1)}>Try again</button>
      </div>
    );
  }
  if (body === null) return <p className="state-note" role="status">Loading the post…</p>;
  return <div className="post-body" dangerouslySetInnerHTML={{ __html: body }} />;
}

export default function PostPage() {
  const { slug } = useParams();
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) return <NotFound />;
  const post = posts[index];
  const newer = posts[index - 1];
  const older = posts[index + 1];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    url: `${SITE_URL}/journal/${post.slug}`,
    mainEntityOfPage: `${SITE_URL}/journal/${post.slug}`,
    author: { '@type': 'Person', name: site.name, url: `${SITE_URL}/` },
  };

  return (
    <>
      <Seo title={`${post.title} | ${site.shortName}`} description={post.summary} path={`/journal/${post.slug}`} type="article" jsonLd={jsonLd} />
      <article className="container post">
        <Link className="back" to="/journal">← All posts</Link>
        <header>
          <p className="post-meta">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true"> · </span>
            <span>{post.readingMinutes} min read</span>
            {post.draft && <span className="draft-badge">Draft</span>}
          </p>
          <h1>{post.title}</h1>
          <p className="lead">{post.summary}</p>
          <ul className="tags" aria-label="Topics">
            {post.topics.map((t) => <li key={t}><Link to={`/journal?topic=${encodeURIComponent(t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''))}`}>{t}</Link></li>)}
          </ul>
        </header>

        <PostBody key={slug} slug={slug} />

        <Comments key={`c-${slug}`} />

        {(newer || older) && (
          <nav className="post-nav" aria-label="More posts">
            {newer ? <Link to={`/journal/${newer.slug}`}><span>Newer</span>{newer.title}</Link> : <span />}
            {older ? <Link to={`/journal/${older.slug}`}><span>Older</span>{older.title}</Link> : <span />}
          </nav>
        )}
      </article>
    </>
  );
}

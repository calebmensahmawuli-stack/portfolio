import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import posts from '../data/posts.index.json';
import { journal } from '../data/journal.js';
import { site } from '../data/content.js';
import { matchesQuery, slugify } from '../lib/posts.js';
import Seo from '../components/Seo.jsx';
import PostCard from '../components/PostCard.jsx';
import '../styles/blog.css';

export default function Journal() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('all');

  // The page is built without any filters. After it loads, apply any ?topic= or ?q= from the address,
  // so shared links work and the server and browser versions match exactly.
  useEffect(() => { setTopic(params.get('topic') || 'all'); setQuery(params.get('q') || ''); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const topics = useMemo(() => [...new Set(posts.flatMap((p) => p.topics))].sort((a, b) => a.localeCompare(b)), []);
  const results = useMemo(
    () => posts.filter((p) => (topic === 'all' || p.topics.some((t) => slugify(t) === topic)) && matchesQuery(p, query)),
    [topic, query]
  );

  function update(nextTopic, nextQuery) {
    setTopic(nextTopic);
    setQuery(nextQuery);
    const next = new URLSearchParams();
    if (nextTopic !== 'all') next.set('topic', nextTopic);
    if (nextQuery) next.set('q', nextQuery);
    setParams(next, { replace: true });
  }

  return (
    <>
      <Seo title={`${journal.title} | ${site.shortName}`} description={journal.intro} path="/journal" />
      <div className="container page">
        <h1>{journal.title}</h1>
        <p className="lead">{journal.intro}</p>

        {posts.length === 0 ? (
          <p className="state-note">No posts yet. The first one is on its way.</p>
        ) : (
          <>
            <div className="journal-tools">
              <div className="search-field">
                <label htmlFor="post-search">Search posts</label>
                <input id="post-search" type="search" value={query} autoComplete="off"
                       onChange={(e) => update(topic, e.target.value)} />
              </div>
              <div role="group" aria-label="Filter by topic" className="filters">
                <button type="button" className="filter-btn" aria-pressed={topic === 'all'} onClick={() => update('all', query)}>All topics</button>
                {topics.map((t) => (
                  <button key={t} type="button" className="filter-btn" aria-pressed={topic === slugify(t)} onClick={() => update(slugify(t), query)}>{t}</button>
                ))}
              </div>
            </div>

            <p role="status" aria-live="polite" className="result-count">
              Showing {results.length} of {posts.length} {posts.length === 1 ? 'post' : 'posts'}
            </p>

            {results.length === 0 ? (
              <div className="state-note">
                <p>No posts match your search.</p>
                <button type="button" className="btn btn--ghost" onClick={() => update('all', '')}>Clear search and filters</button>
              </div>
            ) : (
              <ul className="post-list">
                {results.map((p) => <li key={p.slug}><PostCard post={p} /></li>)}
              </ul>
            )}
          </>
        )}
      </div>
    </>
  );
}

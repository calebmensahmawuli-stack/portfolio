import { useState } from 'react';
import { Link } from 'react-router-dom';
import { roadmap } from '../data/roadmap.js';
import posts from '../data/posts.index.json';
import { site } from '../data/content.js';
import Seo from '../components/Seo.jsx';
import '../styles/blog.css';

const STATUS = {
  done: { label: 'Done', icon: '✓' },
  'in-progress': { label: 'In progress', icon: '●' },
  planned: { label: 'Planned', icon: '○' },
};

export default function Roadmap() {
  const [filter, setFilter] = useState('all');
  const all = roadmap.phases.flatMap((p) => p.items);
  const count = (s) => all.filter((i) => i.status === s).length;
  const done = count('done');
  const percent = all.length ? Math.round((done / all.length) * 100) : 0;
  const titleOf = (slug) => posts.find((p) => p.slug === slug)?.title;

  const phases = roadmap.phases
    .map((p) => ({ ...p, items: p.items.filter((i) => filter === 'all' || i.status === filter) }))
    .filter((p) => p.items.length);

  return (
    <>
      <Seo title={`${roadmap.title} | ${site.shortName}`} description={roadmap.intro} path="/roadmap" />
      <div className="container page">
        <h1>{roadmap.title}</h1>
        <p className="lead">{roadmap.intro}</p>

        <section className="progress-card" aria-labelledby="progress-title">
          <h2 id="progress-title">Progress</h2>
          <progress value={done} max={all.length || 1} aria-label="Milestones completed">{percent}%</progress>
          <p className="progress-text">
            <strong>{done} of {all.length}</strong> milestones done ({percent}%) · {count('in-progress')} in progress · {count('planned')} planned
          </p>
        </section>

        <div role="group" aria-label="Filter by status" className="filters">
          <button type="button" className="filter-btn" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>All</button>
          {Object.entries(STATUS).map(([key, s]) => (
            <button key={key} type="button" className="filter-btn" aria-pressed={filter === key} onClick={() => setFilter(key)}>{s.label} ({count(key)})</button>
          ))}
        </div>

        {phases.length === 0 ? (
          <p className="state-note" role="status">Nothing here yet.</p>
        ) : (
          phases.map((phase) => (
            <section key={phase.title} className="rm-phase" aria-labelledby={`phase-${phase.title.replace(/\W+/g, '-')}`}>
              <h2 id={`phase-${phase.title.replace(/\W+/g, '-')}`}>{phase.title}</h2>
              <p className="rm-summary">{phase.summary}</p>
              <ul className="rm-list">
                {phase.items.map((item) => (
                  <li key={item.title} className={`rm-item is-${item.status}`}>
                    <span className="rm-status"><span aria-hidden="true">{STATUS[item.status].icon} </span>{STATUS[item.status].label}</span>
                    <p className="rm-title">{item.title}</p>
                    {item.note && <p className="rm-note">{item.note}</p>}
                    {item.post && titleOf(item.post) && (
                      <p className="rm-note">Read: <Link to={`/journal/${item.post}`}>{titleOf(item.post)}</Link></p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
      </div>
    </>
  );
}

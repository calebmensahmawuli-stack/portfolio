import { Link } from 'react-router-dom';
import Img from './Img.jsx';

export default function ProjectCard({ project: p }) {
  return (
    <article className="card">
      <Img src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height}
           sizes="(min-width: 1100px) 360px, (min-width: 640px) 45vw, 100vw" />
      <div className="card-body">
        {/* The title link stretches over the whole card, so the entire card is clickable. */}
        <h3><Link className="card-link" to={`/projects/${p.slug}`}>{p.title}</Link></h3>
        <p className="card-summary">{p.summary}</p>
        <ul className="tags" aria-label="Technologies">
          {p.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
        {(p.live || p.repo) && (
          <p className="card-links">
            {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer">Live site<span className="sr-only"> (opens in a new tab)</span></a>}
            {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer">Code<span className="sr-only"> (opens in a new tab)</span></a>}
          </p>
        )}
      </div>
    </article>
  );
}

import { Link, useParams } from 'react-router-dom';
import { site } from '../data/content.js';
import { projects } from '../data/sections.js';
import Seo from '../components/Seo.jsx';
import Img from '../components/Img.jsx';
import NotFound from './NotFound.jsx';
import '../styles/sections.css';

export default function ProjectPage() {
  const { slug } = useParams();
  const p = projects.find((x) => x.slug === slug);
  if (!p) return <NotFound />;

  return (
    <>
      <Seo title={`${p.title} | ${site.shortName}`} description={p.summary} path={`/projects/${p.slug}`} type="article" />
      <article className="container case">
        <Link className="back" to={{ pathname: '/', hash: '#projects' }}>← Back to projects</Link>

        <header className="case-head">
          <h1>{p.title}</h1>
          <p className="lead">{p.summary}</p>
          <dl className="meta">
            <div><dt>Role</dt><dd>{p.role}</dd></div>
            <div><dt>Year</dt><dd>{p.year}</dd></div>
          </dl>
          {(p.live || p.repo) && (
            <p className="cta-row">
              {p.live && <a className="btn btn--primary" href={p.live} target="_blank" rel="noopener noreferrer">View live site<span className="sr-only"> (opens in a new tab)</span></a>}
              {p.repo && <a className="btn btn--ghost" href={p.repo} target="_blank" rel="noopener noreferrer">View code<span className="sr-only"> (opens in a new tab)</span></a>}
            </p>
          )}
        </header>

        {/* First big image on the page: load it right away (it is the largest thing visible). */}
        <Img className="case-image" src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height}
             sizes="(min-width: 800px) 800px, 100vw" priority />

        <section><h2>The problem</h2><p>{p.problem}</p></section>
        <section><h2>My role</h2><p>{p.roleDetail}</p></section>
        <section>
          <h2>Tech used</h2>
          <ul className="chips">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>
        <section>
          <h2>Challenges</h2>
          <ul className="bullets">{p.challenges.map((c, i) => <li key={i}>{c}</li>)}</ul>
        </section>
        <section><h2>Result</h2><p>{p.result}</p></section>
      </article>
    </>
  );
}

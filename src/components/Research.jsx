import { research } from '../data/research.js';
import '../styles/research.css';

function Links({ links }) {
  if (!links || !links.length) return null;
  return (
    <p className="r-links">
      {links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
          {l.label}<span className="sr-only"> (opens in a new tab)</span>
        </a>
      ))}
    </p>
  );
}

export default function Research() {
  const { intro, interests, projects, publications } = research;
  return (
    <section id="research" className="section" tabIndex={-1} aria-labelledby="research-title">
      <div className="container">
        <h2 id="research-title">Research</h2>
        {intro && <p className="section-intro">{intro}</p>}

        {interests.length > 0 && (
          <>
            <h3 className="subhead">Research interests</h3>
            <ul className="chips" aria-label="Research interests">
              {interests.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </>
        )}

        {projects.length > 0 && (
          <>
            <h3 className="subhead">Research projects</h3>
            <ul className="research-grid">
              {projects.map((p) => (
                <li key={p.title}>
                  <article className="r-card">
                    {p.status && <p className="r-status">{p.status}</p>}
                    <h4>{p.title}</h4>
                    <p className="r-meta">
                      {p.level && <span>{p.level}</span>}
                      {p.institution && <span>{p.institution}</span>}
                    </p>
                    <p className="r-summary">{p.summary}</p>
                    {p.keywords?.length > 0 && (
                      <ul className="tags" aria-label="Keywords">
                        {p.keywords.map((k) => <li key={k}>{k}</li>)}
                      </ul>
                    )}
                    <Links links={p.links} />
                  </article>
                </li>
              ))}
            </ul>
          </>
        )}

        {publications.length > 0 && (
          <>
            <h3 className="subhead">Publications and presentations</h3>
            <ol className="pubs">
              {publications.map((p) => (
                <li key={p.title}>
                  <p className="pub-title">{p.title}</p>
                  <p className="pub-authors">
                    {p.authors.map((a, i) => (
                      <span key={a}>{a.includes('Mensah') ? <strong>{a}</strong> : a}{i < p.authors.length - 1 ? ', ' : ''}</span>
                    ))}
                  </p>
                  <p className="pub-venue">
                    {[p.venue, p.year].filter(Boolean).join(', ')}
                    {p.type && <span className="pill">{p.type}</span>}
                    {p.status && <span className="pill">{p.status}</span>}
                  </p>
                  <Links links={p.links} />
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
    </section>
  );
}

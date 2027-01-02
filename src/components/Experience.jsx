import { site } from '../data/content.js';
import { experience, education, resume } from '../data/sections.js';

function Timeline({ items, titleKey, orgKey }) {
  return (
    <ol className="timeline">
      {items.map((it, i) => (
        <li key={i}>
          <p className="t-period">{it.period}</p>
          <p className="t-title">{it[titleKey]}</p>
          <p className="t-org">{it[orgKey]}</p>
          <p className="t-summary">{it.summary}</p>
          {it.highlights && it.highlights.length > 0 && (
            <ul className="t-highlights">{it.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
          )}
          {it.tags && it.tags.length > 0 && (
            <ul className="tags t-tags" aria-label="Topics">{it.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export default function Experience() {
  // No file is hosted. The button opens an email to you, already addressed and worded.
  // To host a file again, set `href` in the `resume` line of sections.js to its address.
  const requestHref = `mailto:${site.email}?subject=${encodeURIComponent('Résumé request')}&body=${encodeURIComponent('Hello Caleb,\n\nI would like to request a copy of your résumé.\n\nThank you.')}`;

  return (
    <section id="experience" className="section" tabIndex={-1} aria-labelledby="experience-title">
      <div className="container">
        <h2 id="experience-title">Experience and education</h2>
        <div className="two-col">
          <div>
            <h3 className="subhead">Experience</h3>
            <Timeline items={experience} titleKey="role" orgKey="org" />
          </div>
          <div>
            <h3 className="subhead">Education</h3>
            <Timeline items={education} titleKey="degree" orgKey="school" />
          </div>
        </div>
        <p className="resume-row">
          {resume && resume.href ? (
            <a className="btn btn--primary" href={resume.href} download>{resume.label}</a>
          ) : (
            <a className="btn btn--primary" href={requestHref}>{(resume && resume.requestLabel) || 'Request my résumé'}</a>
          )}
        </p>
      </div>
    </section>
  );
}

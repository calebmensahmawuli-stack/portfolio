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
        </li>
      ))}
    </ol>
  );
}

export default function Experience() {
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
          <a className="btn btn--primary" href={resume.href} download>{resume.label}</a>
        </p>
      </div>
    </section>
  );
}

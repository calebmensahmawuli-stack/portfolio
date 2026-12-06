import { projects } from '../data/sections.js';
import ProjectCard from './ProjectCard.jsx';

export default function Projects() {
  return (
    <section id="projects" className="section" tabIndex={-1} aria-labelledby="projects-title">
      <div className="container">
        <h2 id="projects-title">Projects</h2>
        <p className="section-intro">Selected work. Open a project for the full case study.</p>
        <ul className="project-grid">
          {projects.map((p) => <li key={p.slug}><ProjectCard project={p} /></li>)}
        </ul>
      </div>
    </section>
  );
}

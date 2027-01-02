import { site } from '../data/content.js';
import { usePageTitle } from '../hooks/usePageTitle.js';
import HeroArt from '../components/HeroArt.jsx';
import TypedRoles from '../components/TypedRoles.jsx';
import About from '../components/About.jsx';
import Projects from '../components/Projects.jsx';
import Research from '../components/Research.jsx';
import Experience from '../components/Experience.jsx';
import LatestPosts from '../components/LatestPosts.jsx';
import Contact from '../components/Contact.jsx';
import '../styles/sections.css';

export default function Home() {
  usePageTitle(`${site.name} | ${site.title}`);
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-inner">
          <div>
            <p className="kicker">{site.location}</p>
            <h1 id="hero-title">{site.name}</h1>
            <p className="hero-title">{site.title}</p>
            {site.roles && <TypedRoles roles={site.roles} />}
            <p className="tagline">{site.tagline}</p>

            <div className="cta-row">
              <a className="btn btn--primary" href="#projects">View work</a>
              <a className="btn btn--ghost" href="#contact">Contact me</a>
            </div>

            <ul className="social-list" aria-label="Social links">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <HeroArt />
        </div>
      </section>

      <About />
      <Projects />
      <Research />
      <Experience />
      <LatestPosts />
      <Contact />
    </>
  );
}

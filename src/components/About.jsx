import { about, skills } from '../data/sections.js';
import Img from './Img.jsx';

export default function About() {
  const { photo, paragraphs } = about;
  return (
    <section id="about" className="section" tabIndex={-1} aria-labelledby="about-title">
      <div className="container">
        <h2 id="about-title">About</h2>
        <div className="about-grid">
          <Img className="portrait" src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
               sizes="(min-width: 768px) 288px, 320px" />
          <div className="prose">
            {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>

        <h3 className="subhead">Skills</h3>
        <div className="skills">
          {skills.map((g) => (
            <div key={g.group}>
              <h4>{g.group}</h4>
              <ul className="chips">{g.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

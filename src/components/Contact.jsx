import { site } from '../data/content.js';
import ContactForm from './ContactForm.jsx';
import '../styles/contact.css';

export default function Contact() {
  return (
    <section id="contact" className="section" tabIndex={-1} aria-labelledby="contact-title">
      <div className="container">
        <h2 id="contact-title">Contact</h2>
        <div className="contact-grid">
          <div className="contact-info">
            <div className="prose">
              <p>Have a project, a question or an opportunity? Send a message and I'll get back to you.</p>
            </div>
            <p className="contact-email"><a href={`mailto:${site.email}`}>{site.email}</a></p>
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
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

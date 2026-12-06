import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import { site } from '../data/content.js';

export default function NotFound() {
  return (
    <>
      <Seo title={`Page not found | ${site.name}`} description="That page doesn't exist." path="/404" noindex />
      <section className="container not-found">
        <div className="kicker">Error 404</div>
        <h1>Page not found</h1>
        <p>That page doesn't exist, or it has moved. Try one of these instead.</p>
        <div className="cta-row">
          <Link className="btn btn--primary" to="/">Back to home</Link>
          <Link className="btn btn--ghost" to={{ pathname: '/', hash: '#projects' }}>See my projects</Link>
        </div>
      </section>
    </>
  );
}

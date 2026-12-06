import { Link } from 'react-router-dom';
import { site } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {site.name}. Built with React and Vite.</p>
        <Link to={{ pathname: '/', hash: '#top' }}>Back to top</Link>
      </div>
    </footer>
  );
}

import { Link } from 'react-router-dom';
import posts from '../data/posts.index.json';
import { journal } from '../data/journal.js';
import PostCard from './PostCard.jsx';
import '../styles/blog.css';

// Home page section. It only appears once you have published a post.
export default function LatestPosts() {
  const latest = posts.slice(0, 3);
  if (!latest.length) return null;
  return (
    <section id="latest" className="section" tabIndex={-1} aria-labelledby="latest-title">
      <div className="container">
        <h2 id="latest-title">{journal.homeHeading}</h2>
        <ul className="post-list">
          {latest.map((p) => <li key={p.slug}><PostCard post={p} level={3} /></li>)}
        </ul>
        <p className="all-posts"><Link className="btn btn--ghost" to="/journal">All posts</Link></p>
      </div>
    </section>
  );
}

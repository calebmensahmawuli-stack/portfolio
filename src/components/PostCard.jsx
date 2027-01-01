import { Link } from 'react-router-dom';
import { formatDate } from '../lib/posts.js';
import PostCover from './PostCover.jsx';

export default function PostCard({ post, level = 2 }) {
  const Heading = `h${level}`;
  return (
    <article className="post-card">
      <PostCover slug={post.slug} />
      <p className="post-meta">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span aria-hidden="true"> · </span>
        <span>{post.readingMinutes} min read</span>
        {post.draft && <span className="draft-badge">Draft</span>}
      </p>
      <Heading className="post-card-title">
        <Link className="card-link" to={`/journal/${post.slug}`}>{post.title}</Link>
      </Heading>
      <p className="post-summary">{post.summary}</p>
      <ul className="tags" aria-label="Topics">
        {post.topics.map((t) => <li key={t}>{t}</li>)}
      </ul>
    </article>
  );
}

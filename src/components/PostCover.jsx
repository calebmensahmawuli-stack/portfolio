import { curve } from '../lib/curve.js';
import '../styles/lively.css';

// Each post gets its own colour and curve, worked out from its web address.
export default function PostCover({ slug }) {
  const n = [...slug].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const [a, b] = [[1, 2], [3, 2], [3, 4], [5, 4], [5, 6]][n % 5];
  return (
    <div className="post-cover" style={{ '--hue': n % 360 }} aria-hidden="true">
      <svg viewBox="0 0 200 200">
        {[0, 0.25, 0.5].map((p) => <path key={p} d={curve(a, b, p)} />)}
      </svg>
    </div>
  );
}

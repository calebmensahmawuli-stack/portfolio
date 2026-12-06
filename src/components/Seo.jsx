import { useEffect } from 'react';
import { applyHead, buildHead, capture } from '../head.js';

// Put one <Seo /> on each page. It renders nothing; it only manages the page's <head>.
export default function Seo(props) {
  const head = buildHead(props);
  if (typeof window === 'undefined') capture(head);   // build time: prerender picks this up
  const key = JSON.stringify(head);
  useEffect(() => { applyHead(head); }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

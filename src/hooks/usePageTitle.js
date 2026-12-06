import { useEffect } from 'react';

// Sets the browser tab title. Stage 3 replaces this with full per-page SEO tags.
export function usePageTitle(title) {
  useEffect(() => { document.title = title; }, [title]);
}

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// React Router doesn't scroll to #anchors on its own. This does, and moves keyboard
// focus to the target so screen-reader and keyboard users land in the right place.
export default function ScrollToHash() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const el = hash ? document.getElementById(hash.slice(1)) : null;
    if (el) {
      el.scrollIntoView();                    // smooth only if the user allows motion (see CSS)
      el.focus({ preventScroll: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key]);
  return null;
}

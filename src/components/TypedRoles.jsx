import { useEffect, useState } from 'react';

// "I am a [typed role]". The server renders the first role in full, so the page is complete
// without JavaScript. Screen readers get one plain sentence; the typing is hidden from them.
export default function TypedRoles({ roles, prefix = 'I am' }) {
  const [text, setText] = useState(roles[0]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let i = 0, len = roles[0].length, deleting = false, timer;

    const step = () => {
      const word = roles[i];
      if (!deleting) {
        if (len < word.length) { len += 1; setText(word.slice(0, len)); timer = setTimeout(step, 55); }
        else { deleting = true; timer = setTimeout(step, 1900); }
      } else if (len > 0) {
        len -= 1; setText(word.slice(0, len)); timer = setTimeout(step, 28);
      } else {
        deleting = false; i = (i + 1) % roles.length; timer = setTimeout(step, 350);
      }
    };

    timer = setTimeout(() => { deleting = true; step(); }, 2400);
    return () => clearTimeout(timer);
  }, [roles]);

  return (
    <p className="typed-line">
      <span className="sr-only">{prefix} {roles.join(', ')}.</span>
      <span aria-hidden="true">{prefix} <span className="typed">{text}</span><span className="caret" /></span>
    </p>
  );
}

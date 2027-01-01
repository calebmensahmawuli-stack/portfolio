import { useEffect, useState } from 'react';
import { curve } from '../lib/curve.js';
import '../styles/lively.css';

const RATIOS = [[1, 2], [3, 2], [3, 4], [5, 4]];

export default function HeroArt() {
  const [[a, b], setRatio] = useState([3, 2]);
  const [phase, setPhase] = useState(0);
  const [held, setHeld] = useState(false);
  const [playing, setPlaying] = useState(false);

  // Start moving only for visitors who haven't asked for reduced motion.
  useEffect(() => { setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches); }, []);

  useEffect(() => {
    if (!playing || held) return;
    let frame, last;
    const tick = (now) => {
      if (last) setPhase((p) => p + (now - last) * 0.0004);
      last = now;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, held]);

  // Moving the mouse or a finger across the drawing changes the phase.
  const steer = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    setHeld(true);
    setPhase(((e.clientX - box.left) / box.width) * Math.PI * 2);
  };

  return (
    <figure className="lab">
      <svg viewBox="0 0 200 200" aria-hidden="true" onPointerMove={steer} onPointerDown={steer}
           onPointerLeave={() => setHeld(false)} onPointerCancel={() => setHeld(false)}>
        <path d={curve(a, b, phase)} />
      </svg>
      <figcaption>x = sin({a}t + φ), y = sin {b}t. Drag across the curve to change φ.</figcaption>
      <div className="lab-controls" role="group" aria-label="Curve frequency ratio">
        {RATIOS.map(([x, y]) => (
          <button key={`${x}${y}`} type="button" className="lab-btn" aria-pressed={a === x && b === y}
                  onClick={() => setRatio([x, y])}>{x}:{y}</button>
        ))}
        <button type="button" className="lab-btn" onClick={() => setPlaying((p) => !p)}>{playing ? 'Pause' : 'Play'}</button>
      </div>
    </figure>
  );
}

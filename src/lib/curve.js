// Lissajous curve: x = sin(a·t + phase), y = sin(b·t)
export function curve(a, b, phase = 0) {
  let d = '';
  for (let i = 0; i <= 240; i++) {
    const t = (i / 240) * Math.PI * 2;
    d += `${i ? 'L' : 'M'}${(100 + 88 * Math.sin(a * t + phase)).toFixed(1)} ${(100 + 88 * Math.sin(b * t)).toFixed(1)}`;
  }
  return d;
}

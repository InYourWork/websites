// Easing utilities for the scene's pose/panel animations. Pure bezier helpers,
// extracted out of HeroScene so the animation maths lives in its own module.
export function bezier1d(t: number, p1: number, p2: number) {
  return 3*(1-t)*(1-t)*t*p1 + 3*(1-t)*t*t*p2 + t*t*t;
}
export function bezier1dDeriv(t: number, p1: number, p2: number) {
  return 3*(1-t)*(1-t)*p1 + 6*(1-t)*t*(p2-p1) + 3*t*t*(1-p2);
}
export function easeBezier(t0: number, t1: number, progress: number, x1: number, y1: number, x2: number, y2: number) {
  if (progress <= 0) return t0;
  if (progress >= 1) return t1;
  // Newton's method for x
  let guess = progress;
  for (let i = 0; i < 8; i++) {
    const bx = bezier1d(guess, x1, x2) - progress;
    if (Math.abs(bx) < 0.0001) break;
    const dbx = bezier1dDeriv(guess, x1, x2);
    if (Math.abs(dbx) < 1e-6) break;
    guess -= bx / dbx;
  }
  return t0 + (t1 - t0) * bezier1d(guess, y1, y2);
}

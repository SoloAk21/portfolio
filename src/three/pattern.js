/**
 * A procedural Ethiopian processional cross, in the spirit of the Lalibela
 * and Aksum crosses and of tibeb weaving: a stepped diamond core, four arms
 * of woven lattice, budded terminals and an outer diamond border.
 * Returns points in [-1, 1]^2 with a `w` weight (0..1, distance from the core).
 */
export function crossPoints(step = 0.022) {
  const pts = [];
  const inRing = (d, a, b) => d >= a && d <= b;
  for (let y = -1.12; y <= 1.12; y += step) {
    for (let x = -1.12; x <= 1.12; x += step) {
      const ax = Math.abs(x);
      const ay = Math.abs(y);
      const diamond = ax + ay;
      const r = Math.hypot(x, y);

      // stepped core
      const core = inRing(diamond, 0.3, 0.36) || (ax < 0.11 && ay < 0.11 && (ax > 0.07 || ay > 0.07));
      // arms flare toward their ends and are filled with a diamond (tibeb) lattice
      const flare = (t) => 0.1 + 0.1 * Math.min(1, Math.max(0, (t - 0.36) / 0.48));
      const vArm = ay > 0.36 && ay < 0.84 && ax < flare(ay);
      const hArm = ax > 0.36 && ax < 0.84 && ay < flare(ax);
      const edge = (vArm && ax > flare(ay) - 0.03) || (hArm && ay > flare(ax) - 0.03) ||
        (vArm && ay > 0.8) || (hArm && ax > 0.8) || (vArm && ay < 0.4) || (hArm && ax < 0.4);
      const frac = (n) => n - Math.floor(n);
      const lattice = frac((x + y + 4) / 0.11) < 0.22 || frac((x - y + 4) / 0.11) < 0.22;
      const arms = (vArm || hArm) && (edge || lattice);
      // budded terminals (three small rings at each arm end, like a trefoil)
      const buds = [
        [0, 0.95], [0.14, 0.86], [-0.14, 0.86],
      ].some(([bx, by]) =>
        [
          [bx, by], [-bx, -by], [by, bx], [-by, -bx],
        ].some(([cx, cy]) => inRing(Math.hypot(x - cx, y - cy), 0.045, 0.075))
      );
      // outer diamond border, dotted
      const border = inRing(diamond, 1.04, 1.08) && Math.floor((ax + 4) / 0.05) % 2 === 0;

      if (core || arms || buds || border) {
        pts.push({ x, y, w: Math.min(1, r / 1.1) });
      }
    }
  }
  return pts;
}

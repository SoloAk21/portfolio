/**
 * Point clouds the particle field morphs between, one per chapter of the page.
 * Every shape returns exactly `n` points as a flat Float32Array (x, y, z).
 */

/** Pick n points from a list, repeating at random if the list is short. */
export function resample(points, n) {
  const out = new Float32Array(n * 3);
  const order = points.map((_, i) => i).sort(() => Math.random() - 0.5);
  for (let i = 0; i < n; i++) {
    const p = points[order[i % order.length]];
    const jitter = i >= points.length ? 0.012 : 0;
    out.set([p.x + (Math.random() - 0.5) * jitter, p.y + (Math.random() - 0.5) * jitter, p.z ?? 0], i * 3);
  }
  return out;
}

/** Fibonacci sphere: an even globe of points. */
export function sphere(n, r = 0.92) {
  const out = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = golden * i;
    out.set([Math.cos(th) * rad * r, y * r, Math.sin(th) * rad * r], i * 3);
  }
  return out;
}

/** Sample a line of text into points, centred, `width` wide in scene units. */
export function glyph(text, n, width = 2.3, font = "700 220px 'Bricolage Grotesque Variable', sans-serif") {
  const c = document.createElement("canvas");
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.font = font;
  const w = Math.ceil(ctx.measureText(text).width) + 40;
  const h = 300;
  c.width = w;
  c.height = h;
  ctx.font = font;
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, w / 2, h / 2 + 10);
  const data = ctx.getImageData(0, 0, w, h).data;
  const pts = [];
  const step = 3;
  const scale = width / w;
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      if (data[(y * w + x) * 4 + 3] > 128) {
        pts.push({ x: (x - w / 2) * scale, y: -(y - h / 2) * scale, z: (Math.random() - 0.5) * 0.08 });
      }
    }
  }
  return resample(pts.length ? pts : [{ x: 0, y: 0 }], n);
}

/** A wide, flat field; the shader rolls waves through it. */
export function field(n, w = 4.4, d = 2.6) {
  const out = new Float32Array(n * 3);
  const cols = Math.ceil(Math.sqrt((n * w) / d));
  const rows = Math.ceil(n / cols);
  for (let i = 0; i < n; i++) {
    const cx = i % cols;
    const cy = Math.floor(i / cols);
    out.set([(cx / (cols - 1) - 0.5) * w, -0.55, (cy / (rows - 1) - 0.5) * d], i * 3);
  }
  return out;
}

import { Color } from "three";

let ctx;
/** Resolve any CSS color (including oklch()) or custom property to a THREE.Color. */
export function cssColor(value, el = document.documentElement) {
  const raw = value.startsWith("--") ? getComputedStyle(el).getPropertyValue(value).trim() : value;
  ctx ??= Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = "#000";
  ctx.fillStyle = raw;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return new Color(r / 255, g / 255, b / 255);
}

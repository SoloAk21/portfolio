import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { crossPoints } from "../three/pattern";

/**
 * Lightweight 2D version of the hero cross for phones and low-power devices:
 * no three.js, same motif, same assemble-and-breathe behaviour.
 */
export default function CrossCanvas({ introDone, active, theme }) {
  const canvas = useRef(null);
  const state = useRef({ progress: 0 });

  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext("2d");
    const css = getComputedStyle(document.documentElement);
    const colors = {
      accent: css.getPropertyValue("--accent").trim(),
      ember: css.getPropertyValue("--ember").trim(),
      ink: css.getPropertyValue("--ink").trim(),
    };
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const pts = crossPoints(0.03).map((p) => {
      const a = rand() * Math.PI * 2;
      const r = 0.8 + rand() * 1.6;
      return { ...p, sx: Math.cos(a) * r, sy: Math.sin(a) * r, k: rand(), c: rand() > 0.94 ? "ember" : p.w > 0.35 ? "accent" : "ink" };
    });
    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = w * dpr;
      el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let t = 0;
    const draw = (_, dt) => {
      t += dt / 1000;
      const p = state.current.progress;
      const s = Math.min(w, h) * 0.44;
      ctx.clearRect(0, 0, w, h);
      for (const q of pts) {
        const e = Math.min(1, Math.max(0, (p - q.w * 0.35 - q.k * 0.15) / 0.5));
        const ease = 1 - Math.pow(2, -10 * e);
        const breathe = Math.sin(t * 0.9 + q.k * 6.28) * 0.006;
        const x = w / 2 + (q.sx + (q.x - q.sx) * ease + breathe) * s;
        const y = h / 2 - (q.sy + (q.y - q.sy) * ease + breathe) * s;
        ctx.globalAlpha = 0.35 + 0.65 * ease;
        ctx.fillStyle = colors[q.c];
        ctx.beginPath();
        ctx.arc(x, y, 1.4 + q.k * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    state.current.draw = draw;
    state.current.colors = colors;
    return () => {
      ro.disconnect();
      gsap.ticker.remove(draw);
    };
  }, []);

  useEffect(() => {
    const css = getComputedStyle(document.documentElement);
    const c = state.current.colors;
    if (c) {
      c.accent = css.getPropertyValue("--accent").trim();
      c.ember = css.getPropertyValue("--ember").trim();
      c.ink = css.getPropertyValue("--ink").trim();
    }
    state.current.draw?.(0, 0);
  }, [theme]);

  useEffect(() => {
    const draw = state.current.draw;
    if (!draw) return;
    if (active) gsap.ticker.add(draw);
    else gsap.ticker.remove(draw);
    return () => gsap.ticker.remove(draw);
  }, [active]);

  useEffect(() => {
    if (!introDone) return;
    const tw = gsap.to(state.current, { progress: 1.6, duration: 2.4, ease: "power2.out" });
    return () => tw.kill();
  }, [introDone]);

  return <canvas ref={canvas} className="size-full" />;
}

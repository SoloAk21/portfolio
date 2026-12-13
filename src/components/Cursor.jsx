import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { useFinePointer, useReducedMotion } from "../lib/hooks";

/**
 * A follower ring that augments the native cursor (which stays visible).
 * It grows over links and buttons. Not rendered on touch devices.
 */
export default function Cursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const ring = useRef(null);

  useEffect(() => {
    if (!fine || reduced || !ring.current) return;
    const el = ring.current;
    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
    const move = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
      const hot = e.target.closest?.("a, button, [data-cursor], input, textarea, label");
      el.dataset.state = hot ? (hot.matches("input, textarea") ? "text" : "hot") : "";
    };
    const leave = () => gsap.to(el, { opacity: 0, duration: 0.2 });
    const enter = () => gsap.to(el, { opacity: 1, duration: 0.2 });
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    document.documentElement.addEventListener("pointerenter", enter);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.removeEventListener("pointerenter", enter);
    };
  }, [fine, reduced]);

  if (!fine || reduced) return null;
  return (
    <div
      ref={ring}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] -ml-4 -mt-4 size-8 rounded-full border border-white/80 mix-blend-difference transition-[scale,background-color,border-color] duration-300 ease-out data-[state=hot]:scale-[1.9] data-[state=hot]:border-transparent data-[state=hot]:bg-white data-[state=text]:scale-50"
    />
  );
}

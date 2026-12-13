import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { useFinePointer, useReducedMotion } from "../lib/hooks";

/** Dot + lagging ring. The ring grows and shows a label over [data-cursor]. */
export default function Cursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const dot = useRef(null);
  const ring = useRef(null);
  const label = useRef(null);

  useEffect(() => {
    if (!fine || reduced) return;
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.12, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.12, ease: "power3" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.5, ease: "power3" });
    const move = (e) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      const hot = e.target.closest?.("[data-cursor]");
      const link = e.target.closest?.("a, button, input, textarea, label");
      const text = hot?.dataset.cursor || "";
      ring.current.dataset.state = text ? "label" : link ? "hot" : "";
      if (label.current.textContent !== text) label.current.textContent = text;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [fine, reduced]);

  if (!fine || reduced) return null;
  return (
    <>
      <div ref={dot} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[95] -ml-1 -mt-1 size-2 rounded-full bg-white mix-blend-difference" />
      <div
        ref={ring}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[94] -ml-5 -mt-5 grid size-10 place-items-center rounded-full border border-white/50 mix-blend-difference transition-[scale,background-color,border-color] duration-300 data-[state=hot]:scale-150 data-[state=hot]:border-white data-[state=label]:scale-[2.2] data-[state=label]:border-transparent data-[state=label]:bg-white"
      >
        <span ref={label} className="text-[5px] font-bold uppercase tracking-widest text-black" />
      </div>
    </>
  );
}

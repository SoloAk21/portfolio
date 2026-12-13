import { useRef, useState } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { useApp } from "../lib/app-context";

/** 0 → 100 counter, then five panels lift away in a stagger. Under 2 s. */
export default function Loader() {
  const { reduced, setIntroDone, lenis } = useApp();
  const root = useRef(null);
  const num = useRef(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      if (reduced) {
        setIntroDone(true);
        setGone(true);
        return;
      }
      lenis.current?.stop();
      const o = { v: 0 };
      gsap
        .timeline({
          onComplete: () => {
            lenis.current?.start();
            setGone(true);
          },
        })
        .to(o, { v: 100, duration: 1.1, ease: "power2.inOut", onUpdate: () => num.current && (num.current.textContent = String(Math.round(o.v)).padStart(3, "0")) })
        .fromTo("[data-load-bar]", { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "power2.inOut" }, 0)
        .to("[data-load-text]", { yPercent: -110, duration: 0.5, ease: "power3.in" })
        .add(() => setIntroDone(true), "+=0.05")
        .to("[data-panel]", { yPercent: -100, duration: 0.8, stagger: 0.07, ease: "expo.inOut" }, "<");
    },
    { scope: root }
  );

  if (gone) return null;
  return (
    <div ref={root} aria-hidden="true" className="fixed inset-0 z-[100] text-white">
      <div className="absolute inset-0 flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} data-panel className="h-full flex-1 bg-[#08080a]" style={{ borderRight: i < 4 ? "1px solid #141418" : "none" }} />
        ))}
      </div>
      <div className="padding-x absolute inset-x-0 bottom-10 flex items-end justify-between overflow-hidden">
        <div data-load-text className="text-sm uppercase tracking-[0.3em] text-white-50">Solomon Asefa · Portfolio</div>
        <div data-load-text className="text-[clamp(4rem,14vw,11rem)] font-bold leading-none tabular-nums tracking-tight">
          <span ref={num}>000</span>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1 overflow-hidden">
        <div data-load-bar className="gradient-line-x h-full origin-left" />
      </div>
    </div>
  );
}

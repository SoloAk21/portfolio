import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap";

const WORDS = ["Web apps", "Telegram bots", "Brand sites", "Graphic design", "3D on the web", "Made in Addis"];

function Row({ reverse, outline }) {
  const items = [...WORDS, ...WORDS];
  return (
    <div data-band-row className="flex w-max" style={{ animation: `marquee-x ${reverse ? 46 : 38}s linear infinite ${reverse ? "reverse" : ""}` }}>
      {items.map((w, i) => (
        <span key={i} className="flex shrink-0 items-center gap-8 pr-8 text-[clamp(2.6rem,7vw,6.5rem)] font-bold uppercase leading-none tracking-tight">
          <span className={outline ? "text-transparent [-webkit-text-stroke:1.5px_#d9ecff]" : "text-white"}>{w}</span>
          <svg viewBox="0 0 24 24" className="size-[0.5em] shrink-0 text-[#fd5c79] motion-safe:animate-[spin_6s_linear_infinite]" aria-hidden="true">
            <path fill="currentColor" d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
          </svg>
        </span>
      ))}
    </div>
  );
}

/** Two counter-running text bands that lean with scroll speed. */
export default function KineticBand() {
  const root = useRef(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const skew = gsap.quickTo(root.current.querySelectorAll("[data-band-skew]"), "skewX", { duration: 0.5, ease: "power3" });
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (s) => skew(gsap.utils.clamp(-12, 12, s.getVelocity() / -250)),
          onLeave: () => skew(0),
          onLeaveBack: () => skew(0),
        });
        gsap.fromTo(root.current.querySelector("[data-band-tilt]"), { rotate: -4 }, { rotate: 2, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
        return () => st.kill();
      });
      return () => mm.revert();
    },
    { scope: root }
  );
  return (
    <div ref={root} aria-hidden="true" className="relative my-10 overflow-hidden py-16 md:my-16">
      <div data-band-tilt className="space-y-4 border-y border-line bg-[#060608] py-6">
        <div data-band-skew>
          <Row />
        </div>
        <div data-band-skew>
          <Row reverse outline />
        </div>
      </div>
    </div>
  );
}

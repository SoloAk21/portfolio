import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";

export default function ScrollProgress() {
  const bar = useRef(null);
  useGSAP(() => {
    gsap.fromTo(
      bar.current,
      { scaleX: 0 },
      { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } }
    );
  });
  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[70] h-[2px]">
      <div ref={bar} className="h-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}

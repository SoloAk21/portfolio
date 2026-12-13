import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";

export default function ScrollProgress() {
  const bar = useRef(null);
  useGSAP(() => {
    gsap.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
  });
  return <div ref={bar} aria-hidden="true" className="gradient-line-x fixed inset-x-0 top-0 z-[70] h-[3px] origin-left" />;
}

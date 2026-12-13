import { useRef } from "react";
import { FiArrowDown } from "react-icons/fi";
import { gsap, SplitText, useGSAP } from "../lib/gsap";

/** Section title: badge pops, chars rise out of their lines, a squiggle draws underneath. */
export function TitleHeader({ title, sub, id }) {
  const root = useRef(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(root.current.querySelector("h2"), { type: "lines,words,chars", mask: "lines", aria: "auto" });
        const path = root.current.querySelector("[data-squiggle] path");
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: "top 82%" } })
          .from("[data-badge]", { scale: 0.6, opacity: 0, duration: 0.7, ease: "back.out(2)" })
          .from(split.chars, { yPercent: 110, rotate: 6, duration: 0.9, stagger: 0.018, ease: "expo.out" }, 0.1)
          .to(path, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, 0.4);
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: root }
  );
  return (
    <div ref={root} className="flex flex-col items-center gap-5 text-center">
      <p data-badge className="rounded-full border border-line bg-surface-2 px-4 py-2 text-sm text-white-50 md:text-base">
        {sub}
      </p>
      <h2 id={id} className="max-w-[22ch] text-3xl font-semibold tracking-tight md:text-5xl">
        {title}
      </h2>
      <svg data-squiggle viewBox="0 0 240 20" className="h-4 w-48 md:w-64" aria-hidden="true">
        <defs>
          <linearGradient id={`sq-${id}`} x1="0" x2="1">
            <stop offset="0" stopColor="#62e0ff" />
            <stop offset="0.5" stopColor="#fd5c79" />
            <stop offset="1" stopColor="#6d45ce" />
          </linearGradient>
        </defs>
        <path d="M2 10 Q 17 0 32 10 T 62 10 T 92 10 T 122 10 T 152 10 T 182 10 T 212 10 T 238 10" fill="none" stroke={`url(#sq-${id})`} strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/** Pointer-driven 3D tilt with a moving sheen. */
export function Tilt({ children, className = "", max = 8, ...rest }) {
  const ref = useRef(null);
  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(el, { rotateY: px * max, rotateX: -py * max, duration: 0.6, ease: "power3.out", transformPerspective: 900 });
    el.style.setProperty("--sx", `${(px + 0.5) * 100}%`);
    el.style.setProperty("--sy", `${(py + 0.5) * 100}%`);
  };
  const onLeave = () => gsap.to(ref.current, { rotateY: 0, rotateX: 0, duration: 0.8, ease: "elastic.out(1, 0.5)" });
  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={`tilt relative [transform-style:preserve-3d] ${className}`} {...rest}>
      {children}
      <span aria-hidden="true" className="tilt-sheen pointer-events-none absolute inset-0 rounded-[inherit]" />
    </div>
  );
}

/** A card whose border lights up where the pointer is. */
export function GlowCard({ children, className = "", ...rest }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const angle = (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
    el.style.setProperty("--start", angle + 60);
  };
  return (
    <div ref={ref} onPointerMove={onMove} className={`glow-card ${className}`} {...rest}>
      {children}
    </div>
  );
}

export function Cta({ href, onClick, children, icon: Icon = FiArrowDown, className = "", ...rest }) {
  return (
    <a href={href} onClick={onClick} className={`cta ${className}`} {...rest}>
      <span className="dot" aria-hidden="true" />
      <span>{children}</span>
      <Icon aria-hidden="true" className="arrow size-5" />
    </a>
  );
}

/** Typographic cover in the project's hue, until a real screenshot exists. */
export function Cover({ project, size = "lg" }) {
  const h = project.hue;
  return (
    <div
      aria-hidden="true"
      className="relative flex size-full items-end overflow-hidden p-6"
      style={{ background: `radial-gradient(100% 120% at 80% 0%, oklch(0.7 0.14 ${h}), oklch(0.26 0.08 ${h}) 75%)` }}
    >
      <span
        className={`select-none whitespace-nowrap font-bold leading-[0.8] tracking-[-0.05em] ${size === "lg" ? "text-[clamp(4rem,11vw,9rem)]" : "text-[clamp(3rem,6vw,5rem)]"}`}
        style={{ color: `oklch(0.97 0.03 ${h} / 0.32)` }}
      >
        {project.name.split(" ")[0]}
      </span>
    </div>
  );
}

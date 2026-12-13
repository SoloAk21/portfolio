import { useRef } from "react";
import { FiArrowDown } from "react-icons/fi";

export function TitleHeader({ title, sub, id }) {
  return (
    <div className="flex flex-col items-center gap-5 text-center">
      <p className="rounded-full bg-surface-2 px-4 py-2 text-sm text-white-50 md:text-base">{sub}</p>
      <h2 id={id} className="max-w-[22ch] text-3xl font-semibold tracking-tight md:text-5xl">
        {title}
      </h2>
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

import { lazy, Suspense, useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { useApp } from "../lib/app-context";
import { useInViewport, useNearViewport } from "../lib/hooks";
import { SKILLS } from "../data/jsm";
import { TitleHeader } from "./ui";

const TechIcon = lazy(() => import("../three/TechIcon"));

function SkillCard({ s, gl }) {
  const ref = useRef(null);
  const near = useNearViewport(ref, "300px");
  const visible = useInViewport(ref, "100px");
  const Icon = s.icon;
  return (
    <li ref={ref} data-tech-card className="group relative transition-transform duration-500 hover:-translate-y-2 overflow-hidden rounded-2xl border border-line bg-surface">
      <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 group-hover:scale-y-100" style={{ background: `linear-gradient(0deg, ${s.color}33, transparent)` }} />
      <div className="relative flex flex-col items-center p-6 md:p-8">
        <div className="size-40 md:size-48" aria-hidden="true">
          {gl && near ? (
            <Suspense fallback={null}>
              <TechIcon icon={Icon} color={s.color} active={visible} />
            </Suspense>
          ) : (
            <div className="grid size-full place-items-center">
              <Icon className="size-24 motion-safe:animate-[float_4s_ease-in-out_infinite]" style={{ color: s.color }} />
            </div>
          )}
        </div>
        <h3 className="mt-4 text-center text-xl font-semibold text-white-50 md:text-2xl">{s.name}</h3>
        <p className="mt-1 text-sm text-muted" translate="no">
          {s.tool}
        </p>
      </div>
    </li>
  );
}

function canGL() {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}
const GL = typeof document !== "undefined" && canGL();

export default function TechStack() {
  const root = useRef(null);
  const { reduced } = useApp();
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // the section opens like an iris as it scrolls in
        gsap.fromTo(root.current, { clipPath: "circle(12% at 50% 50%)" }, { clipPath: "circle(110% at 50% 50%)", ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 25%", scrub: true } });
        gsap.fromTo(
          "[data-tech-card]",
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power2.inOut", stagger: 0.2, scrollTrigger: { trigger: "#skills", start: "top center" } }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );
  return (
    <section id="skills" ref={root} aria-labelledby="skills-title" className="padding-x section-padding mx-auto max-w-[110rem]">
      <TitleHeader id="skills-title" title="How I Can Contribute & My Key Skills" sub="🤝 What I bring to the table" />
      <ul className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {SKILLS.map((s) => (
          <SkillCard key={s.name} s={s} gl={GL && !reduced} />
        ))}
      </ul>
    </section>
  );
}

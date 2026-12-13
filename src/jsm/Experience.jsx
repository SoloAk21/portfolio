import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { EXPERIENCE } from "../data/jsm";
import { GlowCard, TitleHeader } from "./ui";

function Badge({ e, size = "size-14" }) {
  return (
    <span
      className={`grid ${size} shrink-0 place-items-center rounded-full border-4 border-black text-sm font-bold text-white`}
      style={{ background: `oklch(0.55 0.13 ${e.hue})` }}
      aria-hidden="true"
    >
      {e.initials}
    </span>
  );
}

export default function Experience() {
  const root = useRef(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray("[data-timeline-card]", root.current).forEach((card) => {
          gsap.from(card, {
            xPercent: -100,
            opacity: 0,
            transformOrigin: "left left",
            duration: 1,
            ease: "power2.inOut",
            scrollTrigger: { trigger: card, start: "top 80%" },
          });
        });
        // the gradient line reveals itself as you scroll
        gsap.to("[data-timeline-mask]", {
          scaleY: 0,
          
          ease: "none",
          scrollTrigger: { trigger: "[data-timeline]", start: "top center", end: "bottom center", scrub: true },
        });
        gsap.fromTo("[data-comet]", { top: "0%" }, { top: "100%", ease: "none", scrollTrigger: { trigger: "[data-timeline]", start: "top center", end: "bottom center", scrub: true } });
        gsap.utils.toArray("[data-exp-badge]", root.current).forEach((b) => {
          gsap.fromTo(b, { scale: 0.6, opacity: 0.35, filter: "grayscale(1)" }, { scale: 1, opacity: 1, filter: "grayscale(0)", duration: 0.8, ease: "back.out(2.5)", scrollTrigger: { trigger: b, start: "top center", toggleActions: "play none none reverse" } });
        });
        gsap.utils.toArray("[data-exp-text]", root.current).forEach((t) => {
          gsap.from(t, { opacity: 0, xPercent: 0, y: 30, duration: 1, ease: "power2.inOut", scrollTrigger: { trigger: t, start: "top 60%" } });
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="experience" ref={root} aria-labelledby="exp-title" className="padding-x section-padding mx-auto mt-10 max-w-[110rem] md:mt-20">
      <TitleHeader id="exp-title" title="Professional Work Experience" sub="💼 My career overview" />

      <div className="relative mt-24 md:mt-32">
        <div data-timeline aria-hidden="true" className="absolute bottom-0 top-0 hidden w-px md:left-10 md:block xl:left-[calc(33.333%+5rem)]">
          <div className="gradient-line h-full w-full" />
          <div data-timeline-mask className="absolute inset-0 origin-bottom bg-black" />
          <div data-comet className="absolute left-1/2 top-0 size-3 -translate-x-1/2 rounded-full bg-white shadow-[0_0_20px_6px_#62e0ff]" />
        </div>
        <ol className="relative z-10 space-y-12 xl:space-y-32">
          {EXPERIENCE.map((e) => (
            <li key={e.org} className="flex flex-col-reverse justify-between gap-10 xl:flex-row xl:gap-20">
              <div data-timeline-card className="md:pl-24 xl:w-[calc(33.333%-2.5rem)] xl:pl-0">
                <GlowCard>
                  <div className="mb-5 flex items-center gap-3">
                    <Badge e={e} size="size-12" />
                    <p className="font-semibold text-white">{e.org}</p>
                  </div>
                  <p className="text-white-50">{e.summary}</p>
                </GlowCard>
              </div>

              <div className="xl:w-[calc(66.666%-2.5rem)]">
                <div className="flex items-start">
                  <div data-exp-text className="relative z-20 flex gap-5 md:gap-10 xl:gap-20">
                    <div data-exp-badge className="hidden md:block">
                      <Badge e={e} size="size-20" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold md:text-3xl">{e.title}</h3>
                      <p className="my-5 text-white-50">🗓️ {e.date}</p>
                      <p className="italic text-[#839cb5]">Responsibilities</p>
                      <ul className="ms-5 mt-5 flex list-disc flex-col gap-5 text-white-50">
                        {e.points.map((pt) => (
                          <li key={pt} className="text-lg">
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

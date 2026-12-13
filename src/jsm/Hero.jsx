import { lazy, Suspense, useRef } from "react";
import { gsap, SplitText, useGSAP } from "../lib/gsap";
import { useApp } from "../lib/app-context";
import { useInViewport, useMedia } from "../lib/hooks";
import { WORDS, COUNTERS } from "../data/jsm";
import { Cta } from "./ui";
import AnimatedCounter from "./AnimatedCounter";

const HeroExperience = lazy(() => import("../three/HeroExperience"));

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}
const GL = typeof document !== "undefined" && hasWebGL();

export default function Hero() {
  const { scrollTo, reduced, introDone } = useApp();
  const root = useRef(null);
  const art = useRef(null);
  const visible = useInViewport(art, "150px");
  const mobile = useMedia("(max-width: 767px)");
  const tablet = useMedia("(max-width: 1023px)");

  useGSAP(
    () => {
      if (reduced || !introDone) return;
      // headline: lines rise, letters settle, then the rest follows
      const split = SplitText.create(".hero-line", { type: "chars", mask: "chars", aria: "none" });
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(split.chars, { yPercent: 120, rotate: 10, duration: 1.1, stagger: 0.022 })
        .from("[data-hero-fade]", { y: 30, opacity: 0, duration: 1, stagger: 0.12 }, 0.5)
        .from("[data-hero-art-in]", { scale: 0.7, opacity: 0, rotate: -6, duration: 1.6 }, 0.2)
        .from("[data-orbit] circle, [data-orbit] ellipse", { strokeDashoffset: 1600, duration: 2.4, ease: "power2.inOut", stagger: 0.2 }, 0.4);

      // scrolling away: the room sinks and turns, the text drifts up
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-hero-art]", { scale: 0.8, rotate: 4, yPercent: 12, opacity: 0.3, ease: "none", scrollTrigger: st });
      gsap.to("[data-hero-copy]", { yPercent: -25, opacity: 0, ease: "none", scrollTrigger: { ...st, end: "70% top" } });

      // glow orbs follow the pointer
      const orbs = gsap.utils.toArray("[data-orb]", root.current).map((el, i) => ({
        x: gsap.quickTo(el, "x", { duration: 1.6 + i * 0.6, ease: "power3" }),
        y: gsap.quickTo(el, "y", { duration: 1.6 + i * 0.6, ease: "power3" }),
        k: i % 2 ? -0.06 : 0.09,
      }));
      const move = (e) => {
        const cx = e.clientX - window.innerWidth / 2;
        const cy = e.clientY - window.innerHeight / 2;
        orbs.forEach((o) => {
          o.x(cx * o.k * 4);
          o.y(cy * o.k * 4);
        });
      };
      window.addEventListener("pointermove", move, { passive: true });
      return () => {
        window.removeEventListener("pointermove", move);
        split.revert();
      };
    },
    { scope: root, dependencies: [reduced, introDone], revertOnUpdate: true }
  );

  const words = [...WORDS, WORDS[0]]; // repeat the first so the loop is seamless

  return (
    <section id="hero" ref={root} aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* soft backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="aurora" />
        <div data-orb className="absolute -left-40 top-0 size-[38rem] rounded-full bg-[#6d45ce]/25 blur-[140px]" />
        <div data-orb className="absolute right-0 top-40 size-[30rem] rounded-full bg-[#fd5c79]/15 blur-[140px]" />
        <div data-orb className="absolute bottom-0 left-1/3 size-[22rem] rounded-full bg-[#52aeff]/15 blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(70%_60%_at_50%_40%,#000,transparent)]" />
      </div>

      <div className="relative flex min-h-[100svh] flex-col xl:flex-row xl:items-center">
        <header data-hero-copy className="padding-x z-10 flex w-full flex-col justify-center pt-32 md:pt-40 xl:w-1/2 xl:pt-24">
          <div className={`hero-text ${!introDone && !reduced ? "opacity-0" : ""}`}>
            <h1 id="hero-title">
              <span className="block">
                <span className="hero-line inline-block">Shaping</span>
                <span className="slide" aria-hidden="true">
                  <span className="wrapper">
                    {words.map(({ text, icon: Icon }, i) => (
                      <span key={i} className="word">
                        <span className="ico">
                          <Icon />
                        </span>
                        <span>{text}</span>
                      </span>
                    ))}
                  </span>
                </span>
                <span className="sr-only">ideas, bots, designs and code</span>
              </span>
              <span className="hero-line block">into Real Products</span>
              <span className="hero-line block">
                for Real <span className="text-[#ff7a9a]">Businesses</span>
              </span>
            </h1>
          </div>
          <p data-hero-fade className={`${!introDone && !reduced ? "opacity-0" : ""} relative z-10 mt-6 max-w-[34rem] text-white-50 md:text-xl`}>
            Hi, I’m Solomon, a full stack developer and graphic designer based in Addis Ababa, Ethiopia.
          </p>
          <div data-hero-fade className="mt-8">
            <Cta
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("work");
              }}
              className="w-full md:w-80"
            >
              See my work
            </Cta>
          </div>
        </header>

        <figure ref={art} data-hero-art data-cursor="Drag" className="relative h-[55svh] w-full md:h-[65svh] xl:absolute xl:right-0 xl:top-0 xl:h-full xl:w-[58%]" aria-label="A 3D model of a developer’s room. Drag to rotate it.">
          <div data-hero-art-in className="absolute inset-0">
          {/* orbit lines drawn around the room */}
          <svg data-orbit viewBox="0 0 800 800" className="pointer-events-none absolute left-1/2 top-1/2 size-[110%] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-60" aria-hidden="true">
            <ellipse cx="400" cy="420" rx="360" ry="140" fill="none" stroke="#6d45ce" strokeWidth="1" strokeDasharray="1600" className="origin-center motion-safe:animate-[spin_60s_linear_infinite]" />
            <ellipse cx="400" cy="420" rx="300" ry="300" fill="none" stroke="#52aeff" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="4 10" />
            <circle cx="400" cy="420" r="380" fill="none" stroke="#fd5c79" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="1600" />
          </svg>
          {GL && !reduced ? (
            <Suspense fallback={null}>
              <HeroExperience mobile={mobile} tablet={tablet} active={visible} />
            </Suspense>
          ) : (
            <div className="grid size-full place-items-center text-muted">
              <span className="rounded-full border border-line px-4 py-2 text-sm">3D model hidden for reduced motion</span>
            </div>
          )}
          </div>
        </figure>
      </div>

      <AnimatedCounter items={COUNTERS} />
    </section>
  );
}

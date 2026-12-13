import { lazy, Suspense, useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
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
  const { scrollTo, reduced } = useApp();
  const root = useRef(null);
  const art = useRef(null);
  const visible = useInViewport(art, "150px");
  const mobile = useMedia("(max-width: 767px)");
  const tablet = useMedia("(max-width: 1023px)");

  useGSAP(
    () => {
      if (reduced) return;
      gsap.fromTo(".hero-text h1 > span", { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "power2.inOut" });
    },
    { scope: root, dependencies: [reduced] }
  );

  const words = [...WORDS, WORDS[0]]; // repeat the first so the loop is seamless

  return (
    <section id="hero" ref={root} aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* soft backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-0 size-[38rem] rounded-full bg-[#6d45ce]/20 blur-[140px]" />
        <div className="absolute right-0 top-40 size-[30rem] rounded-full bg-[#fd5c79]/10 blur-[140px]" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(70%_60%_at_50%_40%,#000,transparent)]" />
      </div>

      <div className="relative flex min-h-[100svh] flex-col xl:flex-row xl:items-center">
        <header className="padding-x z-10 flex w-full flex-col justify-center pt-32 md:pt-40 xl:w-1/2 xl:pt-24">
          <div className="hero-text">
            <h1 id="hero-title">
              <span className="block">
                Shaping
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
              <span className="block">into Real Products</span>
              <span className="block">for Real Businesses</span>
            </h1>
          </div>
          <p className="relative z-10 mt-6 max-w-[34rem] text-white-50 md:text-xl">
            Hi, I’m Solomon, a full stack developer and graphic designer based in Addis Ababa, Ethiopia.
          </p>
          <div className="mt-8">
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

        <figure ref={art} className="relative h-[55svh] w-full md:h-[65svh] xl:absolute xl:right-0 xl:top-0 xl:h-full xl:w-[58%]" aria-label="A 3D model of a developer’s room. Drag to rotate it.">
          {GL && !reduced ? (
            <Suspense fallback={null}>
              <HeroExperience mobile={mobile} tablet={tablet} active={visible} />
            </Suspense>
          ) : (
            <div className="grid size-full place-items-center text-muted">
              <span className="rounded-full border border-line px-4 py-2 text-sm">3D model hidden for reduced motion</span>
            </div>
          )}
        </figure>
      </div>

      <AnimatedCounter items={COUNTERS} />
    </section>
  );
}

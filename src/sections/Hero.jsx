import { lazy, Suspense, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiArrowDown, FiDownload } from "react-icons/fi";
import { gsap, SplitText, useGSAP } from "../lib/gsap";
import { useApp } from "../lib/app-context";
import { deviceTier, useInViewport } from "../lib/hooks";
import { RESUME_URL, SOCIALS } from "../data/site";
import { crossPoints } from "../three/pattern";
import Magnetic from "../components/Magnetic";
import CrossCanvas from "../components/CrossCanvas";

const HeroScene = lazy(() => import("../three/HeroScene"));

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** The no-GL and reduced-motion version of the cross: the same pattern, drawn once. */
function CrossFallback() {
  const dots = useMemo(() => crossPoints(0.034), []);
  return (
    <svg viewBox="-1.2 -1.2 2.4 2.4" className="size-full" aria-hidden="true">
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d.x}
          cy={-d.y}
          r={0.011}
          fill={d.w > 0.35 ? "var(--accent)" : "var(--ink)"}
          opacity={0.85}
        />
      ))}
    </svg>
  );
}

export default function Hero() {
  const { t, i18n } = useTranslation();
  const { introDone, reduced, theme, scrollTo } = useApp();
  const root = useRef(null);
  const art = useRef(null);
  const artVisible = useInViewport(art, "100px");
  const [tier] = useState(deviceTier);
  const [gl] = useState(hasWebGL);
  // Full WebGL on capable desktops; a 2D canvas on phones and low-power devices.
  const mode = reduced ? "static" : gl && tier === "high" ? "3d" : "2d";

  // Intro: name rises out of its line masks, the role line widens into place.
  useGSAP(
    () => {
      if (!introDone || reduced) return;
      const name = SplitText.create("[data-hero-name]", { type: "lines,chars", mask: "lines", aria: "hidden" });
      const role = SplitText.create("[data-hero-role]", { type: "chars", aria: "hidden" });
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .from(name.chars, { yPercent: 115, duration: 1.2, stagger: 0.03 })
        .from(role.chars, { opacity: 0, fontStretch: "75%", duration: 0.9, stagger: 0.02 }, 0.35)
        .from("[data-hero-fade]", { opacity: 0, y: 24, duration: 1, stagger: 0.08 }, 0.55);
      return () => {
        name.revert();
        role.revert();
      };
    },
    { scope: root, dependencies: [introDone, reduced, i18n.language], revertOnUpdate: true }
  );

  // Hovering the role sends a width wave through the letters.
  const wave = () => {
    if (reduced) return;
    const chars = root.current?.querySelectorAll("[data-hero-role] > div, [data-hero-role] > span");
    if (!chars?.length) return;
    gsap.fromTo(
      chars,
      { fontStretch: "100%" },
      { fontStretch: "75%", duration: 0.35, stagger: { each: 0.025, yoyo: true, repeat: 1 }, ease: "sine.inOut", overwrite: true }
    );
  };

  const before = !introDone && !reduced ? "opacity-0" : "";

  return (
    <section
      id="home"
      ref={root}
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-10 pt-28 md:pb-14"
    >
      {/* Signature: the woven cross */}
      <div
        ref={art}
        role="img"
        aria-label={t("a11y.heroArt")}
        className="pointer-events-none absolute inset-x-0 top-16 h-[36svh] opacity-90 md:inset-y-0 md:left-[42%] md:h-auto md:opacity-100"
      >
        {mode === "3d" && (
          <Suspense fallback={null}>
            <HeroScene tier={tier} active={artVisible} introDone={introDone} theme={theme} sectionRef={root} />
          </Suspense>
        )}
        {mode === "2d" && <CrossCanvas introDone={introDone} active={artVisible} theme={theme} />}
        {mode === "static" && (
          <div className="absolute inset-y-[12%] right-[4%] aspect-square max-w-full">
            <CrossFallback />
          </div>
        )}
      </div>

      <div className="shell relative">
        <p data-hero-fade className={`mb-6 flex items-center gap-3 text-muted ${before}`}>
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
          </span>
          {t("hero.location")}
        </p>

        <h1 id="hero-title">
          <span className="sr-only">
            {t("hero.name")}, {t("hero.role")}
          </span>
          <span aria-hidden="true" data-hero-name className={`display-xl block max-w-[7ch] text-ink ${before}`} key={`n-${i18n.language}`}>
            {t("hero.name")}
          </span>
          <span
            data-hero-role
            aria-hidden="true"
            key={`r-${i18n.language}`}
            onPointerEnter={wave}
            className={`mt-4 block font-display text-[clamp(1.6rem,4.4vw,3.75rem)] font-medium leading-none tracking-[-0.03em] text-accent ${before}`}
          >
            {t("hero.role")}
          </span>
        </h1>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:items-end">
          <p data-hero-fade className={`max-w-[38ch] text-lg text-muted md:col-span-5 md:text-xl ${before}`}>
            {t("hero.intro")}
          </p>

          <div data-hero-fade className={`flex flex-wrap items-center gap-3 md:col-span-4 ${before}`}>
            <Magnetic>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("contact");
                }}
                className="btn btn-primary"
              >
                {t("hero.hire")}
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <a href={RESUME_URL} download="Solomon-Asefa-Resume.pdf" className="btn btn-ghost">
                <FiDownload aria-hidden="true" />
                {t("hero.resume")}
              </a>
            </Magnetic>
          </div>

          <nav data-hero-fade aria-label={t("hero.socials")} className={`md:col-span-3 md:justify-self-end ${before}`}>
            <ul className="flex gap-2">
              {SOCIALS.map(({ id, label, icon: Icon, href }) => (
                <li key={id}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${label} (${t("a11y.newTab")})`}
                    className="grid size-11 place-items-center rounded-full border border-line text-ink transition-[color,background-color,border-color] duration-300 hover:border-accent hover:bg-accent hover:text-accent-ink"
                  >
                    <Icon aria-hidden="true" className="size-[1.15rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("about");
          }}
          data-hero-fade
          className={`mt-12 hidden items-center gap-2 text-sm text-muted transition-colors hover:text-ink md:inline-flex ${before}`}
        >
          <FiArrowDown aria-hidden="true" className="motion-safe:animate-bounce" />
          {t("hero.scroll")}
        </a>
      </div>
    </section>
  );
}

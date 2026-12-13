import { useEffect, useMemo, useRef, useState } from "react";
import { t } from "../content/copy";
import { FiArrowDown, FiArrowUpRight, FiDownload } from "react-icons/fi";
import { gsap, SplitText, useGSAP } from "../lib/gsap";
import { useApp } from "../lib/app-context";
import { useArtMode, useInViewport } from "../lib/hooks";
import { RESUME_URL, SOCIALS } from "../data/site";
import { crossPoints } from "../three/pattern";
import Magnetic from "../components/Magnetic";
import CrossCanvas from "../components/CrossCanvas";

/** The reduced-motion version of the cross: the same pattern, drawn once. */
function CrossFallback() {
  const dots = useMemo(() => crossPoints(0.034), []);
  return (
    <svg viewBox="-1.2 -1.2 2.4 2.4" className="size-full" aria-hidden="true">
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={-d.y} r={0.011} fill={d.w > 0.35 ? "var(--accent)" : "var(--ink)"} opacity={0.85} />
      ))}
    </svg>
  );
}

/** Cycles through the roles with a vertical roll. */
function RoleRoll({ roles, reduced }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setI((n) => (n + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, [roles.length, reduced]);
  const prev = (i - 1 + roles.length) % roles.length;
  return (
    <span className="relative inline-grid overflow-hidden pb-[0.12em] align-bottom" aria-hidden="true">
      {roles.map((r, k) => (
        <span
          key={r}
          className="col-start-1 row-start-1 whitespace-nowrap transition-[translate,opacity] duration-700 ease-out-expo"
          style={{ translate: `0 ${k === i ? 0 : k === prev ? -110 : 110}%`, opacity: k === i ? 1 : 0 }}
        >
          {r}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const { introDone, reduced, theme, scrollTo } = useApp();
  const root = useRef(null);
  const art = useRef(null);
  const artVisible = useInViewport(art, "100px");
  const mode = useArtMode(reduced);
  const roles = t("hero.roles");

  useGSAP(
    () => {
      if (!introDone || reduced) return;
      const first = SplitText.create("[data-name-a]", { type: "chars", mask: "chars", aria: "none" });
      const last = SplitText.create("[data-name-b]", { type: "chars", mask: "chars", aria: "none" });
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .from(first.chars, { yPercent: 120, rotate: 8, duration: 1.3, stagger: 0.035 })
        .from(last.chars, { yPercent: 120, rotate: 8, duration: 1.3, stagger: 0.035 }, 0.18)
        .from("[data-hero-rule]", { scaleX: 0, duration: 1.4, ease: "expo.inOut" }, 0.2)
        .from("[data-hero-fade]", { opacity: 0, y: 24, duration: 1, stagger: 0.07 }, 0.5);

      // Scrolling away pulls the name apart, like a poster torn open.
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-name-a]", { xPercent: -18, ease: "none", scrollTrigger: st });
      gsap.to("[data-name-b]", { xPercent: 18, ease: "none", scrollTrigger: st });
      return () => {
        first.revert();
        last.revert();
      };
    },
    { scope: root, dependencies: [introDone, reduced], revertOnUpdate: true }
  );

  const before = !introDone && !reduced ? "opacity-0" : "";
  const [firstName, lastName] = t("hero.name").split(" ");

  return (
    <section
      id="home"
      ref={root}
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pb-6 pt-24 md:pb-8 md:pt-28"
    >
      {/* Phones and low-power devices draw the cross here; capable desktops get the page-wide field. */}
      {mode !== "3d" ? (
        <div
          ref={art}
          role="img"
          aria-label={t("a11y.heroArt")}
          className="pointer-events-none absolute inset-x-0 top-20 h-[36svh] opacity-70 md:inset-y-0 md:left-[38%] md:h-auto md:opacity-100"
        >
          {mode === "2d" && <CrossCanvas introDone={introDone} active={artVisible} theme={theme} />}
          {mode === "static" && (
            <div className="absolute inset-y-[12%] right-[4%] aspect-square max-w-full">
              <CrossFallback />
            </div>
          )}
        </div>
      ) : (
        <span role="img" aria-label={t("a11y.heroArt")} />
      )}

      <div className="shell relative flex flex-wrap items-start justify-between gap-4 text-sm md:text-base">
        <p data-hero-fade className={`flex items-center gap-3 text-muted ${before}`}>
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
          </span>
          {t("hero.location")}
        </p>
        <p data-hero-fade className={`hidden max-w-[26ch] text-right text-muted md:block ${before}`}>
          {t("hero.kicker")}
        </p>
      </div>

      <div className="relative mt-auto">
        <h1 id="hero-title" className="shell">
          <span className="sr-only">
            {t("hero.name")}, {roles.join(" and ")}
          </span>
          <span aria-hidden="true" className={`hero-name block text-ink ${before}`}>
            <span data-name-a className="block will-change-transform">
              {firstName}
            </span>
            <span data-name-b className="block text-right will-change-transform">
              {lastName}
              <span className="text-accent">.</span>
            </span>
          </span>
        </h1>

        <div className="shell">
          <span data-hero-rule aria-hidden="true" className="mt-6 block h-px origin-left bg-line md:mt-8" />
        </div>

        <div className="shell mt-6 grid gap-6 md:mt-8 md:grid-cols-12 md:items-end md:gap-8">
          <p
            data-hero-fade
            className={`font-display text-[clamp(1.6rem,2.6vw,2.4rem)] font-semibold leading-none tracking-[-0.03em] text-accent md:col-span-4 ${before}`}
          >
            <RoleRoll roles={roles} reduced={reduced} />
          </p>

          <p data-hero-fade className={`max-w-[38ch] text-muted md:col-span-4 md:text-lg ${before}`}>
            {t("hero.intro")}
          </p>

          <div data-hero-fade className={`flex flex-wrap items-center gap-3 md:col-span-4 md:justify-end ${before}`}>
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
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <a href={RESUME_URL} download="Solomon-Asefa-Resume.pdf" className="btn btn-ghost">
                <FiDownload aria-hidden="true" />
                {t("hero.resume")}
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="shell mt-6 flex items-center justify-between gap-4 md:mt-8">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("about");
            }}
            data-hero-fade
            className={`inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-ink ${before}`}
          >
            <FiArrowDown aria-hidden="true" className="motion-safe:animate-bounce" />
            {t("hero.scroll")}
          </a>
          <nav data-hero-fade aria-label={t("hero.socials")} className={before}>
            <ul className="flex gap-2">
              {SOCIALS.map(({ id, label, icon: Icon, href }) => (
                <li key={id}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${label} (${t("a11y.newTab")})`}
                    className="grid size-11 place-items-center rounded-full border border-line text-ink transition-[color,background-color,border-color,scale] duration-300 hover:scale-110 hover:border-accent hover:bg-accent hover:text-accent-ink"
                  >
                    <Icon aria-hidden="true" className="size-[1.1rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}

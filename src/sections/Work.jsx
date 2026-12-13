import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { TbBrandTelegram } from "react-icons/tb";
import { gsap, useGSAP } from "../lib/gsap";
import { asset, PROJECTS } from "../data/site";
import SectionMark from "../components/SectionMark";

const isTodo = (p) => !p.image || !p.tags.length || !Object.values(p.links).some(Boolean);

/** Generated cover in the project's hue, used until a real screenshot is added. */
function Cover({ project, tone }) {
  const h = project.hue;
  if (project.image) {
    return (
      <img
        src={asset(project.image)}
        alt=""
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 size-full object-cover ${tone === "mute" ? "grayscale" : ""}`}
      />
    );
  }
  const c1 = tone === "mute" ? `oklch(0.32 0.01 ${h})` : `oklch(0.62 0.13 ${h})`;
  const c2 = tone === "mute" ? `oklch(0.22 0.01 ${h})` : `oklch(0.3 0.08 ${h})`;
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-end overflow-hidden p-6 md:p-10"
      style={{ background: `radial-gradient(90% 120% at 85% 10%, ${c1}, ${c2} 70%)` }}
    >
      <span
        className="pointer-events-none select-none font-display text-[clamp(6rem,18vw,16rem)] font-bold leading-[0.8] tracking-[-0.06em]"
        style={{ color: `oklch(0.95 0.03 ${h} / ${tone === "mute" ? 0.08 : 0.22})` }}
      >
        {project.name.split(" ")[0]}
      </span>
    </div>
  );
}

function ProjectLinks({ project, t }) {
  const { live, bot, code } = project.links;
  const linkCls =
    "inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink";
  const items = [
    live && { href: live, label: t("work.live"), icon: FiArrowUpRight },
    bot && { href: bot, label: t("work.bot"), icon: TbBrandTelegram },
    code && { href: code, label: t("work.code"), icon: FiGithub },
  ].filter(Boolean);

  if (!items.length) {
    return <span className="inline-flex min-h-11 items-center rounded-full border border-dashed border-line px-4 text-sm text-muted">{t("work.soon")}</span>;
  }
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map(({ href, label, icon: Icon }) => (
        <li key={href}>
          <a href={href} target="_blank" rel="noreferrer" className={linkCls}>
            {label}
            <Icon aria-hidden="true" />
            <span className="sr-only">({t("a11y.newTab")})</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({ project, index, total, t, lang }) {
  const media = useRef(null);

  // Colour follows the cursor through a soft circular mask.
  const onMove = (e) => {
    const el = media.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  const onEnter = (e) => e.pointerType === "mouse" && gsap.to(media.current, { "--r": "38%", duration: 0.7, ease: "expo.out" });
  const onLeave = () => gsap.to(media.current, { "--r": "0%", duration: 0.7, ease: "expo.out" });

  return (
    <article
      data-card
      aria-labelledby={`p-${project.id}`}
      className="group relative flex w-full shrink-0 flex-col gap-6 lg:h-[min(44rem,calc(100svh-17rem))] lg:w-[min(64rem,72vw)] lg:flex-row lg:gap-10"
    >
      <div
        ref={media}
        data-cursor
        onPointerMove={onMove}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-surface lg:aspect-auto lg:h-full lg:flex-[1.35]"
        style={{ "--x": "50%", "--y": "50%", "--r": "0%" }}
      >
        <div className="absolute inset-0 hidden [@media(hover:hover)]:block">
          <Cover project={project} tone="mute" />
        </div>
        <div
          className="spot-mask absolute inset-0"
        >
          <Cover project={project} tone="full" />
        </div>
        {import.meta.env.DEV && isTodo(project) && (
          <span className="absolute right-4 top-4 rounded-full bg-ember px-3 py-1 text-xs font-bold text-bg">TODO: real data</span>
        )}
      </div>

      <div className="flex flex-col justify-between gap-6 lg:flex-1 lg:py-2">
        <div>
          <p className="font-display text-sm font-semibold tabular-nums text-accent">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            {project.year && <span className="ml-3 font-sans font-normal text-muted">{project.year}</span>}
          </p>
          <h3 id={`p-${project.id}`} className="display-md mt-4 text-ink">
            {project.name}
          </h3>
          <p className="mt-5 max-w-[42ch] text-muted">{project.summary[lang] ?? project.summary.en}</p>
          {project.tags.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink" aria-label="Tech stack">
              {project.tags.map((tag) => (
                <li key={tag} className="before:mr-4 before:text-line before:content-['/'] first:before:hidden">
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>
        <ProjectLinks project={project} t={t} />
      </div>
    </article>
  );
}

export default function Work() {
  const { t, i18n } = useTranslation();
  const root = useRef(null);
  const track = useRef(null);

  // Desktop: pin the section and travel sideways through the work.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const distance = () => track.current.scrollWidth - window.innerWidth;
        gsap.to(track.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: "[data-pin]",
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        gsap.to("[data-hint-bar]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-pin]", start: "top top", end: () => `+=${distance()}`, scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [i18n.language], revertOnUpdate: true }
  );

  return (
    <section id="work" ref={root} aria-labelledby="work-title" className="relative py-28 lg:py-0">
      <div data-pin className="lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden">
        <div className="shell mb-12 flex flex-wrap items-end justify-between gap-6 lg:mb-10">
          <div>
            <SectionMark n={3}>{t("work.mark")}</SectionMark>
            <h2 id="work-title" className="display-lg mt-6 text-ink">
              {t("work.title")}
            </h2>
          </div>
          <div aria-hidden="true" className="hidden items-center gap-4 text-sm text-muted lg:flex">
            {t("work.hint")}
            <span className="relative block h-px w-32 bg-line">
              <span data-hint-bar className="absolute inset-0 origin-left scale-x-0 bg-accent" />
            </span>
          </div>
        </div>

        <div
          ref={track}
          className="shell flex flex-col gap-20 lg:w-max lg:max-w-none lg:flex-row lg:gap-16 lg:pr-[14vw]"
        >
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} total={PROJECTS.length} t={t} lang={i18n.language} />
          ))}
        </div>
      </div>
    </section>
  );
}

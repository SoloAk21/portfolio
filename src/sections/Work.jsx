import { useRef, useState } from "react";
import { t } from "../content/copy";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { TbBrandTelegram } from "react-icons/tb";
import { gsap, useGSAP } from "../lib/gsap";
import { useFinePointer } from "../lib/hooks";
import { asset, PROJECTS } from "../data/site";
import SectionMark from "../components/SectionMark";

/** Generated cover in the project's hue, used until a real screenshot is added. */
function Cover({ project }) {
  const h = project.hue;
  if (project.image) {
    return <img src={asset(project.image)} alt="" loading="lazy" decoding="async" className="size-full object-cover" />;
  }
  return (
    <div
      aria-hidden="true"
      className="relative flex size-full items-end overflow-hidden p-5"
      style={{ background: `radial-gradient(90% 120% at 85% 10%, oklch(0.66 0.13 ${h}), oklch(0.28 0.08 ${h}) 72%)` }}
    >
      <span
        className="pointer-events-none select-none whitespace-nowrap font-display text-[7rem] font-bold leading-[0.78] tracking-[-0.06em]"
        style={{ color: `oklch(0.96 0.03 ${h} / 0.3)` }}
      >
        {project.name.split(" ")[0]}
      </span>
    </div>
  );
}

function ProjectLinks({ project }) {
  const { live, bot, code } = project.links;
  const items = [
    live && { href: live, label: t("work.live"), icon: FiArrowUpRight },
    bot && { href: bot, label: t("work.bot"), icon: TbBrandTelegram },
    code && { href: code, label: t("work.code"), icon: FiGithub },
  ].filter(Boolean);

  if (!items.length) {
    return <span className="inline-flex min-h-11 items-center rounded-full border border-dashed border-line px-4 text-sm text-muted">{t("work.soon")}</span>;
  }
  return (
    <ul className="flex flex-wrap gap-2 lg:justify-end">
      {items.map(({ href, label, icon: Icon }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-bg/40 px-4 text-sm font-semibold text-ink backdrop-blur-sm transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink"
          >
            {label}
            <Icon aria-hidden="true" />
            <span className="sr-only">({t("a11y.newTab")})</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Row({ project, index, onEnter }) {
  return (
    <li
      data-row
      onPointerEnter={(e) => e.pointerType === "mouse" && onEnter(index)}
      className="group relative border-t border-line last:border-b"
    >
      {/* fill that rises from the baseline on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-0 origin-bottom scale-y-0 bg-surface/70 transition-transform duration-700 ease-out-expo group-hover:scale-y-100"
      />
      <article aria-labelledby={`p-${project.id}`} className="shell relative grid gap-5 py-8 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-10">
        <p className="font-display text-sm font-semibold tabular-nums text-accent lg:col-span-1">
          {String(index + 1).padStart(2, "0")}
          {project.year && <span className="ml-3 font-sans font-normal text-muted lg:ml-0 lg:mt-1 lg:block">{project.year}</span>}
        </p>

        <div className="overflow-hidden pb-[0.06em] lg:col-span-5">
          <h3
            id={`p-${project.id}`}
            translate="no"
            data-row-name
            className="font-display text-[clamp(2.4rem,5.4vw,5.75rem)] font-bold leading-[0.95] tracking-[-0.045em] text-ink transition-[translate,color] duration-700 ease-out-expo group-hover:translate-x-4 group-hover:text-accent"
          >
            {project.name}
          </h3>
        </div>

        <div className="aspect-[16/9] overflow-hidden rounded-2xl lg:hidden">
          <Cover project={project} />
        </div>

        <div className="lg:col-span-4">
          <p className="max-w-[46ch] text-muted">{project.summary}</p>
          {project.tags.length > 0 && (
            <ul translate="no" className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm text-ink" aria-label="Tech stack">
              {project.tags.map((tag, k) => (
                <li key={tag}>
                  {k > 0 && <span aria-hidden="true" className="mr-3 text-accent">/</span>}
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-2">
          <ProjectLinks project={project} />
        </div>
      </article>
    </li>
  );
}

export default function Work() {
  const root = useRef(null);
  const preview = useRef(null);
  const fine = useFinePointer();
  const [active, setActive] = useState(-1);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray("[data-row]", root.current).forEach((row) => {
          gsap.from(row.querySelector("[data-row-name]"), {
            yPercent: 105,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: { trigger: row, start: "top 88%" },
          });
        });
      });

      // The floating preview trails the cursor and leans into its motion.
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const el = preview.current;
        const xTo = gsap.quickTo(el, "x", { duration: 0.7, ease: "power3" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.7, ease: "power3" });
        const rTo = gsap.quickTo(el, "rotation", { duration: 0.9, ease: "power3" });
        let last = 0;
        const move = (e) => {
          xTo(e.clientX);
          yTo(e.clientY);
          rTo(gsap.utils.clamp(-12, 12, (e.clientX - last) * 0.5));
          last = e.clientX;
        };
        window.addEventListener("pointermove", move, { passive: true });
        return () => window.removeEventListener("pointermove", move);
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  const show = active >= 0 && fine;

  return (
    <section id="work" ref={root} aria-labelledby="work-title" className="relative py-28 md:py-44">
      <div className="shell mb-14 flex flex-wrap items-end justify-between gap-6 md:mb-20">
        <div>
          <SectionMark n={3}>{t("work.mark")}</SectionMark>
          <h2 id="work-title" className="display-lg mt-6 text-ink">
            {t("work.title")}
            <sup className="ml-2 align-super font-sans text-[0.25em] font-semibold tracking-normal text-accent">
              ({String(PROJECTS.length).padStart(2, "0")})
            </sup>
          </h2>
        </div>
        <p className="max-w-[34ch] text-muted">{t("work.intro")}</p>
      </div>

      <ol onPointerLeave={() => setActive(-1)}>
        {PROJECTS.map((p, i) => (
          <Row key={p.id} project={p} index={i} onEnter={setActive} />
        ))}
      </ol>

      {/* Cursor-following preview, desktop only */}
      <div ref={preview} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-30 hidden [@media(hover:hover)]:block">
        <div
          className="-ml-[10rem] -mt-[7rem] h-[14rem] w-[20rem] overflow-hidden rounded-2xl shadow-2xl transition-[scale,opacity] duration-500 ease-out-expo"
          style={{ scale: show ? 1 : 0.5, opacity: show ? 1 : 0 }}
        >
          <div
            className="flex h-full flex-col transition-transform duration-700 ease-out-expo"
            style={{ transform: `translateY(-${Math.max(0, active) * 14}rem)` }}
          >
            {PROJECTS.map((p) => (
              <div key={p.id} className="h-[14rem] shrink-0">
                <Cover project={p} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

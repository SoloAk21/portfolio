import { useTranslation } from "react-i18next";
import { STACK } from "../data/site";
import SectionMark from "../components/SectionMark";

function Chip({ name, icon: Icon, extra }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-4 pr-12 font-display text-[clamp(2rem,5.5vw,4.75rem)] font-semibold leading-none tracking-[-0.04em] text-ink md:pr-16 ${extra ? "motion-reduce:hidden" : ""}`}
    >
      <Icon aria-hidden="true" className="size-[0.7em] text-accent" />
      {name}
    </span>
  );
}

function Row({ items, reverse, duration }) {
  // Repeat the set so the loop has no gaps on wide screens.
  const reps = Math.max(2, Math.ceil(12 / items.length));
  const set = Array.from({ length: reps }, () => items).flat();
  return (
    <div
      className="marquee overflow-hidden py-3"
      style={{ "--marquee-duration": `${duration}s`, "--marquee-direction": reverse ? "reverse" : "normal" }}
    >
      <div className="marquee-track flex w-max motion-reduce:w-full motion-reduce:flex-wrap">
        <div className="flex motion-reduce:flex-wrap">
          {set.map((it, i) => (
            <Chip key={`a${i}`} {...it} extra={i >= items.length} />
          ))}
        </div>
        <div className="flex motion-reduce:hidden" aria-hidden="true">
          {set.map((it, i) => (
            <Chip key={`b${i}`} {...it} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Stack() {
  const { t } = useTranslation();
  const groups = Object.keys(STACK);
  return (
    <section id="stack" aria-labelledby="stack-title" className="relative overflow-hidden border-y border-line py-28 md:py-40">
      <div className="shell mb-14 flex flex-wrap items-end justify-between gap-6 md:mb-20">
        <div>
          <SectionMark n={2}>{t("stack.mark")}</SectionMark>
          <h2 id="stack-title" className="display-lg mt-6 max-w-[16ch] text-ink">
            {t("stack.title")}
          </h2>
        </div>
      </div>

      <div className="space-y-10 md:space-y-14">
        {groups.map((g, i) => (
          <div key={g}>
            <h3 className="shell mb-2 flex items-center gap-3 text-sm text-muted">
              <span className="font-semibold text-ink">{t(`stack.groups.${g}`)}</span>
              <span className="text-accent">{STACK[g].length}</span>
            </h3>
            {/* Screen readers get a plain list; the marquee is visual only. */}
            <ul className="sr-only">
              {STACK[g].map((it) => (
                <li key={it.name}>{it.name}</li>
              ))}
            </ul>
            <div aria-hidden="true">
              <Row items={STACK[g]} reverse={i % 2 === 1} duration={28 + STACK[g].length * 3} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

import { lazy, Suspense, useCallback, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { gsap, SplitText, useGSAP } from "../lib/gsap";
import { useApp } from "../lib/app-context";
import { useFinePointer, useInViewport, useNearViewport } from "../lib/hooks";
import { asset, STATS } from "../data/site";
import SectionMark from "../components/SectionMark";

const PhotoScene = lazy(() => import("../three/PhotoScene"));

export default function About() {
  const { t, i18n } = useTranslation();
  const { reduced } = useApp();
  const fine = useFinePointer();
  const root = useRef(null);
  const photo = useRef(null);
  const near = useNearViewport(photo, "300px");
  const visible = useInViewport(photo, "100px");
  const [glReady, setGlReady] = useState(false);
  const onReady = useCallback(() => setGlReady(true), []);
  const useGL = fine && !reduced && near;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Words light up as you read down the paragraph.
        const split = SplitText.create("[data-reveal]", { type: "words", aria: "hidden" });
        const from = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--reveal-from")) || 0.4;
        gsap.fromTo(
          split.words,
          { opacity: from },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: "[data-reveal]", start: "top 80%", end: "bottom 45%", scrub: true },
          }
        );
        gsap.from("[data-photo]", {
          clipPath: "inset(18% 12% 18% 12% round 2rem)",
          scale: 1.08,
          duration: 1.6,
          scrollTrigger: { trigger: "[data-photo]", start: "top 85%" },
        });
        return () => split.revert();
      });

      // Count up the real numbers once.
      root.current.querySelectorAll("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        if (reduced) {
          el.textContent = end;
          return;
        }
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = Math.round(obj.v)),
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [i18n.language, reduced], revertOnUpdate: true }
  );

  return (
    <section id="about" ref={root} aria-labelledby="about-title" className="relative py-28 md:py-44">
      <div className="shell grid gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-12">
          <SectionMark n={1}>
            <span id="about-title">{t("about.mark")}</span>
          </SectionMark>
        </div>

        <div className="md:col-span-7 lg:col-span-8">
          <p className="sr-only">{t("about.lead")}</p>
          <p aria-hidden="true" data-reveal key={`lead-${i18n.language}`} className="display-md max-w-[24ch] text-ink lg:max-w-[28ch]">
            {t("about.lead")}
          </p>
          <p className="mt-10 max-w-[52ch] text-lg text-muted">{t("about.body")}</p>

          <dl className="mt-16 grid grid-cols-3 gap-4 border-t border-line pt-8 md:max-w-xl">
            {STATS.map((s) => (
              <div key={s.id} className="flex flex-col-reverse">
                <dt className="mt-3 text-sm text-muted">{t(`about.stats.${s.id}`)}</dt>
                <dd className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
                  <span data-count={s.value}>{s.value}</span>
                  <span className="text-accent">{s.suffix}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="md:col-span-5 lg:col-span-4">
          <div
            ref={photo}
            data-photo
            data-cursor
            className="relative aspect-[455/640] overflow-hidden rounded-[2rem] bg-surface"
            style={{
              backgroundImage:
                "radial-gradient(120% 70% at 50% 100%, color-mix(in oklch, var(--accent) 28%, transparent), transparent 70%)",
            }}
          >
            <picture>
              <source srcSet={asset("assets/images/portrait.avif")} type="image/avif" />
              <img
                src={asset("assets/images/portrait.webp")}
                alt={t("about.photoAlt")}
                width="455"
                height="640"
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-500 ${glReady ? "opacity-0" : ""}`}
              />
            </picture>
            {useGL && (
              <Suspense fallback={null}>
                <PhotoScene src={asset("assets/images/portrait.webp")} hostRef={photo} active={visible} onReady={onReady} />
              </Suspense>
            )}
          </div>
        </figure>
      </div>
    </section>
  );
}

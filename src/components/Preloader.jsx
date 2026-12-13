import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { gsap, SplitText, useGSAP } from "../lib/gsap";
import { useApp } from "../lib/app-context";

const MAX_WAIT = 900; // ms we wait for fonts before revealing anyway

/** Short name reveal (under 1.5 s), then hands off to the hero. */
export default function Preloader() {
  const { t } = useTranslation();
  const { reduced, setIntroDone, lenis } = useApp();
  const root = useRef(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      if (reduced) {
        setIntroDone(true);
        setGone(true);
        return;
      }
      lenis.current?.stop();
      const fonts = Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, MAX_WAIT))]);
      let split;
      fonts.then(() => {
        if (!root.current) return;
        split = SplitText.create(root.current.querySelector("[data-name]"), { type: "chars", mask: "chars", aria: "none" });
        gsap
          .timeline({
            onComplete: () => {
              lenis.current?.start();
              setGone(true);
            },
          })
          .from(split.chars, { yPercent: 110, duration: 0.6, stagger: 0.025 })
          .fromTo("[data-bar]", { scaleX: 0 }, { scaleX: 1, duration: 0.55, ease: "power2.inOut" }, 0)
          .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 0.55, ease: "expo.inOut" }, "+=0.1")
          .add(() => setIntroDone(true), "-=0.35");
      });
      return () => split?.revert();
    },
    { scope: root }
  );

  if (gone) return null;
  return (
    <div
      ref={root}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-ink text-bg"
      style={{ clipPath: "inset(0 0 0% 0)" }}
    >
      <p data-name className="font-display text-[clamp(2.4rem,8vw,6rem)] font-bold leading-none tracking-[-0.04em]">
        {t("hero.name")}
      </p>
      <span data-bar className="block h-px w-40 origin-left bg-accent" />
    </div>
  );
}

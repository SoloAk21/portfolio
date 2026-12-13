import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap";
import { useApp } from "../lib/app-context";
import { NAV, SOCIALS } from "../data/site";
import { LanguageToggle, ThemeToggle } from "../components/Toggles";

export default function Header() {
  const { t } = useTranslation();
  const { scrollTo, reduced, lenis } = useApp();
  const bar = useRef(null);
  const menu = useRef(null);
  const menuButton = useRef(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Hide on scroll down, show on scroll up.
  useGSAP(() => {
    const show = gsap.quickTo(bar.current, "yPercent", { duration: 0.5, ease: "power3.out" });
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => show(self.direction === 1 && self.scroll() > 160 ? -160 : 0),
    });
  });

  // Track the section in view for aria-current.
  useEffect(() => {
    const triggers = NAV.map((id) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (self) => self.isActive && setActive(id),
        onLeaveBack: () => id === NAV[0] && setActive(""),
      })
    );
    return () => triggers.forEach((st) => st.kill());
  }, []);

  // Full-screen menu with staggered links.
  useGSAP(
    () => {
      const el = menu.current;
      if (!el) return;
      if (open) {
        lenis.current?.stop();
        gsap.set(el, { visibility: "visible" });
        gsap
          .timeline()
          .fromTo(el, { clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }, { clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)", duration: reduced ? 0 : 0.8, ease: "expo.inOut" })
          .fromTo("[data-menu-item]", { yPercent: 120 }, { yPercent: 0, stagger: 0.06, duration: reduced ? 0 : 0.8 }, reduced ? 0 : 0.25);
        el.querySelector("a")?.focus({ preventScroll: true });
      } else if (el.style.visibility === "visible") {
        lenis.current?.start();
        gsap.to(el, {
          clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)",
          duration: reduced ? 0 : 0.6,
          ease: "expo.inOut",
          onComplete: () => gsap.set(el, { visibility: "hidden" }),
        });
      }
    },
    { dependencies: [open], scope: menu }
  );

  // Keep focus inside the open menu: everything behind it becomes inert.
  useEffect(() => {
    const behind = [document.getElementById("main"), document.querySelector("footer")];
    behind.forEach((el) => el && (el.inert = open));
    return () => behind.forEach((el) => el && (el.inert = false));
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    scrollTo(id);
  };

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[110] -translate-y-24 rounded-full bg-accent px-5 py-3 font-semibold text-accent-ink focus:translate-y-0"
      >
        {t("a11y.skip")}
      </a>

      <header ref={bar} className="fixed inset-x-0 top-0 z-[60] pt-[max(1rem,env(safe-area-inset-top))]">
        <div className="shell flex items-center justify-between gap-4">
          <a
            href="#home"
            onClick={go("home")}
            translate="no"
            className="font-display text-2xl font-bold tracking-[-0.04em] text-ink"
            aria-label="SoloAk, back to top"
          >
            SoloAk<span className="text-accent">.</span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-full border border-line/70 bg-bg/70 p-1.5 backdrop-blur-md md:flex"
          >
            {NAV.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={go(id)}
                aria-current={active === id ? "true" : undefined}
                className="rounded-full px-4 py-2 text-[0.9375rem] text-muted transition-colors hover:text-ink aria-[current]:bg-surface aria-[current]:text-ink"
              >
                {t(`nav.${id}`)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t("a11y.menuClose") : t("a11y.menuOpen")}
              className="relative z-[60] grid size-10 place-items-center rounded-full border border-line bg-bg md:hidden"
            >
              <span aria-hidden="true" className="relative block h-3 w-4">
                <span className={`absolute left-0 top-0 h-[1.5px] w-full bg-ink transition-transform duration-500 ease-out-expo ${open ? "translate-y-[5px] rotate-45" : ""}`} />
                <span className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-ink transition-transform duration-500 ease-out-expo ${open ? "-translate-y-[5.5px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menu}
        role="dialog"
        aria-modal="true"
        aria-label={t("a11y.menuOpen")}
        className="invisible fixed inset-0 z-[55] flex flex-col justify-between overscroll-contain bg-surface px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-28 md:hidden"
        style={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
      >
        <nav aria-label="Mobile">
          <ol className="space-y-2">
            {NAV.map((id, i) => (
              <li key={id} className="overflow-hidden">
                <a
                  data-menu-item
                  href={`#${id}`}
                  onClick={go(id)}
                  tabIndex={open ? 0 : -1}
                  className="flex items-baseline gap-4 py-1 font-display text-[clamp(2.75rem,14vw,4.5rem)] font-semibold leading-none tracking-[-0.04em] text-ink"
                >
                  <span className="text-base font-medium text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {t(`nav.${id}`)}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-muted">
          {SOCIALS.map((s) => (
            <li key={s.id}>
              <a href={s.href} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1} className="link-underline">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

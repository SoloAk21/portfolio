import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiArrowUp } from "react-icons/fi";
import { useApp } from "../lib/app-context";
import { NAV, SOCIALS } from "../data/site";
import Magnetic from "../components/Magnetic";

function useAddisTime(locale) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(id);
  }, []);
  return new Intl.DateTimeFormat(locale === "am" ? "am-ET" : "en-GB", {
    timeZone: "Africa/Addis_Ababa",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(now);
}

export default function Footer() {
  const { t, i18n } = useTranslation();
  const { scrollTo } = useApp();
  const time = useAddisTime(i18n.language);
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line pt-20">
      <div className="shell grid gap-12 md:grid-cols-12">
        <nav aria-label="Footer" className="md:col-span-3">
          <ul className="space-y-2">
            {NAV.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(id);
                  }}
                  className="text-ink transition-colors hover:text-accent"
                >
                  {t(`nav.${id}`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="space-y-2 md:col-span-3">
          {SOCIALS.map((s) => (
            <li key={s.id}>
              <a href={s.href} target="_blank" rel="noreferrer" className="text-ink transition-colors hover:text-accent">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="md:col-span-3">
          <p className="text-sm text-muted">{t("footer.time")}</p>
          <p className="mt-1 font-display text-3xl font-semibold tabular-nums tracking-[-0.03em] text-ink">
            <time>{time}</time> <span className="text-base font-normal text-muted">GMT+3</span>
          </p>
        </div>
        <div className="md:col-span-3 md:justify-self-end">
          <Magnetic>
            <button
              type="button"
              onClick={() => scrollTo("home")}
              className="btn btn-ghost"
            >
              <FiArrowUp aria-hidden="true" />
              {t("footer.top")}
            </button>
          </Magnetic>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="mt-16 select-none whitespace-nowrap text-center font-display text-[clamp(4rem,19vw,20rem)] font-bold leading-[0.78] tracking-[-0.065em] text-ink"
      >
        SoloAk<span className="text-accent">.</span>
      </p>

      <div className="shell flex flex-col gap-2 border-t border-line py-6 text-sm text-muted md:flex-row md:justify-between">
        <p>
          {t("footer.copyright", { year })} {t("footer.rights")}
        </p>
        <p>{t("hero.location")}</p>
      </div>
    </footer>
  );
}

import { t } from "../content/copy";
import { useApp } from "../lib/app-context";

export function ThemeToggle() {
  const { theme, toggleTheme } = useApp();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? t("a11y.themeToLight") : t("a11y.themeToDark")}
      className="grid size-10 place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink"
    >
      {/* A sun that eclipses into a moon */}
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
        <mask id="eclipse">
          <rect width="24" height="24" fill="white" />
          <circle
            cx={dark ? 17 : 30}
            cy={dark ? 7 : -6}
            r="7"
            fill="black"
            className="transition-[cx,cy] duration-700 ease-out-expo"
          />
        </mask>
        <circle cx="12" cy="12" r={dark ? 8 : 5} fill="currentColor" mask="url(#eclipse)" className="transition-[r] duration-700 ease-out-expo" />
        <g
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className={`origin-center [transform-box:fill-box] transition-[rotate,scale,opacity] duration-700 ease-out-expo ${dark ? "rotate-45 scale-0 opacity-0" : "opacity-100"}`}
        >
          <path d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M4.6 19.4 6 18M18 6l1.4-1.4" />
        </g>
      </svg>
    </button>
  );
}

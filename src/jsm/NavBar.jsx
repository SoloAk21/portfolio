import { useEffect, useState } from "react";
import { useApp } from "../lib/app-context";
import { NAV_LINKS } from "../data/jsm";

export default function NavBar() {
  const { scrollTo } = useApp();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const go = (id) => (e) => {
    e.preventDefault();
    scrollTo(id);
  };
  return (
    <header
      className={`fixed inset-x-0 top-0 z-[60] transition-[background-color,padding,backdrop-filter] duration-300 ${
        scrolled ? "bg-black/80 py-4 backdrop-blur-md" : "py-6 md:py-8"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-black">
        Skip to main content
      </a>
      <div className="padding-x mx-auto flex max-w-[110rem] items-center justify-between gap-6">
        <a href="#hero" onClick={go("hero")} className="whitespace-nowrap text-lg font-semibold text-white-50 transition-transform duration-300 hover:scale-105 md:text-2xl">
          Solomon <span className="text-muted">|</span> SoloAk
        </a>
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex gap-8">
            {NAV_LINKS.map((l) => (
              <li key={l.id} className="group relative">
                <a href={`#${l.id}`} onClick={go(l.id)} className="text-white-50 transition-colors hover:text-white">
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-white transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#contact" onClick={go("contact")} className="group flex">
          <span className="relative overflow-hidden whitespace-nowrap rounded-lg bg-white px-4 py-2 text-sm text-black md:px-5 md:py-2.5 md:text-base transition-colors duration-300 group-hover:bg-black group-hover:text-white">
            <span className="absolute inset-0 origin-right scale-x-0 bg-surface-2 transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
            <span className="relative font-medium">Contact me</span>
          </span>
        </a>
      </div>
    </header>
  );
}

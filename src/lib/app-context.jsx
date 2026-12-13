import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";
import { useReducedMotion } from "./hooks";

const AppContext = createContext(null);
const THEME_KEY = "soloak-theme";

function readTheme() {
  const attr = document.documentElement.dataset.theme;
  return attr === "light" ? "light" : "dark";
}

export function AppProvider({ children }) {
  const reduced = useReducedMotion();
  const [theme, setTheme] = useState(readTheme);
  const [introDone, setIntroDone] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#17120e" : "#f4efe6");
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* storage blocked */
    }
  }, [theme]);

  // Smooth scroll on GSAP's ticker, so Lenis and ScrollTrigger share one clock.
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ lerp: 0.1, autoRaf: false });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  const scrollTo = useCallback(
    (target) => {
      const el = typeof target === "string" ? document.getElementById(target) : target;
      if (!el && target !== 0) return;
      if (lenisRef.current) lenisRef.current.scrollTo(el ?? 0, { offset: 0, duration: 1.4 });
      else (el ?? document.body).scrollIntoView({ behavior: "auto" });
      if (el) {
        el.setAttribute("tabindex", "-1");
        el.focus({ preventScroll: true });
      }
    },
    []
  );

  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () => setTheme((t) => (t === "dark" ? "light" : "dark")),
      introDone,
      setIntroDone,
      reduced,
      lenis: lenisRef,
      scrollTo,
    }),
    [theme, introDone, reduced, scrollTo]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useApp = () => useContext(AppContext);

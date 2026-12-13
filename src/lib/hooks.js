import { useEffect, useState, useSyncExternalStore } from "react";

function mediaStore(query) {
  return {
    subscribe(cb) {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", cb);
      return () => mql.removeEventListener("change", cb);
    },
    get: () => window.matchMedia(query).matches,
  };
}

/** Live boolean for a CSS media query. */
export function useMedia(query) {
  const [store] = useState(() => mediaStore(query));
  return useSyncExternalStore(store.subscribe, store.get, () => false);
}

export const useReducedMotion = () => useMedia("(prefers-reduced-motion: reduce)");
export const useFinePointer = () => useMedia("(hover: hover) and (pointer: fine)");

/** True once the element has come within `margin` of the viewport. Never flips back. */
export function useNearViewport(ref, margin = "200px") {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin, near]);
  return near;
}

/** Live visibility, for pausing render loops off screen. */
export function useInViewport(ref, margin = "0px") {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return visible;
}

/** A rough "can this device afford the full 3D scene" check. */
export function deviceTier() {
  if (typeof window === "undefined") return "low";
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 4;
  const small = window.innerWidth < 768;
  if (cores <= 4 || mem <= 2 || navigator.connection?.saveData) return "low";
  return small ? "mid" : "high";
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * How the particle art is drawn: "3d" (the page-wide WebGL field) on capable
 * desktops, "2d" (a canvas cross in the hero) on phones and low-power devices,
 * "static" (an SVG) for reduced motion.
 */
export function useArtMode(reduced) {
  const [base] = useState(() => (hasWebGL() && deviceTier() === "high" ? "3d" : "2d"));
  return reduced ? "static" : base;
}

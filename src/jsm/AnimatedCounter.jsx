import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { useApp } from "../lib/app-context";

export default function AnimatedCounter({ items }) {
  const root = useRef(null);
  const { reduced } = useApp();
  useGSAP(
    () => {
      root.current.querySelectorAll("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        if (reduced) return;
        const o = { v: 0 };
        gsap.to(o, {
          v: end,
          duration: 2.2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
          onUpdate: () => (el.textContent = Math.round(o.v)),
        });
      });
    },
    { scope: root, dependencies: [reduced] }
  );
  return (
    <div ref={root} className="padding-x relative z-10 mx-auto mt-10 max-w-[110rem] pb-10 xl:mt-0">
      <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((c) => (
          <div key={c.label} className="flex flex-col-reverse justify-center rounded-xl bg-surface p-8 md:p-10">
            <dt className="text-lg text-white-50">{c.label}</dt>
            <dd className="mb-2 text-5xl font-bold tabular-nums text-white">
              <span data-count={c.value}>{c.value}</span>
              {c.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

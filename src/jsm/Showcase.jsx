import { useRef } from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { TbBrandTelegram } from "react-icons/tb";
import { gsap, useGSAP } from "../lib/gsap";
import { SHOWCASE } from "../data/jsm";
import { Cover, Tilt } from "./ui";

function Links({ p }) {
  const items = [
    p.links.live && { href: p.links.live, label: "Live site", icon: FiArrowUpRight },
    p.links.bot && { href: p.links.bot, label: "Open the bot", icon: TbBrandTelegram },
    p.links.code && { href: p.links.code, label: "Source code", icon: FiGithub },
  ].filter(Boolean);
  if (!items.length) return <p className="text-sm text-muted">Link coming soon</p>;
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map(({ href, label, icon: Icon }) => (
        <li key={href}>
          <a href={href} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-surface-2 px-4 text-sm font-medium text-white-50 transition-colors hover:bg-white hover:text-black">
            {label} <Icon aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Tags({ p }) {
  if (!p.tags.length) return null;
  return (
    <ul className="flex flex-wrap gap-2 text-xs text-muted" aria-label="Tech stack">
      {p.tags.map((t) => (
        <li key={t} className="rounded-full border border-line px-2.5 py-1">
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function Showcase() {
  const root = useRef(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 1.5 });
        gsap.utils.toArray("[data-show]", root.current).forEach((card, i) => {
          gsap.fromTo(
            card,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, delay: 0.3 * (i % 3), ease: "power2.out", scrollTrigger: { trigger: card, start: "top bottom-=100" } }
          );
        });
        // covers unmask from the bottom, then drift inside their frame
        gsap.utils.toArray("[data-reveal]", root.current).forEach((el) => {
          gsap.fromTo(el, { clipPath: "inset(100% 0 0 0 round 0.75rem)" }, { clipPath: "inset(0% 0 0 0 round 0.75rem)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 85%" } });
          gsap.fromTo(el.querySelector("[data-parallax]"), { yPercent: -10 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  const { main, side, more } = SHOWCASE;
  return (
    <section id="work" ref={root} aria-labelledby="work-title" className="padding-x mx-auto mt-14 max-w-[110rem] py-16 md:mt-20">
      <h2 id="work-title" className="sr-only">Selected work</h2>
      <div className="flex flex-col gap-10 xl:flex-row">
        <article data-show className="flex flex-col gap-6 xl:w-[60%]">
          <Tilt data-cursor="View" className="h-[22rem] rounded-xl md:h-[34rem]">
            <div data-reveal className="size-full overflow-hidden rounded-xl">
              <div data-parallax className="h-[115%] w-full">
                <Cover project={main} />
              </div>
            </div>
          </Tilt>
          <div className="space-y-4">
            <h3 className="text-2xl font-bold md:text-3xl">
              {main.name}: a Telegram store for cards and design orders
            </h3>
            <p className="max-w-[60ch] text-white-50 md:text-xl">{main.summary}</p>
            <Tags p={main} />
            <Links p={main} />
          </div>
        </article>

        <div className="flex flex-col gap-10 md:flex-row xl:w-[40%] xl:flex-col">
          {side.map((p) => (
            <article key={p.id} data-show className="flex flex-1 flex-col gap-5">
              <Tilt data-cursor="View" className="h-56 rounded-xl md:h-52 xl:h-[16rem]">
                <div data-reveal className="size-full overflow-hidden rounded-xl">
                  <div data-parallax className="h-[115%] w-full">
                    <Cover project={p} size="sm" />
                  </div>
                </div>
              </Tilt>
              <h3 className="text-xl font-semibold md:text-2xl">{p.name}</h3>
              <p className="line-clamp-3 text-white-50">{p.summary}</p>
              <Links p={p} />
            </article>
          ))}
        </div>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {more.map((p) => (
          <Tilt key={p.id} max={6} data-show className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-6">
            <div className="h-32 overflow-hidden rounded-lg">
              <Cover project={p} size="sm" />
            </div>
            <h3 className="text-xl font-semibold">{p.name}</h3>
            <p className="text-sm text-white-50">{p.summary}</p>
            <Tags p={p} />
            <div className="mt-auto pt-2">
              <Links p={p} />
            </div>
          </Tilt>
        ))}
      </div>
    </section>
  );
}

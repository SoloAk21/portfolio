import { STACK } from "../data/site";

const ALL = Object.values(STACK).flat();

export default function LogoShowcase() {
  const row = [...ALL, ...ALL];
  return (
    <div className="relative my-10 md:my-20" aria-label="Tools I use">
      <ul className="sr-only">
        {ALL.map((t) => (
          <li key={t.name}>{t.name}</li>
        ))}
      </ul>
      <div aria-hidden="true" className="relative overflow-hidden">
        <div className="gradient-edge-l absolute inset-y-0 left-0 z-10 w-20 md:w-48" />
        <div className="gradient-edge-r absolute inset-y-0 right-0 z-10 w-20 md:w-48" />
        <div className="marquee-x">
          {row.map(({ name, icon: Icon }, i) => (
            <div key={i} className="flex shrink-0 items-center gap-3 px-8 text-muted grayscale transition-colors hover:text-white md:px-12">
              <Icon className="size-10 md:size-12" />
              <span className="text-lg font-medium md:text-xl" translate="no">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

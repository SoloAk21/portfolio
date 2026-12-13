import { FEATURES } from "../data/jsm";

export default function FeatureCards() {
  return (
    <div className="padding-x mx-auto w-full max-w-[110rem]">
      <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, desc }) => (
          <li key={title} className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-8">
            <span className="grid size-14 place-items-center rounded-full bg-surface-2 text-white-50">
              <Icon aria-hidden="true" className="size-6" />
            </span>
            <h3 className="text-2xl font-semibold text-white">{title}</h3>
            <p className="text-lg text-white-50">{desc}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

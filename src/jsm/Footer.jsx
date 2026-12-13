import { SOCIALS } from "../data/site";

export default function Footer() {
  return (
    <footer className="padding-x mx-auto my-10 flex max-w-[110rem] flex-col items-center gap-7 text-white-50 md:flex-row md:justify-between">
      <p className="text-center md:text-left">Built in Addis Ababa, Ethiopia</p>
      <ul className="flex items-center gap-3">
        {SOCIALS.map(({ id, label, icon: Icon, href }) => (
          <li key={id}>
            <a href={href} target="_blank" rel="noreferrer" aria-label={`${label} (opens in a new tab)`} className="grid size-11 place-items-center rounded-xl border border-line bg-surface transition-colors hover:bg-surface-2 hover:text-white">
              <Icon aria-hidden="true" className="size-5" />
            </a>
          </li>
        ))}
      </ul>
      <p className="text-center md:text-right">© {new Date().getFullYear()} Solomon Asefa. All rights reserved.</p>
    </footer>
  );
}

import { skillGroups } from "../data/portfolio";

const items = skillGroups.flatMap((group) => group.skills).filter((skill) => skill.icon);

function Row({ hidden = false }) {
  return (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {items.map(({ name, icon: Icon }) => (
        <li key={name} className="flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight text-fg">
          <Icon size={20} className="text-muted" aria-hidden="true" />
          {name}
          <span className="ml-8 text-accent-ink" aria-hidden="true">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Infinite strip of the tech stack. Pauses on hover; static with reduced motion. */
export default function Marquee() {
  return (
    <div className="group relative overflow-hidden border-y border-line bg-surface py-5" aria-label="Technologies I use">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-linear-to-r from-surface to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-linear-to-l from-surface to-transparent" />
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}

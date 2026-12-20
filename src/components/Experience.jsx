import { LuBriefcase, LuGraduationCap, LuMapPin } from "react-icons/lu";
import { timeline } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";
import TagList from "./ui/TagList";

const kindIcon = { Work: LuBriefcase, Academic: LuGraduationCap };

function TimelineEntry({ entry, isLast }) {
  const { kind, period, title, org, location, summary, groups, stack } = entry;
  const Icon = kindIcon[kind];
  const isWork = kind === "Work";

  return (
    <div className="relative grid gap-4 md:grid-cols-[180px_1fr] md:gap-10">
      {/* Period (left column on desktop) */}
      <div className="flex items-center gap-3 md:block md:pt-6 md:text-right">
        <p className="font-mono text-sm text-fg">{period}</p>
        <p className="font-mono text-xs uppercase tracking-wider text-subtle md:mt-1">{kind}</p>
      </div>

      {/* Rail + node */}
      <div className="relative pl-10 md:pl-12">
        <span
          className={`absolute top-0 left-[15px] w-px bg-line md:left-[19px] ${isLast ? "h-8" : "-bottom-12 md:-bottom-14"}`}
          aria-hidden="true"
        />
        <span
          className={`absolute top-5 left-0 grid h-8 w-8 place-items-center rounded-full border md:h-10 md:w-10 ${
            isWork ? "border-accent bg-accent text-accent-contrast" : "border-line-strong bg-surface text-muted"
          }`}
          aria-hidden="true"
        >
          <Icon size={15} />
        </span>

        <article className="panel p-6 sm:p-8">
          <header className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-fg">{title}</h3>
              <p className="mt-1 font-medium text-accent-ink">{org}</p>
            </div>
            {location && (
              <span className="flex items-center gap-1.5 text-xs text-subtle sm:pt-1.5">
                <LuMapPin size={13} aria-hidden="true" />
                {location}
              </span>
            )}
          </header>

          <p className="mt-4 leading-relaxed text-muted">{summary}</p>

          <div className={`mt-6 grid gap-6 ${groups.length > 1 ? "lg:grid-cols-3" : ""}`}>
            {groups.map(({ heading, points }) => (
              <div key={heading ?? points[0]}>
                {heading && (
                  <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">{heading}</h4>
                )}
                <ul className="space-y-2.5">
                  {points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <TagList items={stack} className="mt-7 border-t border-line pt-6" />
        </article>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <Section
      id="experience"
      index="03"
      eyebrow="Experience"
      title="Where I've been"
      accent="building."
      description="Professional work at GoPrime Networks, and the academic AI/ML track that shaped how I build."
    >
      <ol className="space-y-12 md:space-y-14">
        {timeline.map((entry, i) => (
          <Reveal as="li" key={entry.title} delay={i * 80}>
            <TimelineEntry entry={entry} isLast={i === timeline.length - 1} />
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

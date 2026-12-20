import { LuBriefcase, LuGraduationCap, LuMapPin } from "react-icons/lu";
import { timeline } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";
import TagList from "./ui/TagList";

const kindIcon = { Work: LuBriefcase, Academic: LuGraduationCap };

function TimelineEntry({ entry, isFirst, isLast }) {
  const { kind, period, title, org, location, summary, groups, stack } = entry;
  const Icon = kindIcon[kind];
  const isWork = kind === "Work";

  return (
    <div className="relative grid gap-4 md:grid-cols-[190px_1fr] md:gap-10">
      {/* Period (left column on desktop) */}
      <div className="flex items-center gap-3 md:block md:pt-7 md:text-right">
        <p className="font-mono text-sm font-medium text-fg">{period}</p>
        <p className="mt-0 flex items-center gap-2 font-mono text-[11px] tracking-wider text-subtle uppercase md:mt-1.5 md:justify-end">
          {isFirst && (
            <span className="rounded-sm border border-fg bg-accent px-1.5 py-px text-[10px] font-semibold text-on-accent dark:border-accent">
              HEAD
            </span>
          )}
          {kind}
        </p>
      </div>

      {/* Rail + node */}
      <div className="relative pl-11 md:pl-14">
        <span
          className={`absolute top-0 left-[17px] w-0.5 bg-[repeating-linear-gradient(to_bottom,var(--border-strong)_0_6px,transparent_6px_12px)] md:left-[21px] ${
            isLast ? "h-8" : "-bottom-12 md:-bottom-14"
          }`}
          aria-hidden="true"
        />
        <span
          className={`absolute top-6 left-0 grid h-9 w-9 place-items-center rounded-full border md:h-11 md:w-11 ${
            isWork ? "border-fg bg-accent text-on-accent dark:border-accent" : "border-line-strong bg-surface text-muted"
          }`}
          aria-hidden="true"
        >
          <Icon size={16} />
        </span>

        <article className="panel spotlight p-6 sm:p-8">
          <header className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-fg">{title}</h3>
              <p className="mt-1 font-semibold text-accent-ink">{org}</p>
            </div>
            {location && (
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-subtle sm:pt-2">
                <LuMapPin size={13} aria-hidden="true" />
                {location}
              </span>
            )}
          </header>

          <p className="mt-4 leading-relaxed text-muted">{summary}</p>

          <div className={`mt-7 grid gap-7 ${groups.length > 1 ? "lg:grid-cols-3" : ""}`}>
            {groups.map(({ heading, points }) => (
              <div key={heading ?? points[0]}>
                {heading && (
                  <h4 className="eyebrow mb-3 flex items-center gap-2 text-fg">
                    <span className="h-2 w-2 rounded-[2px] bg-accent ring-1 ring-fg/60" aria-hidden="true" />
                    {heading}
                  </h4>
                )}
                <ul className="space-y-2.5">
                  {points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-0.5 font-mono text-xs text-subtle" aria-hidden="true">
                        →
                      </span>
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
      index="02"
      eyebrow="Experience"
      title="The build"
      accent="log."
      description="Professional work at GoPrime Networks, and the academic AI/ML track that shaped how I build."
    >
      <ol className="space-y-12 md:space-y-14">
        {timeline.map((entry, i) => (
          <Reveal as="li" key={entry.title} delay={i * 80}>
            <TimelineEntry entry={entry} isFirst={i === 0} isLast={i === timeline.length - 1} />
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

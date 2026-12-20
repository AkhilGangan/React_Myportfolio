import { useState } from "react";
import { FaGithub } from "react-icons/fa6";
import { LuArrowUpRight, LuLock } from "react-icons/lu";
import { featuredProjects, profile, projectFilters, projects } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";
import TagList from "./ui/TagList";

const typeStyles = {
  Professional: "border border-fg bg-accent text-on-accent dark:border-accent",
  Personal: "border border-line-strong bg-surface-2 text-muted",
  Academic: "border border-ember-ink/50 bg-ember/10 text-ember-ink",
};

function TypeBadge({ type }) {
  return (
    <span className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${typeStyles[type]}`}>{type}</span>
  );
}

function RepoLink({ title, repo }) {
  if (!repo) {
    return (
      <span className="flex items-center gap-1.5 font-mono text-[11px] text-subtle">
        <LuLock size={12} aria-hidden="true" />
        private / internal
      </span>
    );
  }
  return (
    <a
      href={repo}
      target="_blank"
      rel="noreferrer"
      aria-label={`${title} — source code on GitHub`}
      className="group/link flex items-center gap-1.5 text-sm font-semibold text-fg underline decoration-accent decoration-2 underline-offset-4 transition hover:decoration-fg"
    >
      <FaGithub aria-hidden="true" />
      Source
      <LuArrowUpRight className="transition group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true" />
    </a>
  );
}

/** Architecture strip: the request path through the system, with a data "packet" travelling along it. */
function Flow({ steps, icon: Icon, index }) {
  return (
    <div className="bg-grid relative flex h-full min-h-64 flex-col justify-between gap-8 border-b border-line bg-surface-2/50 p-6 sm:p-8 lg:border-r lg:border-b-0">
      <div className="flex items-center justify-between">
        <span className="eyebrow">/{String(index + 1).padStart(2, "0")} — architecture</span>
        <span className="grid h-11 w-11 place-items-center rounded-xl border border-fg bg-accent text-on-accent dark:border-accent">
          <Icon size={20} aria-hidden="true" />
        </span>
      </div>

      <ol className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-0">
        {/* connector + packet (desktop) */}
        <span className="absolute top-1/2 right-6 left-6 hidden h-px bg-line-strong sm:block" aria-hidden="true" />
        <span className="pointer-events-none absolute top-1/2 right-6 left-6 z-20 hidden sm:block" aria-hidden="true">
          <span
            className="absolute top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 animate-packet rounded-full border-2 border-surface bg-ember shadow-[0_0_14px_var(--ember)]"
            style={{ animationDelay: `${index * -1.4}s` }}
          />
        </span>
        {steps.map((step, i) => (
          <li key={step} className="relative flex flex-1 items-center sm:justify-center">
            <span className="relative z-10 rounded-lg border border-line-strong bg-surface px-2.5 py-1.5 font-mono text-[11px] whitespace-nowrap text-fg">
              <span className="mr-1.5 text-subtle">{i + 1}</span>
              {step}
            </span>
          </li>
        ))}
      </ol>

      <p className="font-mono text-[11px] text-subtle">request → response</p>
    </div>
  );
}

function FeaturedProject({ project, index }) {
  const { title, type, icon, description, stack, flow, highlights } = project;
  return (
    <Reveal as="article" className="panel spotlight lift grid overflow-hidden lg:grid-cols-[1fr_1.15fr]">
      <Flow steps={flow} icon={icon} index={index} />
      <div className="flex flex-col p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <TypeBadge type={type} />
          <RepoLink title={title} />
        </div>
        <h3 className="mt-5 text-2xl font-bold tracking-tight text-fg sm:text-[1.75rem]">{title}</h3>
        <p className="mt-3 leading-relaxed text-muted">{description}</p>

        <dl className="mt-6 grid grid-cols-2 gap-3">
          {highlights.map(({ value, label }) => (
            <div key={label} className="rounded-xl border border-line bg-bg px-4 py-3">
              <dt className="sr-only">{label}</dt>
              <dd className="font-display text-2xl font-bold tracking-tight text-fg">{value}</dd>
              <dd className="mt-0.5 text-xs text-muted">{label}</dd>
            </div>
          ))}
        </dl>

        <TagList items={stack} className="mt-auto pt-6" />
      </div>
    </Reveal>
  );
}

function ProjectCard({ project, delay }) {
  const { title, type, icon: Icon, description, stack, repo } = project;
  return (
    <Reveal as="article" delay={delay} className="panel spotlight lift flex flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-surface-2 text-fg">
          <Icon size={20} aria-hidden="true" />
        </span>
        <TypeBadge type={type} />
      </div>
      <h3 className="mt-5 text-xl font-bold tracking-tight text-fg">{title}</h3>
      <p className="mt-2.5 text-sm leading-relaxed text-muted">{description}</p>
      <TagList items={stack} className="mt-5" />
      <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
        <RepoLink title={title} repo={repo} />
      </div>
    </Reveal>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const visible = filter === "all" ? projects : projects.filter((project) => project.tags.includes(filter));

  return (
    <Section
      id="projects"
      index="01"
      eyebrow="Selected work"
      title="Things I've"
      accent="shipped."
      description="Production systems from my role at GoPrime first — with the path a request takes through them — then personal and academic projects."
    >
      <div className="space-y-6">
        {featuredProjects.map((project, i) => (
          <FeaturedProject key={project.title} project={project} index={i} />
        ))}
      </div>

      <div className="mt-20 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">More projects</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-fg sm:text-3xl">Side projects &amp; experiments</h3>
        </div>
        <div role="group" aria-label="Filter projects" className="flex w-fit gap-1 rounded-full border border-line bg-surface p-1">
          {projectFilters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              aria-pressed={filter === id}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                filter === id ? "bg-fg text-bg" : "text-muted hover:text-fg"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => (
          <ProjectCard key={project.title} project={project} delay={(i % 3) * 80} />
        ))}
      </div>

      <Reveal className="mt-10 flex justify-center">
        <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost">
          <FaGithub aria-hidden="true" />
          More on GitHub
          <LuArrowUpRight aria-hidden="true" />
        </a>
      </Reveal>
    </Section>
  );
}

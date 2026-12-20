import { useState } from "react";
import { FaGithub } from "react-icons/fa6";
import { LuArrowUpRight, LuLock } from "react-icons/lu";
import { featuredProjects, profile, projectFilters, projects } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";
import TagList from "./ui/TagList";

const typeStyles = {
  Professional: "bg-accent-strong text-accent-contrast",
  Personal: "border border-line bg-surface-2 text-muted",
  Academic: "border border-cyan-ink/40 bg-cyan/10 text-cyan-ink",
};

function TypeBadge({ type }) {
  return (
    <span className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] ${typeStyles[type]}`}>{type}</span>
  );
}

function RepoLink({ title, repo }) {
  if (!repo) {
    return (
      <span className="flex items-center gap-1.5 text-xs text-subtle">
        <LuLock size={12} aria-hidden="true" />
        Code not public
      </span>
    );
  }
  return (
    <a
      href={repo}
      target="_blank"
      rel="noreferrer"
      aria-label={`${title} — source on GitHub`}
      className="group/link flex items-center gap-1.5 text-sm font-medium text-fg transition hover:text-accent-ink"
    >
      <FaGithub size={15} aria-hidden="true" />
      Code
      <LuArrowUpRight
        size={14}
        aria-hidden="true"
        className="transition group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
      />
    </a>
  );
}

function FeaturedCard({ project, index }) {
  const { title, type, icon: Icon, description, stack, repo } = project;

  return (
    <article className="panel panel-hover group grid overflow-hidden md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      {/* Visual panel */}
      <div
        className="relative flex min-h-44 items-center justify-center overflow-hidden border-b border-line md:min-h-full md:border-r md:border-b-0"
        style={{
          background:
            "linear-gradient(135deg, color-mix(in oklab, var(--accent) 12%, var(--surface-2)), var(--surface-2) 55%, color-mix(in oklab, var(--cyan) 14%, var(--surface-2)))",
        }}
      >
        <div className="bg-dots absolute inset-0 opacity-70" aria-hidden="true" />
        <div
          className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"
          style={{ background: "radial-gradient(circle at 50% 50%, var(--glow), transparent 70%)" }}
          aria-hidden="true"
        />
        <span className="absolute top-4 left-5 font-mono text-xs text-subtle">0{index + 1}</span>
        <span className="relative grid h-20 w-20 place-items-center rounded-3xl border border-line bg-surface text-accent shadow-lg shadow-black/5 transition duration-500 group-hover:scale-110 group-hover:-rotate-3">
          <Icon size={34} aria-hidden="true" />
        </span>
      </div>

      <div className="flex flex-col p-6 sm:p-8">
        <div className="mb-4 flex items-center justify-between gap-3">
          <TypeBadge type={type} />
          <RepoLink title={title} repo={repo} />
        </div>
        <h3 className="text-2xl font-semibold tracking-tight text-fg">{title}</h3>
        <p className="mt-3 flex-1 leading-relaxed text-muted">{description}</p>
        <TagList items={stack} className="mt-6" />
      </div>
    </article>
  );
}

function ProjectCard({ project }) {
  const { title, type, icon: Icon, description, stack, repo } = project;

  return (
    <article className="panel panel-hover group flex h-full flex-col p-6">
      <div className="mb-6 flex items-start justify-between gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-surface-2 text-accent transition group-hover:bg-accent group-hover:text-accent-contrast">
          <Icon size={20} aria-hidden="true" />
        </span>
        <TypeBadge type={type} />
      </div>
      <h3 className="text-lg font-semibold tracking-tight text-fg">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{description}</p>
      <TagList items={stack} className="mt-5" />
      <div className="mt-5 border-t border-line pt-4">
        <RepoLink title={title} repo={repo} />
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const visible = filter === "all" ? projects : projects.filter((p) => p.tags.includes(filter));

  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Projects"
      title="Selected"
      accent="work."
      description="Production systems from my role at GoPrime, followed by personal and academic projects."
      className="bg-surface-2/50"
    >
      <div className="grid gap-5">
        {featuredProjects.map((project, i) => (
          <Reveal key={project.title} delay={i * 80}>
            <FeaturedCard project={project} index={i} />
          </Reveal>
        ))}
      </div>

      <div className="mt-20 mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <Reveal as="h3" className="text-2xl font-semibold tracking-tight text-fg">
          More projects
        </Reveal>
        <Reveal>
          <div role="tablist" aria-label="Filter projects" className="inline-flex rounded-full border border-line bg-surface p-1">
            {projectFilters.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={filter === id}
                onClick={() => setFilter(id)}
                className={`rounded-full px-4 py-1.5 text-sm transition duration-200 ${
                  filter === id ? "bg-fg text-bg" : "text-muted hover:text-fg"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <li key={project.title} className="animate-fade-in">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>

      <Reveal className="mt-12 flex justify-center">
        <a href={profile.github} target="_blank" rel="noreferrer" className="btn-outline">
          <FaGithub aria-hidden="true" />
          More on GitHub
          <LuArrowUpRight aria-hidden="true" />
        </a>
      </Reveal>
    </Section>
  );
}

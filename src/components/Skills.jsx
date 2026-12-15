import { skillGroups } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

// Bento layout: the featured AI group spans two rows on large screens.
const layout = {
  ai: "lg:col-span-1 lg:row-span-2",
  backend: "lg:col-span-1",
  frontend: "lg:col-span-1",
  data: "lg:col-span-1",
  devops: "lg:col-span-1",
};

function SkillGroup({ group }) {
  const { title, icon: Icon, skills, featured } = group;

  return (
    <div
      className={`panel panel-hover group relative h-full overflow-hidden p-6 sm:p-7 ${
        featured ? "bg-linear-to-br from-surface via-surface to-surface-2" : ""
      }`}
    >
      {featured && (
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-80 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--glow), transparent 70%)" }}
          aria-hidden="true"
        />
      )}
      <div className="relative mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-surface-2 text-accent transition group-hover:bg-accent group-hover:text-accent-contrast">
            <Icon size={19} aria-hidden="true" />
          </span>
          <h3 className="font-semibold text-fg">{title}</h3>
        </div>
        <span className="font-mono text-xs text-subtle">{String(skills.length).padStart(2, "0")}</span>
      </div>

      <ul className={`relative flex flex-wrap gap-2 ${featured ? "lg:gap-2.5" : ""}`}>
        {skills.map(({ name, icon: SkillIcon }) => (
          <li key={name} className="chip hover:border-accent hover:text-fg">
            {SkillIcon && <SkillIcon size={14} aria-hidden="true" />}
            {name}
          </li>
        ))}
      </ul>

      {featured && (
        <p className="relative mt-8 border-t border-line pt-5 text-sm leading-relaxed text-muted">
          Explored through my M.Sc. — deep learning, computer vision and NLP — alongside FastAPI services in
          production.
        </p>
      )}
    </div>
  );
}

export default function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Skills"
      title="A toolkit for"
      accent="full-stack AI."
      description="Frontend, backend, data and delivery — plus the AI/ML foundations from my academic work."
      className="bg-surface-2/50"
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
        {skillGroups.map((group, i) => (
          <Reveal key={group.id} delay={i * 70} className={`${layout[group.id] ?? ""} ${group.featured ? "md:col-span-2 lg:col-span-1" : ""}`}>
            <SkillGroup group={group} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

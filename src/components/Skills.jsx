import { skillGroups } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

function SkillGroup({ group, index }) {
  const { title, icon: Icon, skills, featured } = group;

  return (
    <div
      className={`panel spotlight lift relative flex h-full flex-col overflow-hidden p-6 sm:p-7 ${
        featured ? "bg-fg text-bg dark:bg-surface dark:text-fg" : ""
      }`}
    >
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span
            className={`grid h-10 w-10 place-items-center rounded-xl ${
              featured ? "bg-accent text-on-accent" : "border border-line bg-surface-2 text-fg"
            }`}
          >
            <Icon size={19} aria-hidden="true" />
          </span>
          <h3 className={`text-lg font-bold tracking-tight ${featured ? "" : "text-fg"}`}>{title}</h3>
        </div>
        <span className={`font-mono text-xs ${featured ? "opacity-60" : "text-subtle"}`}>
          {String(index + 1).padStart(2, "0")}/{String(skillGroups.length).padStart(2, "0")}
        </span>
      </div>

      <ul className="flex flex-wrap gap-2">
        {skills.map(({ name, icon: SkillIcon }) => (
          <li
            key={name}
            className={
              featured
                ? "inline-flex items-center gap-1.5 rounded-full border border-current/20 px-3 py-1 text-[13px] font-medium transition hover:border-accent hover:bg-accent hover:text-on-accent"
                : "chip hover:border-fg hover:text-fg"
            }
          >
            {SkillIcon && <SkillIcon size={14} aria-hidden="true" />}
            {name}
          </li>
        ))}
      </ul>

      {featured && (
        <div className="mt-auto pt-8">
          <p className="border-t border-current/15 pt-5 text-sm leading-relaxed opacity-75">
            Explored through my M.Sc. — deep learning, computer vision and NLP — alongside FastAPI services in
            production.
          </p>
        </div>
      )}
    </div>
  );
}

export default function Skills() {
  return (
    <Section
      id="skills"
      index="04"
      eyebrow="Skills"
      title="The"
      accent="toolbox."
      description="Frontend, backend, data and delivery — plus the AI/ML foundations from my academic work."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
        {skillGroups.map((group, i) => (
          <Reveal
            key={group.id}
            delay={i * 70}
            className={group.featured ? "md:col-span-2 lg:col-span-1 lg:row-span-2" : ""}
          >
            <SkillGroup group={group} index={i} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

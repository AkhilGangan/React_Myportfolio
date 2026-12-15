import { about } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

export default function About() {
  return (
    <Section id="about" index="01" eyebrow="About" title="Engineering across the stack," accent="with AI in mind.">
      <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <Reveal className="space-y-6 text-base leading-[1.8] text-muted sm:text-[17px]">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </Reveal>

        <ul className="grid gap-4">
          {about.focus.map(({ title, icon: Icon, text }, i) => (
            <Reveal as="li" key={title} delay={i * 90}>
              <div className="panel panel-hover group flex gap-4 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-surface-2 text-accent transition group-hover:bg-accent group-hover:text-accent-contrast">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold text-fg">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}

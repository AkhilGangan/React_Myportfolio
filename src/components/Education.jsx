import { LuArrowUpRight, LuAward, LuGraduationCap, LuTrophy } from "react-icons/lu";
import { achievements, certifications, education } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

/** One row in the certificates / achievements list. Opens the PDF when a file exists. */
function CredentialRow({ title, issuer, date, note, file, icon: Icon }) {
  const content = (
    <>
      <Icon size={17} className="mt-0.5 shrink-0 text-subtle transition group-hover:text-accent" aria-hidden="true" />
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-medium text-fg">{title}</span>
          {note && (
            <span className="rounded-full bg-accent/10 px-2 py-px font-mono text-[10px] uppercase tracking-wider text-accent-ink">
              {note}
            </span>
          )}
        </span>
        <span className="mt-0.5 block text-sm text-muted">{issuer}</span>
        <span className="mt-1 block font-mono text-xs text-subtle sm:hidden">{date}</span>
      </span>
      <span className="hidden shrink-0 pt-0.5 font-mono text-xs text-subtle sm:block">{date}</span>
      {file && (
        <LuArrowUpRight
          size={16}
          className="mt-0.5 shrink-0 text-subtle transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
          aria-hidden="true"
        />
      )}
    </>
  );

  const rowClass = "group flex items-start gap-4 px-5 py-4 sm:px-6";

  return (
    <li className="border-b border-line last:border-b-0">
      {file ? (
        <a
          href={file}
          target="_blank"
          rel="noreferrer"
          className={`${rowClass} transition hover:bg-surface-2`}
          aria-label={`${title}, ${issuer} — open certificate (PDF)`}
        >
          {content}
        </a>
      ) : (
        <div className={rowClass}>{content}</div>
      )}
    </li>
  );
}

export default function Education() {
  return (
    <Section
      id="education"
      index="05"
      eyebrow="Education & Certifications"
      title="Foundations &"
      accent="credentials."
      description="Computer Science degrees from the University of Mumbai, plus courses in data science, AI and engineering practice."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {education.map(({ degree, institution, university, period, cgpa }, i) => (
          <Reveal key={degree} delay={i * 80}>
            <article className="panel panel-hover flex h-full flex-col p-6 sm:p-8">
              <div className="mb-8 flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-surface-2 text-accent">
                  <LuGraduationCap size={21} aria-hidden="true" />
                </span>
                <span className="font-mono text-xs text-subtle">{period}</span>
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-fg">{degree}</h3>
              <p className="mt-1.5 text-muted">{institution}</p>
              {university && <p className="text-sm text-subtle">{university}</p>}
              <p className="mt-auto flex items-baseline gap-2 pt-8">
                <span className="font-serif text-5xl leading-none text-fg">{cgpa}</span>
                <span className="font-mono text-xs text-subtle">/ 10 CGPA</span>
              </p>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <h3 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-subtle">
            <LuAward size={14} aria-hidden="true" />
            Certifications
          </h3>
          <ul className="panel overflow-hidden">
            {certifications.map((cert) => (
              <CredentialRow key={cert.title} {...cert} icon={LuAward} />
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100}>
          <h3 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-subtle">
            <LuTrophy size={14} aria-hidden="true" />
            Achievements
          </h3>
          <ul className="panel overflow-hidden">
            {achievements.map((item) => (
              <CredentialRow key={item.title} {...item} icon={LuTrophy} />
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}

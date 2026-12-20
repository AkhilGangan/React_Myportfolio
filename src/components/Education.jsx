import { LuArrowUpRight, LuAward, LuGraduationCap, LuTrophy } from "react-icons/lu";
import { achievements, certifications, education } from "../data/portfolio";
import useInView from "../hooks/useInView";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

/** One row in the certificates / achievements list. Opens the PDF when a file exists. */
function CredentialRow({ title, issuer, date, note, file, icon: Icon }) {
  const content = (
    <>
      <Icon size={17} className="mt-0.5 shrink-0 text-subtle transition group-hover:text-fg" aria-hidden="true" />
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-semibold text-fg">{title}</span>
          {note && (
            <span className="rounded-sm border border-fg bg-accent px-1.5 py-px font-mono text-[10px] font-semibold tracking-wider text-on-accent uppercase dark:border-accent">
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
          className="mt-0.5 shrink-0 text-subtle transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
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

/** Degree card with the CGPA drawn as a gauge that fills when scrolled into view. */
function DegreeCard({ degree, institution, university, period, cgpa }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const pct = (parseFloat(cgpa) / 10) * 100;

  return (
    <article ref={ref} className="panel spotlight lift flex h-full flex-col p-6 sm:p-8">
      <div className="mb-8 flex items-center justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-surface-2 text-fg">
          <LuGraduationCap size={21} aria-hidden="true" />
        </span>
        <span className="font-mono text-xs text-subtle">{period}</span>
      </div>
      <h3 className="text-2xl font-bold tracking-tight text-fg">{degree}</h3>
      <p className="mt-1.5 text-muted">{institution}</p>
      {university && <p className="text-sm text-subtle">{university}</p>}

      <div className="mt-auto pt-10">
        <p className="flex items-baseline gap-2">
          <span className="font-display text-6xl leading-none font-extrabold tracking-[-0.04em] text-fg">{cgpa}</span>
          <span className="font-mono text-xs text-subtle">/ 10 CGPA</span>
        </p>
        <div
          className="mt-4 h-2.5 overflow-hidden rounded-full border border-line-strong bg-surface-2"
          role="meter"
          aria-valuemin={0}
          aria-valuemax={10}
          aria-valuenow={parseFloat(cgpa)}
          aria-label={`${degree} CGPA`}
        >
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-[1400ms] ease-out"
            style={{ width: inView ? `${pct}%` : "0%" }}
          />
        </div>
      </div>
    </article>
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
        {education.map((item, i) => (
          <Reveal key={item.degree} delay={i * 80}>
            <DegreeCard {...item} />
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <h3 className="eyebrow mb-4 flex items-center gap-2">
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
          <h3 className="eyebrow mb-4 flex items-center gap-2">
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

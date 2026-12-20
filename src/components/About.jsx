import profileImage from "../assets/profile-image.webp";
import { about, education, profile } from "../data/portfolio";
import Logo from "./ui/Logo";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

/** Portrait presented as an engineer's ID badge. */
function IdCard() {
  const msc = education[0];
  const rows = [
    ["Role", profile.role],
    ["Based", profile.location],
    ["Now", profile.company],
    ["M.Sc. CGPA", `${msc.cgpa} / 10`],
  ];

  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      {/* lanyard clip */}
      <div className="mx-auto h-5 w-16 rounded-t-lg border border-b-0 border-line-strong bg-surface-2" aria-hidden="true" />
      <div className="panel lift overflow-hidden border-fg/80 shadow-[6px_6px_0_0_var(--shadow-hard)] transition-transform duration-500 hover:rotate-[-1.5deg] dark:border-line-strong">
        <div className="flex items-center justify-between border-b border-fg/80 bg-accent px-5 py-3 text-on-accent dark:border-line-strong">
          <span className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase">Engineer ID</span>
          <Logo size={26} title="" className="rounded-md ring-1 ring-on-accent/40" />
        </div>
        <div className="p-4">
          <img
            src={profileImage}
            alt={`Portrait of ${profile.name}`}
            width="640"
            height="823"
            loading="lazy"
            className="aspect-[4/4.4] w-full rounded-xl object-cover object-top"
          />
          <p className="mt-4 font-display text-2xl font-bold tracking-tight text-fg">{profile.name}</p>
          <dl className="mt-3 divide-y divide-dashed divide-line-strong border-t border-dashed border-line-strong">
            {rows.map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-4 py-2">
                <dt className="font-mono text-[10px] tracking-[0.16em] text-subtle uppercase">{label}</dt>
                <dd className="text-right text-sm font-medium text-fg">{value}</dd>
              </div>
            ))}
          </dl>
          {/* decorative barcode */}
          <div
            className="mt-3 h-8 opacity-80"
            style={{
              background:
                "repeating-linear-gradient(90deg, var(--fg) 0 2px, transparent 2px 4px, var(--fg) 4px 5px, transparent 5px 9px, var(--fg) 9px 12px, transparent 12px 14px)",
            }}
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <Section
      id="about"
      index="03"
      eyebrow="About"
      title="Engineering across the stack,"
      accent="with AI in mind."
      className="bg-surface-2/40"
    >
      <div className="grid items-start gap-14 lg:grid-cols-[340px_1fr] lg:gap-20">
        <Reveal>
          <IdCard />
        </Reveal>

        <div>
          <Reveal className="space-y-6 text-base leading-[1.8] text-muted sm:text-[17px]">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </Reveal>

          <ul className="mt-12 border-t border-line">
            {about.focus.map(({ title, icon: Icon, text }, i) => (
              <Reveal as="li" key={title} delay={i * 90} className="border-b border-line">
                <div className="group flex items-start gap-5 py-5">
                  <span className="pt-1 font-mono text-xs text-subtle">0{i + 1}</span>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold tracking-tight text-fg">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line-strong text-fg transition group-hover:border-fg group-hover:bg-accent group-hover:text-on-accent">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

import Reveal from "./Reveal";

/**
 * Shared section shell: numbered eyebrow, display heading with an optional
 * serif-italic accent word, and a consistent vertical rhythm.
 */
export default function Section({ id, index, eyebrow, title, accent, description, aside, className = "", children }) {
  return (
    <section id={id} className={`relative py-24 sm:py-32 ${className}`}>
      <div className="container-page">
        <Reveal as="header" className="mb-12 flex flex-col gap-6 sm:mb-16 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-subtle">
              <span className="text-accent-ink">{index}</span>
              <span className="h-px w-10 bg-line-strong" aria-hidden="true" />
              {eyebrow}
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-[2.75rem] sm:leading-[1.1]">
              {title} {accent && <span className="font-serif text-[1.12em] font-normal italic text-accent">{accent}</span>}
            </h2>
            {description && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
          </div>
          {aside}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

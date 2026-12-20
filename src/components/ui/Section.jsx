import Reveal from "./Reveal";

/**
 * Shared section shell: "/01 — EYEBROW" label, display heading with an
 * optional highlighter-marked word, and a consistent vertical rhythm.
 */
export default function Section({ id, index, eyebrow, title, accent, description, aside, className = "", children }) {
  return (
    <section id={id} className={`relative py-24 sm:py-32 ${className}`} aria-labelledby={`${id}-title`}>
      <div className="container-page">
        <Reveal as="header" className="mb-12 flex flex-col gap-6 sm:mb-16 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-5 flex items-center gap-3">
              <span className="font-semibold text-fg">/{index}</span>
              <span className="h-px w-10 bg-line-strong" aria-hidden="true" />
              {eyebrow}
            </p>
            <h2
              id={`${id}-title`}
              className="text-4xl font-bold tracking-[-0.03em] text-fg leading-[1.12] sm:text-5xl sm:leading-[1.12]"
            >
              {title} {accent && <span className="marker">{accent}</span>}
            </h2>
            {description && <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
          </div>
          {aside}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

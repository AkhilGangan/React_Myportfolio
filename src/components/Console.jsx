import { useEffect, useRef, useState } from "react";
import profileImage from "../assets/profile-image.webp";
import { consoleTabs, profile } from "../data/portfolio";
import useInView from "../hooks/useInView";

const TYPE_MS = 45;
const LINE_MS = 90;
const AUTO_ADVANCE_MS = 5200;

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Turns an output object into JSON-ish lines: [{ key, value, last }]. */
function toLines(output) {
  const entries = Object.entries(output);
  return entries.map(([key, value], i) => ({ key, value, last: i === entries.length - 1 }));
}

function Value({ value }) {
  if (Array.isArray(value)) {
    return (
      <>
        <span className="text-subtle">[</span>
        {value.map((item, i) => (
          <span key={item}>
            <span className="text-fg">&quot;{item}&quot;</span>
            {i < value.length - 1 && <span className="text-subtle">, </span>}
          </span>
        ))}
        <span className="text-subtle">]</span>
      </>
    );
  }
  if (typeof value === "number") return <span className="font-semibold text-ember-ink">{value}</span>;
  return <span className="text-fg">&quot;{value}&quot;</span>;
}

/**
 * Hero terminal. Each tab types its command, then prints the answer line by
 * line. It auto-cycles until the visitor picks a tab or hovers it.
 */
export default function Console() {
  const [containerRef, inView] = useInView({ threshold: 0.3 });
  const [tabIndex, setTabIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [shownLines, setShownLines] = useState(0);
  const [paused, setPaused] = useState(false);
  const interacted = useRef(false);

  const tab = consoleTabs[tabIndex];
  const lines = toLines(tab.output);
  const done = typed >= tab.command.length && shownLines >= lines.length;

  // Typing + line reveal for the active tab.
  useEffect(() => {
    if (!inView) return undefined;
    if (prefersReducedMotion()) {
      setTyped(tab.command.length);
      setShownLines(lines.length);
      return undefined;
    }
    if (typed < tab.command.length) {
      const id = setTimeout(() => setTyped((n) => n + 1), TYPE_MS);
      return () => clearTimeout(id);
    }
    if (shownLines < lines.length) {
      const id = setTimeout(() => setShownLines((n) => n + 1), shownLines === 0 ? 220 : LINE_MS);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [inView, typed, shownLines, tab.command.length, lines.length]);

  // Auto-advance to the next tab until the visitor takes over.
  useEffect(() => {
    if (!done || paused || interacted.current || prefersReducedMotion()) return undefined;
    const id = setTimeout(() => select((tabIndex + 1) % consoleTabs.length), AUTO_ADVANCE_MS);
    return () => clearTimeout(id);
  }, [done, paused, tabIndex]);

  function select(index) {
    setTabIndex(index);
    setTyped(0);
    setShownLines(0);
  }

  const onTabClick = (index) => {
    interacted.current = true;
    select(index);
  };

  const onTabKeyDown = (event) => {
    const delta = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    event.preventDefault();
    const next = (tabIndex + delta + consoleTabs.length) % consoleTabs.length;
    onTabClick(next);
    document.getElementById(`console-tab-${consoleTabs[next].id}`)?.focus();
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="panel overflow-hidden border-fg/80 shadow-[6px_6px_0_0_var(--shadow-hard)] dark:border-line-strong"
    >
      {/* Title bar */}
      <div className="flex items-center gap-3 border-b border-line bg-surface-2/60 px-4 py-3">
        <img
          src={profileImage}
          alt=""
          width="32"
          height="32"
          className="h-8 w-8 rounded-full border border-line-strong object-cover object-top"
        />
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate text-sm font-semibold text-fg">{profile.name}</p>
          <p className="truncate font-mono text-[11px] text-subtle">akhil@portfolio: ~</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-accent-ink" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-ink" />
          </span>
          live
        </span>
      </div>

      {/* Tabs */}
      <div role="tablist" aria-label="Terminal commands" className="flex gap-1 overflow-x-auto border-b border-line px-3 py-2">
        {consoleTabs.map(({ id }, i) => {
          const active = i === tabIndex;
          return (
            <button
              key={id}
              id={`console-tab-${id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="console-panel"
              tabIndex={active ? 0 : -1}
              onClick={() => onTabClick(i)}
              onKeyDown={onTabKeyDown}
              className={`shrink-0 rounded-md px-2.5 py-1 font-mono text-xs transition ${
                active ? "bg-accent text-on-accent" : "text-muted hover:bg-surface-2 hover:text-fg"
              }`}
            >
              {id}
            </button>
          );
        })}
      </div>

      {/* Output */}
      <div
        id="console-panel"
        role="tabpanel"
        aria-labelledby={`console-tab-${tab.id}`}
        className="min-h-[15.5rem] px-5 py-5 font-mono text-[12.5px] leading-[1.75] sm:text-[13px]"
      >
        {/* Full answer for screen readers; the animation below is visual only. */}
        <p className="sr-only">
          {tab.command}:{" "}
          {lines.map(({ key, value }) => `${key}: ${Array.isArray(value) ? value.join(", ") : value}`).join("; ")}
        </p>

        <div aria-hidden="true">
          <p className="text-fg">
            <span className="text-accent-ink">❯</span> {tab.command.slice(0, typed)}
            {typed < tab.command.length && <span className="ml-px inline-block h-4 w-2 translate-y-0.5 animate-blink bg-fg" />}
          </p>

          {shownLines > 0 && <p className="text-subtle">{"{"}</p>}
          {lines.slice(0, shownLines).map(({ key, value, last }) => (
            <p key={key} className="animate-[fade-in_0.25s_ease_both] pl-4 break-words">
              <span className="text-accent-ink">&quot;{key}&quot;</span>
              <span className="text-subtle">: </span>
              <Value value={value} />
              {!last && <span className="text-subtle">,</span>}
            </p>
          ))}
          {done && (
            <>
              <p className="text-subtle">{"}"}</p>
              <p className="mt-1 text-fg">
                <span className="text-accent-ink">❯</span>{" "}
                <span className="inline-block h-4 w-2 translate-y-0.5 animate-blink bg-fg" />
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

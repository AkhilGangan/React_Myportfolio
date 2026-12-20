import { useEffect, useMemo, useRef, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { LuCopy, LuCornerDownLeft, LuHash, LuMail, LuMoonStar, LuSearch } from "react-icons/lu";
import { navLinks, profile } from "../data/portfolio";
import { toggleTheme } from "../hooks/useTheme";

const OPEN_EVENT = "command-palette:open";

/** Opens the palette from anywhere (e.g. the navbar button). */
export const openCommandPalette = () => window.dispatchEvent(new Event(OPEN_EVENT));

export const modKeyLabel =
  typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent) ? "⌘" : "Ctrl";

const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
const openUrl = (url) => window.open(url, "_blank", "noopener,noreferrer");

const commands = [
  ...navLinks.map(({ id, label }) => ({
    id: `go-${id}`,
    group: "Navigate",
    label: `Go to ${label}`,
    icon: LuHash,
    run: () => goTo(id),
  })),
  {
    id: "copy-email",
    group: "Actions",
    label: "Copy email address",
    hint: profile.email,
    icon: LuCopy,
    run: () => navigator.clipboard?.writeText(profile.email),
  },
  { id: "email", group: "Actions", label: "Send an email", icon: LuMail, run: () => (window.location.href = `mailto:${profile.email}`) },
  { id: "theme", group: "Actions", label: "Toggle light / dark theme", icon: LuMoonStar, run: toggleTheme },
  { id: "github", group: "Links", label: "GitHub", hint: "AkhilGangan", icon: FaGithub, run: () => openUrl(profile.github) },
  { id: "linkedin", group: "Links", label: "LinkedIn", hint: "in/akhil-gangan", icon: FaLinkedinIn, run: () => openUrl(profile.linkedin) },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const lastFocus = useRef(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? commands.filter((c) => `${c.label} ${c.group} ${c.hint ?? ""}`.toLowerCase().includes(q)) : commands;
  }, [query]);

  // Global shortcuts: Ctrl/⌘+K anywhere, "/" when not typing.
  useEffect(() => {
    const onKey = (event) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName ?? "");
      if ((event.key === "k" || event.key === "K") && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => !value);
      } else if (event.key === "/" && !typing && !open) {
        event.preventDefault();
        setOpen(true);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, [open]);

  // Focus management + scroll lock while open.
  useEffect(() => {
    if (!open) return undefined;
    lastFocus.current = document.activeElement;
    setQuery("");
    setActive(0);
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      document.body.style.overflow = "";
      lastFocus.current?.focus?.();
    };
  }, [open]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    document.getElementById(`cmd-${results[active]?.id}`)?.scrollIntoView({ block: "nearest" });
  }, [active, results]);

  if (!open) return null;

  const run = (command) => {
    setOpen(false);
    // Let the dialog close (and restore scrolling) before acting.
    setTimeout(() => command.run(), 10);
  };

  const onKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (event.key === "Enter" && results[active]) {
      event.preventDefault();
      run(results[active]);
    } else if (event.key === "Tab") {
      event.preventDefault(); // keep focus inside the dialog
    }
  };

  let lastGroup = null;

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh]" onKeyDown={onKeyDown}>
      <button
        type="button"
        aria-label="Close command menu"
        tabIndex={-1}
        className="absolute inset-0 animate-[fade-in_0.2s_ease_both] bg-bg/70 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        className="panel relative w-full max-w-lg animate-[fade-in_0.2s_ease_both] overflow-hidden border-fg/80 shadow-[6px_6px_0_0_var(--shadow-hard)] dark:border-line-strong"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <LuSearch className="shrink-0 text-subtle" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Type a command or search…"
            className="h-14 flex-1 bg-transparent text-[15px] text-fg placeholder:text-subtle focus:outline-none"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-list"
            aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
            aria-autocomplete="list"
          />
          <kbd className="kbd">Esc</kbd>
        </div>

        <ul id="cmd-list" role="listbox" aria-label="Commands" className="max-h-[50vh] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted">No matching commands.</li>}
          {results.map((command, i) => {
            const showGroup = command.group !== lastGroup;
            lastGroup = command.group;
            const Icon = command.icon;
            const selected = i === active;
            return (
              <li key={command.id} role="presentation">
                {showGroup && <p className="eyebrow px-3 pt-3 pb-1.5">{command.group}</p>}
                <div
                  id={`cmd-${command.id}`}
                  role="option"
                  aria-selected={selected}
                  onMouseMove={() => setActive(i)}
                  onClick={() => run(command)}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                    selected ? "bg-accent text-on-accent" : "text-fg"
                  }`}
                >
                  <Icon size={16} aria-hidden="true" className={selected ? "" : "text-subtle"} />
                  <span className="flex-1 font-medium">{command.label}</span>
                  {command.hint && (
                    <span className={`font-mono text-[11px] ${selected ? "opacity-70" : "text-subtle"}`}>{command.hint}</span>
                  )}
                  {selected && <LuCornerDownLeft size={14} aria-hidden="true" />}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 font-mono text-[11px] text-subtle">
          <span className="flex items-center gap-1.5">
            <kbd className="kbd">↑</kbd>
            <kbd className="kbd">↓</kbd> navigate
          </span>
          <span className="flex items-center gap-1.5">
            <kbd className="kbd">↵</kbd> select
          </span>
        </div>
      </div>
    </div>
  );
}

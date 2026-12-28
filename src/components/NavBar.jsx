import { useEffect, useState } from "react";
import { LuArrowUpRight, LuMenu, LuSearch, LuX } from "react-icons/lu";
import { navLinks, profile } from "../data/portfolio";
import useActiveSection from "../hooks/useActiveSection";
import { modKeyLabel, openCommandPalette } from "./CommandPalette";
import Logo from "./ui/Logo";
import ThemeToggle from "./ui/ThemeToggle";

const SECTION_IDS = ["home", ...navLinks.map((link) => link.id)];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const active = useActiveSection(SECTION_IDS);

  // Header background + reading-progress bar.
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(window.scrollY > 12);
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // While the mobile menu is open: lock page scroll, close on Escape or on resize to desktop.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      {/* Reading progress */}
      <div
        className="absolute inset-x-0 top-0 h-[3px] origin-left bg-accent"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <nav className="container-page flex h-16 items-center justify-between gap-4" aria-label="Main">
        <a href="#home" onClick={closeMenu} className="group flex items-center gap-3" aria-label={`${profile.name} — home`}>
          <Logo size={34} className="transition duration-300 group-hover:-rotate-6 group-hover:scale-105" />
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-[15px] font-bold tracking-tight text-fg">{profile.name}</span>
            <span className="block font-mono text-[10.5px] whitespace-nowrap text-subtle">{profile.role}</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map(({ id, label }, i) => {
            const isActive = active === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`group flex items-baseline gap-1 rounded-full px-3 py-1.5 text-sm font-medium transition duration-200 ${
                    isActive ? "bg-accent text-on-accent" : "text-muted hover:text-fg"
                  }`}
                >
                  <span className={`font-mono text-[10px] ${isActive ? "opacity-70" : "text-subtle"}`}>0{i + 1}</span>
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            className="hidden h-10 items-center gap-2 rounded-full border border-line bg-surface pr-2 pl-3.5 text-sm text-muted transition hover:border-fg hover:text-fg md:flex"
            aria-label="Open command menu"
          >
            <LuSearch size={15} aria-hidden="true" />
            <span>Search</span>
            <span className="flex gap-0.5" aria-hidden="true">
              <kbd className="kbd">{modKeyLabel}</kbd>
              <kbd className="kbd">K</kbd>
            </span>
          </button>
          <button
            type="button"
            onClick={openCommandPalette}
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-fg transition hover:border-fg md:hidden"
            aria-label="Open command menu"
          >
            <LuSearch size={17} aria-hidden="true" />
          </button>
          <ThemeToggle />
          <a href="#contact" className="btn-primary hidden py-2 whitespace-nowrap xl:inline-flex">
            Let&apos;s talk
            <LuArrowUpRight aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-fg transition hover:border-fg lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <LuX size={18} /> : <LuMenu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`bg-grid fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] bg-bg transition duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="container-page flex flex-col pt-4">
          {navLinks.map(({ id, label }, i) => (
            <li
              key={id}
              className={`transition duration-300 ${open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
              style={{ transitionDelay: open ? `${60 + i * 40}ms` : "0ms" }}
            >
              <a
                href={`#${id}`}
                onClick={closeMenu}
                tabIndex={open ? 0 : -1}
                className="flex items-baseline justify-between border-b border-line py-5 font-display text-4xl font-bold tracking-tight text-fg"
              >
                <span className={active === id ? "marker" : ""}>{label}</span>
                <span className="font-mono text-xs font-normal text-subtle">0{i + 1}</span>
              </a>
            </li>
          ))}
          <li
            className={`pt-8 transition duration-300 ${open ? "opacity-100" : "opacity-0"}`}
            style={{ transitionDelay: open ? "320ms" : "0ms" }}
          >
            <a href="#contact" onClick={closeMenu} tabIndex={open ? 0 : -1} className="btn-primary w-full">
              Let&apos;s talk
              <LuArrowUpRight aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

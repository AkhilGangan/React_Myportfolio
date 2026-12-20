import { useEffect, useState } from "react";
import { LuArrowUpRight, LuMenu, LuX } from "react-icons/lu";
import { navLinks, profile } from "../data/portfolio";
import useActiveSection from "../hooks/useActiveSection";
import Logo from "./ui/Logo";
import ThemeToggle from "./ui/ThemeToggle";

const SECTION_IDS = ["home", ...navLinks.map((link) => link.id)];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
        scrolled || open
          ? "border-b border-line bg-bg/80 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]" aria-label="Main">
        <a href="#home" onClick={closeMenu} className="group flex items-center gap-3" aria-label={`${profile.name} — home`}>
          <Logo size={34} className="transition duration-300 group-hover:-rotate-6 group-hover:scale-105" />
          <span className="hidden leading-tight sm:block">
            <span className="block text-sm font-semibold text-fg">{profile.name}</span>
            <span className="block font-mono text-[11px] text-subtle">{profile.role}</span>
          </span>
        </a>

        <ul className="hidden items-center gap-0.5 rounded-full border border-line bg-surface/70 p-1 backdrop-blur lg:flex">
          {navLinks.map(({ id, label }) => {
            const isActive = active === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`block rounded-full px-4 py-1.5 text-sm transition duration-200 ${
                    isActive ? "bg-fg text-bg" : "text-muted hover:bg-surface-2 hover:text-fg"
                  }`}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="#contact" className="btn-primary hidden py-2 lg:inline-flex">
            Let&apos;s talk
            <LuArrowUpRight aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-fg transition hover:border-accent lg:hidden"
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
        className={`fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] bg-bg transition duration-300 sm:top-[4.5rem] sm:h-[calc(100dvh-4.5rem)] lg:hidden ${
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
                className={`flex items-baseline justify-between border-b border-line py-5 text-3xl font-semibold tracking-tight ${
                  active === id ? "text-accent-ink" : "text-fg"
                }`}
              >
                {label}
                <span className="font-mono text-xs font-normal text-subtle">0{i + 1}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

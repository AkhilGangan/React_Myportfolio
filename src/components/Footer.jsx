import { LuArrowUp } from "react-icons/lu";
import { profile, socialLinks } from "../data/portfolio";
import { modKeyLabel } from "./CommandPalette";
import Logo from "./ui/Logo";

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t border-line">
      <div className="container-page pt-14">
        {/* Oversized outlined wordmark */}
        <p
          className="text-outline font-display text-[15vw] leading-[0.85] font-extrabold tracking-[-0.06em] select-none lg:text-[10.5rem]"
          aria-hidden="true"
        >
          Akhil Gangan
        </p>
      </div>

      <div className="container-page flex flex-col items-center justify-between gap-6 border-t border-line py-8 sm:flex-row">
        <div className="flex items-center gap-3">
          <Logo size={30} title="" />
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-fg">{profile.name}</p>
            <p className="font-mono text-[11px] text-subtle">
              © {new Date().getFullYear()} · designed &amp; built by me · React + Vite + Tailwind
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <span className="mr-3 hidden items-center gap-1.5 text-xs text-subtle md:flex">
            press <kbd className="kbd">{modKeyLabel}</kbd>
            <kbd className="kbd">K</kbd>
          </span>
          {socialLinks.map(({ label, href, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              aria-label={label}
              className="grid h-10 w-10 place-items-center rounded-full text-muted transition hover:bg-surface-2 hover:text-fg"
            >
              <Icon size={17} />
            </a>
          ))}
          <a
            href="#home"
            aria-label="Back to top"
            className="ml-2 grid h-10 w-10 place-items-center rounded-full border border-fg bg-accent text-on-accent transition hover:-translate-y-0.5 dark:border-accent"
          >
            <LuArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}

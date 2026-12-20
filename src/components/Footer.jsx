import { LuArrowUp } from "react-icons/lu";
import { profile, socialLinks } from "../data/portfolio";
import Logo from "./ui/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <div className="flex items-center gap-3">
          <Logo size={30} title="" />
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-fg">{profile.name}</p>
            <p className="text-xs text-subtle">
              © {new Date().getFullYear()} · {profile.role}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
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
            className="ml-2 grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition hover:-translate-y-0.5 hover:border-accent hover:text-accent-ink"
          >
            <LuArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}

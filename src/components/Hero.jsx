import { LuArrowDownRight, LuMail, LuMapPin } from "react-icons/lu";
import { profile, socialLinks, stats } from "../data/portfolio";
import Console from "./Console";
import Reveal from "./ui/Reveal";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20">
      {/* Graph-paper backdrop */}
      <div className="bg-grid bg-grid-fade pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
        <div>
          <Reveal>
            <p className="chip mb-8">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-accent-ink" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-ink" />
              </span>
              <span className="font-semibold text-fg">{profile.role}</span>
              <span className="text-subtle" aria-hidden="true">
                /
              </span>
              <span className="flex items-center gap-1">
                <LuMapPin size={13} aria-hidden="true" />
                Mumbai, IN
              </span>
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="text-[2.9rem] leading-[1.02] font-extrabold tracking-[-0.032em] text-fg sm:text-7xl lg:text-[5.1rem]">
              Full-stack products.
              <br />
              <span className="marker">Intelligent</span> backends.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.intro}</p>
          </Reveal>

          <Reveal delay={240} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary group">
              See my work
              <LuArrowDownRight className="transition group-hover:rotate-[-45deg]" aria-hidden="true" />
            </a>
            <a href="#contact" className="btn-ghost">
              <LuMail aria-hidden="true" />
              Get in touch
            </a>
            <span className="mx-1 hidden h-6 w-px bg-line-strong sm:block" aria-hidden="true" />
            <ul className="flex items-center gap-1">
              {socialLinks.map(({ label, href, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                    aria-label={label}
                    className="grid h-10 w-10 place-items-center rounded-full text-muted transition hover:bg-surface hover:text-fg"
                  >
                    <Icon size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <Console />
        </Reveal>
      </div>

      {/* Stats */}
      <div className="container-page relative mt-20 sm:mt-24">
        <Reveal delay={300}>
          <dl className="grid gap-3 sm:grid-cols-3">
            {stats.map(({ value, label }) => (
              <div key={label} className="panel flex items-baseline gap-4 px-6 py-5 sm:flex-col sm:gap-2 sm:py-6">
                <dt className="order-2 font-mono text-xs tracking-wide text-muted uppercase">{label}</dt>
                <dd className="order-1 font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

import { LuArrowRight, LuMapPin } from "react-icons/lu";
import profileImage from "../assets/profile-image.webp";
import { heroBadges, profile, socialLinks, stats } from "../data/portfolio";
import Logo from "./ui/Logo";
import Reveal from "./ui/Reveal";

const badgePositions = [
  "-left-6 top-[14%] sm:-left-12",
  "-right-4 top-[44%] sm:-right-10 [animation-delay:-2.3s]",
  "-left-3 bottom-[10%] sm:-left-8 [animation-delay:-4.6s]",
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      {/* Decorative background */}
      <div className="bg-dots pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 right-[-10%] h-[480px] w-[480px] rounded-full opacity-70 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--glow), transparent 65%)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 left-[-12%] h-[380px] w-[380px] rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--glow-cyan), transparent 65%)" }}
        aria-hidden="true"
      />

      <div className="container-page relative grid items-center gap-16 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
        <div>
          <Reveal>
            <p className="chip mb-7 pl-1.5">
              <Logo size={20} title="" />
              <span className="font-medium text-fg">{profile.role}</span>
              <span className="text-subtle" aria-hidden="true">/</span>
              <span className="flex items-center gap-1">
                <LuMapPin size={13} aria-hidden="true" />
                Mumbai
              </span>
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.03em] text-fg sm:text-6xl lg:text-[4.25rem]">
              I build full-stack products &amp;{" "}
              <span className="font-serif font-normal italic tracking-normal text-gradient">intelligent</span>{" "}
              backend services.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.intro}</p>
          </Reveal>

          <Reveal delay={240} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary group">
              Explore my work
              <LuArrowRight className="transition group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a href="#contact" className="btn-outline">
              Get in touch
            </a>
            <span className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden="true" />
            <ul className="flex items-center gap-1">
              {socialLinks.map(({ label, href, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                    aria-label={label}
                    className="grid h-10 w-10 place-items-center rounded-full text-muted transition hover:bg-surface-2 hover:text-fg"
                  >
                    <Icon size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Portrait */}
        <Reveal delay={120} className="mx-auto w-full max-w-[290px] sm:max-w-[340px] lg:max-w-none">
          <div className="relative">
            <div
              className="absolute -inset-5 rounded-[2.5rem] opacity-60 blur-2xl"
              style={{ background: "linear-gradient(135deg, var(--accent), transparent 45%, var(--cyan))" }}
              aria-hidden="true"
            />
            <div className="relative rounded-[2rem] border border-line bg-surface p-2.5 shadow-xl shadow-black/5">
              <img
                src={profileImage}
                alt={`Portrait of ${profile.name}`}
                width="640"
                height="823"
                fetchPriority="high"
                className="aspect-[4/5] w-full rounded-[1.6rem] object-cover object-top"
              />
              <div className="absolute right-6 bottom-6 flex items-center gap-2 rounded-full border border-white/20 bg-black/45 py-1.5 pr-3.5 pl-1.5 text-xs font-medium text-white backdrop-blur-md">
                <Logo size={22} title="" />
                {profile.name}
              </div>
            </div>

            {heroBadges.map(({ label, icon: Icon }, i) => (
              <div
                key={label}
                className={`absolute hidden animate-float items-center gap-2 rounded-xl border border-line bg-surface/90 px-3 py-2 text-xs font-medium text-fg shadow-lg shadow-black/5 backdrop-blur sm:flex ${badgePositions[i]}`}
              >
                <Icon className="text-accent" size={15} aria-hidden="true" />
                {label}
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Stats */}
      <div className="container-page relative mt-20 sm:mt-24">
        <Reveal delay={300}>
          <dl className="grid divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {stats.map(({ value, label }) => (
              <div key={label} className="flex items-baseline gap-4 py-5 sm:flex-col sm:gap-1 sm:px-8 sm:py-7 sm:first:pl-0">
                <dt className="order-2 text-sm text-muted">{label}</dt>
                <dd className="order-1 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

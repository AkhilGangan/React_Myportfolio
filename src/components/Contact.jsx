import { useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { LuArrowUpRight, LuCircleAlert, LuCircleCheck, LuLoaderCircle, LuMail, LuMapPin, LuSend } from "react-icons/lu";
import { profile } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

// Form backend (e.g. Getform). Set in .env.local — see .env.example.
const FORM_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: LuMail },
  { label: "LinkedIn", value: "in/akhil-gangan", href: profile.linkedin, icon: FaLinkedinIn, external: true },
  { label: "GitHub", value: "AkhilGangan", href: profile.github, icon: FaGithub, external: true },
];

const initialForm = { name: "", email: "", message: "" };

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-fg">{label}</span>
      {children}
    </label>
  );
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Without a configured form backend, hand the message to the visitor's email client.
    if (!FORM_ENDPOINT) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(event.currentTarget),
      });
      if (!response.ok) throw new Error(`Request failed with ${response.status}`);
      setForm(initialForm);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section
      id="contact"
      index="06"
      eyebrow="Contact"
      title="Let's build something"
      accent="together."
      description="Have a role, project or question in mind? Send a message — I'll get back to you."
      className="bg-surface-2/50"
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-12">
        <Reveal>
          <ul className="panel overflow-hidden">
            {channels.map(({ label, value, href, icon: Icon, external }) => (
              <li key={label} className="border-b border-line last:border-b-0">
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group flex items-center gap-4 px-5 py-5 transition hover:bg-surface-2 sm:px-6"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-surface-2 text-accent transition group-hover:bg-accent group-hover:text-accent-contrast">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-subtle">{label}</span>
                    <span className="block truncate font-medium text-fg">{value}</span>
                  </span>
                  <LuArrowUpRight
                    className="text-subtle transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 flex items-center gap-2 px-1 text-sm text-muted">
            <LuMapPin className="text-accent" aria-hidden="true" />
            Based in {profile.location}
          </p>
        </Reveal>

        <Reveal delay={100}>
          <form onSubmit={handleSubmit} className="panel space-y-5 p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name">
                <input
                  className="field"
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  value={form.name}
                  onChange={handleChange}
                />
              </Field>
              <Field label="Email">
                <input
                  className="field"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  value={form.email}
                  onChange={handleChange}
                />
              </Field>
            </div>
            <Field label="Message">
              <textarea
                className="field min-h-36 resize-y"
                name="message"
                rows={6}
                placeholder="Tell me a little about what you have in mind…"
                required
                minLength={10}
                value={form.message}
                onChange={handleChange}
              />
            </Field>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button type="submit" className="btn-primary" disabled={status === "sending"}>
                {status === "sending" ? (
                  <LuLoaderCircle className="animate-spin" aria-hidden="true" />
                ) : (
                  <LuSend aria-hidden="true" />
                )}
                {status === "sending" ? "Sending…" : "Send message"}
              </button>

              <p role="status" aria-live="polite" className="text-sm">
                {status === "success" && (
                  <span className="flex items-center gap-2 text-accent-ink">
                    <LuCircleCheck aria-hidden="true" /> Thanks! Your message has been sent.
                  </span>
                )}
                {status === "error" && (
                  <span className="flex items-center gap-2 text-danger">
                    <LuCircleAlert aria-hidden="true" /> Something went wrong — please email me directly.
                  </span>
                )}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

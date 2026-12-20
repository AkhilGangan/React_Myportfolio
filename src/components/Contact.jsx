import { useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  LuArrowUpRight,
  LuCheck,
  LuCircleAlert,
  LuCircleCheck,
  LuCopy,
  LuLoaderCircle,
  LuMapPin,
  LuSend,
} from "react-icons/lu";
import { profile } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

// Form backend (e.g. Getform). Set in .env.local — see .env.example.
const FORM_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;

const channels = [
  { label: "LinkedIn", value: "in/akhil-gangan", href: profile.linkedin, icon: FaLinkedinIn, external: true },
  { label: "GitHub", value: "AkhilGangan", href: profile.github, icon: FaGithub, external: true },
];

const initialForm = { name: "", email: "", message: "" };

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="eyebrow mb-2 block text-fg">{label}</span>
      {children}
    </label>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <div className="panel overflow-hidden border-fg/80 shadow-[6px_6px_0_0_var(--shadow-hard)] dark:border-line-strong">
      <div className="bg-accent px-6 py-6 text-on-accent sm:px-7">
        <p className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase">Fastest reply</p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-2 block font-display text-xl font-bold tracking-tight break-all underline-offset-4 hover:underline sm:text-2xl"
        >
          {profile.email}
        </a>
      </div>
      <div className="flex items-center justify-between gap-3 px-6 py-3 sm:px-7">
        <span className="flex items-center gap-2 text-sm text-muted">
          <LuMapPin size={14} aria-hidden="true" />
          {profile.location}
        </span>
        <button
          type="button"
          onClick={copy}
          className="flex items-center gap-1.5 rounded-full border border-line-strong px-3 py-1.5 text-xs font-semibold text-fg transition hover:border-fg"
        >
          {copied ? <LuCheck aria-hidden="true" /> : <LuCopy aria-hidden="true" />}
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
    </div>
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
      accent="useful."
      description="Have a role, project or question in mind? Send a message — I'll get back to you."
      className="bg-surface-2/40"
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-12">
        <Reveal className="space-y-6">
          <CopyEmail />
          <ul className="panel overflow-hidden">
            {channels.map(({ label, value, href, icon: Icon, external }) => (
              <li key={label} className="border-b border-line last:border-b-0">
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group flex items-center gap-4 px-5 py-4 transition hover:bg-surface-2 sm:px-6"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line-strong text-fg transition group-hover:border-fg group-hover:bg-accent group-hover:text-on-accent">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="eyebrow block">{label}</span>
                    <span className="block truncate font-semibold text-fg">{value}</span>
                  </span>
                  <LuArrowUpRight
                    className="text-subtle transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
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
                className="field min-h-40 resize-y"
                name="message"
                rows={6}
                placeholder="Tell me a little about the role or project…"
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
                  <span className="flex items-center gap-2 font-medium text-accent-ink">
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

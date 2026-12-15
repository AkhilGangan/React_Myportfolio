import { useId } from "react";

/** The "AG" monogram — the same mark as public/favicon.svg. */
export default function Logo({ size = 36, className = "", title = "AG" }) {
  const gradientId = useId();

  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5b4cf0" />
          <stop offset="0.55" stopColor="#7c3aed" />
          <stop offset="1" stopColor="#f0617a" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${gradientId})`} />
      <g fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8.5 47 L19.5 17 L30.5 47" />
        <path d="M13 36 H26" />
        <path d="M53 23.5 A12 12 0 1 0 55.8 34 H46.5" />
      </g>
    </svg>
  );
}

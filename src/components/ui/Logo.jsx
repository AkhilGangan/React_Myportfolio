/** The "AG" monogram — the same mark as public/favicon.svg: ink strokes on Signal Lime. */
export default function Logo({ size = 36, className = "", title = "AG" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      <rect width="64" height="64" rx="16" fill="#c5f23a" />
      <g fill="none" stroke="#111410" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8.5 47 L19.5 17 L30.5 47" />
        <path d="M13 36 H26" />
        <path d="M53 23.5 A12 12 0 1 0 55.8 34 H46.5" />
      </g>
    </svg>
  );
}

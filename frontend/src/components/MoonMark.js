export default function MoonMark({ size = 30, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="moonGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--gold-highlight)" />
          <stop offset="100%" stopColor="var(--accent-primary)" />
        </linearGradient>
      </defs>
      <path
        d="M41.5 6.5a24.5 24.5 0 1 0 15.8 32.2A19.5 19.5 0 0 1 41.5 6.5z"
        fill="url(#moonGrad)"
      />
      <ellipse cx="32" cy="31" rx="28" ry="9.5" fill="none" stroke="var(--accent-primary)" strokeWidth="1.4" opacity="0.6" transform="rotate(-22 32 31)" />
      <circle cx="56" cy="12" r="2" fill="var(--text-primary)" />
    </svg>
  );
}

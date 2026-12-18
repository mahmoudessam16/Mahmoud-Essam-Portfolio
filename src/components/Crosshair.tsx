export function Crosshair({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden>
      <circle cx="8" cy="8" r="4.5" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M8 0v5M8 11v5M0 8h5M11 8h5" stroke="currentColor" strokeWidth="1" />
      <circle cx="8" cy="8" r="1" fill="currentColor" />
    </svg>
  );
}

/**
 * High-resolution scalable recreation of the official GES logo uploaded by the user
 * (swirling segmented globe mark + bold geometric wordmark + dates pill badge).
 * Uses theme-aware ink so it stays crisp in both Dark and Light modes.
 */
export function GesLogo({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      {/* Iconic Swirling Segmented Sphere Emblem (matches uploaded logo) */}
      <svg
        viewBox="0 0 80 80"
        className={compact ? "h-9 w-9 shrink-0" : "h-10 w-10 shrink-0 sm:h-11 sm:w-11"}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="gesOrbGrad" cx="35%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#F2A359" />
            <stop offset="52%" stopColor="#D97E36" />
            <stop offset="100%" stopColor="#A64B18" />
          </radialGradient>
        </defs>
        <circle cx="38" cy="41" r="27" fill="url(#gesOrbGrad)" />
        {/* Dynamic swirling orbital ribbon arcs cutting through the sphere */}
        <path
          d="M17 24 C 31 12, 56 14, 65 24 C 67 26, 65 29, 62 28"
          fill="none"
          stroke="var(--bg-primary)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M12 37 C 28 24, 58 26, 69 36 C 72 39, 69 42, 66 41"
          fill="none"
          stroke="var(--bg-primary)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M13 51 C 29 38, 57 40, 68 50 C 70 52, 68 55, 64 54"
          fill="none"
          stroke="var(--bg-primary)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M20 63 C 34 52, 54 53, 62 60"
          fill="none"
          stroke="var(--bg-primary)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>

      {/* Stacked Wordmark matching uploaded logo */}
      <div className="flex flex-col leading-none">
        <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[var(--fg-primary)] sm:text-[12px]">
          Global
        </span>
        <span className="text-[11px] font-extrabold uppercase tracking-[0.09em] text-[var(--fg-primary)] sm:text-[12px]">
          Entrepreneurship
        </span>
        <div className="mt-0.5 flex items-center gap-1.5">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-[var(--fg-primary)] sm:text-[12px]">
            Summit &apos;27
          </span>
          {!compact && (
            <span className="hidden rounded-[3px] bg-[var(--accent)] px-1.5 py-[2px] font-mono-meta text-[8.5px] font-bold uppercase tracking-[0.08em] text-[#072F31] sm:inline-block">
              12th – 14th Feb
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

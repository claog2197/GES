"use client";

import { useTheme } from "./ThemeProvider";

/**
 * Renders the exact official GES logo PNG:
 * - Dark Mode: /logos/ges-logo-2026.png (white text + vibrant orange globe)
 * - Light Mode: /logos/ges-logo-2026-light.png (dark midnight-teal text +
 *   vibrant orange globe + white text inside orange bars + transparent background!)
 */
export function GesLogo({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  const { theme } = useTheme();
  const src =
    theme === "light"
      ? "/logos/ges-logo-2026-light.png"
      : "/logos/ges-logo-2026.png";

  return (
    <div
      className={`inline-flex items-center transition-all duration-200 ${
        compact ? "py-0.5" : "py-1"
      } ${className}`}
    >
      <img
        src={src}
        alt="Global Entrepreneurship Summit"
        className={
          compact
            ? "h-8 w-auto object-contain"
            : "h-9 w-auto object-contain sm:h-10"
        }
      />
    </div>
  );
}

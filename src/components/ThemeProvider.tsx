"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type Theme = "dark" | "light";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: (e?: React.MouseEvent<HTMLElement>) => void;
  setTheme: (t: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggleTheme: () => {},
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    const saved = localStorage.getItem("ges-theme");
    const initial: Theme =
      saved === "light" || saved === "dark" ? saved : "dark";
    setThemeState(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  const applyTheme = useCallback((next: Theme) => {
    setThemeState(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("ges-theme", next);
    } catch {}
  }, []);

  const setTheme = useCallback(
    (next: Theme) => {
      applyTheme(next);
    },
    [applyTheme]
  );

  /**
   * Expanding circular ink wipe transition (inspired by website-ges.vercel.app)
   * Originates directly from the clicked toggle button coordinates!
   */
  const toggleTheme = useCallback(
    (e?: React.MouseEvent<HTMLElement>) => {
      const next: Theme = theme === "dark" ? "light" : "dark";
      const x = e ? e.clientX : window.innerWidth - 100;
      const y = e ? e.clientY : 40;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
        };
      };

      if (!reduced && typeof doc.startViewTransition === "function") {
        const transition = doc.startViewTransition(() => {
          applyTheme(next);
        });

        transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${endRadius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 680,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                pseudoElement: "::view-transition-new(root)",
              }
            );
          })
          .catch(() => {});
        return;
      }

      // Smooth fallback expanding ink overlay for browsers without View Transitions
      if (!reduced) {
        const ink = document.createElement("div");
        ink.style.position = "fixed";
        ink.style.inset = "0";
        ink.style.zIndex = "9999";
        ink.style.pointerEvents = "none";
        ink.style.background = next === "light" ? "#eff7f4" : "#0a1f21";
        ink.style.clipPath = `circle(0px at ${x}px ${y}px)`;
        ink.style.transition =
          "clip-path 0.62s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease";
        document.body.appendChild(ink);
        requestAnimationFrame(() => {
          ink.style.clipPath = `circle(${endRadius}px at ${x}px ${y}px)`;
        });
        window.setTimeout(() => applyTheme(next), 340);
        window.setTimeout(() => {
          ink.style.opacity = "0";
          window.setTimeout(() => ink.remove(), 260);
        }, 580);
        return;
      }

      applyTheme(next);
    },
    [theme, applyTheme]
  );

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

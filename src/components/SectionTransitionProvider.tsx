"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";

interface TransitionContextValue {
  navigateToSection: (href: string, label?: string) => void;
  isTransitioning: boolean;
}

const TransitionContext = createContext<TransitionContextValue>({
  navigateToSection: () => {},
  isTransitioning: false,
});

export function useSectionTransition() {
  return useContext(TransitionContext);
}

/**
 * Monument-inspired (details.so/inspo/monument-3085ea) bold diagonal shutter
 * wipe animation triggered whenever navigating sections via the glass-tabs navbar.
 */
export function SectionTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<"idle" | "in" | "out">("idle");
  const [label, setLabel] = useState("");
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const navigateToSection = useCallback(
    (href: string, displayLabel = "") => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const isHash = href.startsWith("/#") || href.startsWith("#");
      const hashId = isHash ? href.replace(/^\/?#/, "") : "";

      const performJump = () => {
        if (isHash && (pathname === "/" || href.startsWith("#"))) {
          const el = document.getElementById(hashId);
          if (el) {
            el.scrollIntoView({ behavior: "instant" as ScrollBehavior });
          } else {
            window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
          }
        } else if (href === "/" && pathname === "/") {
          window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
        } else {
          router.push(href);
        }
      };

      if (reduced) {
        performJump();
        return;
      }

      clearTimers();
      setLabel(displayLabel || hashId || "GES ’27");
      setPhase("in");

      const t1 = window.setTimeout(() => {
        performJump();
        setPhase("out");
      }, 420);

      const t2 = window.setTimeout(() => {
        setPhase("idle");
      }, 920);

      timersRef.current = [t1, t2];
    },
    [pathname, router]
  );

  return (
    <TransitionContext.Provider
      value={{ navigateToSection, isTransitioning: phase !== "idle" }}
    >
      {children}

      {/* Monument Diagonal Kinetic Shutter Overlay */}
      <div
        aria-hidden="true"
        className={`monument-overlay monument-${phase}`}
      >
        <div className="monument-band monument-band-mint" />
        <div className="monument-band monument-band-teal" />
        <div className="monument-band monument-band-dark">
          {label && (
            <span className="monument-label font-display uppercase">
              {label}
            </span>
          )}
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

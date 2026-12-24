"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ScrollRevealBandProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Smooth GPU-composited Expanding Card Scroll Reveal:
 * Each band smoothly expands outward from a slightly inset rounded card
 * directly tied to scroll progress (clip-path + transform + opacity),
 * without pinning every section so scrolling stays silky-smooth and lag-free.
 */
export function ScrollRevealBand({
  children,
  className = "",
  seamless = false,
}: ScrollRevealBandProps & { seamless?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 26%"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.85, 1],
    seamless
      ? ["none", "none", "none"]
      : [
          "inset(6% 7% 6% 7% round 38px)",
          "inset(0% 0% 0% 0% round 0px)",
          "inset(0% 0% 0% 0% round 0px)",
        ]
  );
  const y = useTransform(scrollYProgress, [0, 1], seamless ? [38, 0] : [54, 0]);
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    seamless ? [0.975, 1] : [0.95, 1]
  );
  const opacity = useTransform(scrollYProgress, [0, 0.4, 1], [0.22, 0.88, 1]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        style={{
          ...(seamless ? {} : { clipPath }),
          y,
          scale,
          opacity,
          transformOrigin: "50% 0%",
        }}
        className="will-change-[transform,opacity]"
      >
        {children}
      </motion.div>
    </div>
  );
}

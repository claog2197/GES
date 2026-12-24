"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface BlurRevealProps {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "div" | "span";
  delay?: number;
  duration?: number;
}

/**
 * Spell UI inspired BlurReveal (spell.sh/docs/blur-reveal)
 * Smooth blur-to-focus entrance animation for headings and editorial titles.
 */
export function BlurReveal({
  children,
  className = "",
  as = "h2",
  delay = 0,
  duration = 0.8,
}: BlurRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      ref={ref}
      initial={{ opacity: 0, y: 18, filter: "blur(14px)" }}
      animate={
        inView
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: 18, filter: "blur(14px)" }
      }
      transition={{
        duration,
        delay,
        ease: [0.19, 1, 0.22, 1],
      }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Silky esummit.in-inspired vertical scroll-entrance choreography wrapper
 * so every major band glides upward smoothly into view as you scroll.
 */
export function ScrollRevealBand({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

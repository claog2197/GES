"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { BlurReveal } from "./BlurReveal";

const INITIATIVES = [
  {
    figure: "8M+",
    unit: "INR in services",
    title: "Empresario",
    description:
      "Annual global business model competition discovering innovative ideas from students and early-stage founders, with professional mentorship, INR 8M+ in services, and 85+ VCs.",
    image: "/images/ges2026-opt/empresario-D9MXCza-.jpg",
    alt: "Empresario global business model competition judging session",
  },
  {
    figure: "2.87 Cr",
    unit: "INR invested",
    title: "Million At Stake",
    description:
      "IIT Kharagpur’s premier Shark Tank-style funding event with funding opportunities of over INR 1.2 Cr and INR 2.87 Cr invested across 2025 & 2026 after rigorous legal due diligence.",
    image: "/images/mas-check-real.jpg",
    alt: "Million At Stake winners holding INR 10,00,000 cheque at IIT Kharagpur",
  },
  {
    figure: "Pan-India",
    unit: "reach",
    title: "EAD & LSM",
    description:
      "Entrepreneurship Awareness Drive & Local Startups Meet connecting campuses, angel networks, and early-stage founders nationwide before culminating at GES ’27.",
    image: "/images/ini2-real.jpg",
    alt: "Entrepreneurship Awareness Drive and Local Startups Meet pitching session",
  },
];

/**
 * Flagship Initiatives expanding gallery cards
 * - Uses 100% real photos (uploaded MAS cheque, real Empresario, real EAD & LSM!)
 * - Staggered one-by-one expanding-card scroll entrance
 * - Cursor-tracking Deep Ocean Teal atmospheric glow
 */
export function InitiativesSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let tx = 0.5,
      ty = 0.3,
      x = 0.5,
      y = 0.3,
      raf = 0;

    const run = () => {
      x += (tx - x) * 0.04;
      y += (ty - y) * 0.04;
      root.style.setProperty("--x", `${x * 100}%`);
      root.style.setProperty("--y", `${y * 100}%`);
      raf =
        Math.abs(tx - x) + Math.abs(ty - y) > 0.002
          ? requestAnimationFrame(run)
          : 0;
    };

    const onMove = (e: PointerEvent) => {
      const b = root.getBoundingClientRect();
      tx = (e.clientX - b.left) / b.width;
      ty = (e.clientY - b.top) / b.height;
      if (!raf) raf = requestAnimationFrame(run);
    };

    root.addEventListener("pointermove", onMove);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      root.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section ref={rootRef} id="initiatives" className="gi">
      <div className="gi-in">
        <div className="gi-head">
          <BlurReveal as="h2">
            Flagship <span>Initiatives</span>
          </BlurReveal>
          <p>
            Core E-Cell IIT Kharagpur programs culminating at Global
            Entrepreneurship Summit ’27.
          </p>
        </div>

        <div className="gi-row">
          {INITIATIVES.map((item, idx) => (
            <motion.article
              key={item.title}
              className="gi-card"
              tabIndex={0}
              initial={{
                opacity: 0,
                scale: 0.84,
                y: 36,
                clipPath: "inset(14% 10% 14% 10% round 28px)",
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
                y: 0,
                clipPath: "inset(0% 0% 0% 0% round 24px)",
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.95,
                delay: idx * 0.2,
                ease: [0.19, 1, 0.22, 1],
              }}
            >
              <img src={item.image} alt={item.alt} loading="lazy" />
              <div className="gi-body">
                <p className="gi-fig">
                  <b>{item.figure}</b> {item.unit}
                </p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

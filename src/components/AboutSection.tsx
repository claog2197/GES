"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { BlurReveal } from "./BlurReveal";

const NIRF_BARS = [
  { rank: 3, from: 10, label: "Arch.", pct: 86 },
  { rank: 4, from: 10, label: "Innov.", pct: 74 },
  { rank: 5, from: 10, label: "Engg.", pct: 62 },
  { rank: 5, from: 10, label: "Research", pct: 62 },
  { rank: 6, from: 10, label: "Overall", pct: 50 },
];

const ECELL_ROWS = [
  { label: "Startups", target: 300, width: "100%" },
  { label: "Mentors", target: 250, width: "84%" },
  { label: "Unicorns", target: 24, width: "36%" },
];

/** Smooth slow counter from `from` → `to` so users can comfortably read numbers */
function SmoothCount({
  from = 0,
  to,
  active,
  prefix = "",
  suffix = "",
  duration = 2000,
  delayMs = 0,
}: {
  from?: number;
  to: number;
  active: boolean;
  prefix?: string;
  suffix?: string;
  duration?: number;
  delayMs?: number;
}) {
  const [val, setVal] = useState(from);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(to);
      return;
    }
    let raf = 0;
    const timer = window.setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const k = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - k, 3);
        setVal(Math.round(from + (to - from) * eased));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delayMs);
    return () => {
      window.clearTimeout(timer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [active, from, to, duration, delayMs]);

  return (
    <b className="tabular-nums">
      {prefix}
      {val}
      {suffix}
    </b>
  );
}

/**
 * Upgraded About GES '27 (inspired by GES '27 about cards.html):
 * - Slower (~1.0–1.1s) staggered expanding-card entrance one by one so users can read
 * - Full obsidian-black / deep-green tracks with vivid emerald → cyan-mint → amber-gold pop gradients
 * - Tick-marked NIRF 2026 vertical ranking tracks (#10 → #3..#6, "Climbing towards #1")
 * - Glowing E-Cell horizontal bars (0 → 300+ / 250+ / 24+)
 * - 2006 → 2007 → 2027 GES timeline curve with pulsing 20th-edition halo
 * - 100% real campus & auditorium photography
 */
export function AboutSection() {
  const rootRef = useRef<HTMLElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.18 });

  const cardMotion = (index: number) => ({
    initial: {
      opacity: 0,
      y: 44,
      scale: 0.86,
      clipPath: "inset(12% 8% 12% 8% round 34px)",
    },
    animate: inView
      ? {
          opacity: 1,
          y: 0,
          scale: 1,
          clipPath: "inset(0% 0% 0% 0% round 28px)",
        }
      : undefined,
    transition: {
      duration: 1.05,
      delay: index * 0.28,
      ease: [0.19, 1, 0.22, 1] as const,
    },
  });

  return (
    <section ref={rootRef} className="ga2" id="about">
      <div className="ga2-inner">
        <BlurReveal as="h2" className="ga2-heading">
          Let’s build an <em>enterprising</em> India, starting at{" "}
          <em>Kharagpur</em>
        </BlurReveal>

        <div className="ga2-grid">
          {/* Card 1: IIT Kharagpur — Tick-marked obsidian/green vertical ranking tracks */}
          <motion.article {...cardMotion(0)} className="ga2-card ga2-card-hot">
            <div className="ga2-ph">
              <img
                src="/about/about-img-0.jpeg"
                alt="IIT Kharagpur main gate illuminated at night"
                loading="lazy"
              />
            </div>
            <div className="ga2-tx">
              <h3>IIT Kharagpur</h3>
              <p>
                Established in 1951, and India’s largest technical institution.
                NIRF 2026 rankings:
              </p>

              <ul className="ga2-r">
                {NIRF_BARS.map((bar, idx) => (
                  <li key={bar.label}>
                    <div className="ga2-track">
                      <motion.span
                        className="ga2-fill"
                        initial={{ height: "0%" }}
                        animate={
                          inView ? { height: `${bar.pct}%` } : { height: "0%" }
                        }
                        transition={{
                          duration: 1.25,
                          delay: 0.45 + idx * 0.14,
                          ease: [0.19, 1, 0.22, 1],
                        }}
                      >
                        <SmoothCount
                          from={bar.from}
                          to={bar.rank}
                          prefix="#"
                          active={inView}
                          duration={1350}
                          delayMs={450 + idx * 140}
                        />
                      </motion.span>
                    </div>
                    <span className="ga2-lbl">{bar.label}</span>
                  </li>
                ))}
              </ul>
              <small className="ga2-sub">Climbing towards #1</small>
            </div>
          </motion.article>

          {/* Card 2: Entrepreneurship Cell — Vivid gradient horizontal bars + slow rolling counters */}
          <motion.article {...cardMotion(1)} className="ga2-card">
            <div className="ga2-ph">
              <img
                src="/images/ges2026-opt/about2-DuHB0-1q.jpg"
                alt="Packed auditorium at Entrepreneurship Cell IIT Kharagpur"
                loading="lazy"
              />
            </div>
            <div className="ga2-tx">
              <h3>Entrepreneurship Cell</h3>
              <p>
                A student body, established in 2006, that inspires startups and
                builds an entrepreneurial culture.
              </p>

              <ul className="ga2-n">
                {ECELL_ROWS.map((row, idx) => (
                  <li key={row.label}>
                    <div className="ga2-n-head">
                      <span>{row.label}</span>
                      <SmoothCount
                        from={0}
                        to={row.target}
                        suffix="+"
                        active={inView}
                        duration={1450 + idx * 220}
                        delayMs={680 + idx * 180}
                      />
                    </div>
                    <div className="ga2-bar-bg">
                      <motion.span
                        className="ga2-bar-fill"
                        initial={{ width: "0%" }}
                        animate={
                          inView ? { width: row.width } : { width: "0%" }
                        }
                        transition={{
                          duration: 1.35,
                          delay: 0.68 + idx * 0.18,
                          ease: [0.19, 1, 0.22, 1],
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>

          {/* Card 3: Global Entrepreneurship Summit — 2006 → 2007 → 2027 timeline graph */}
          <motion.article {...cardMotion(2)} className="ga2-card">
            <div className="ga2-ph">
              <img
                src="/images/auditorium-crowd-real.jpg"
                alt="Global Entrepreneurship Summit crowd inside IIT Kharagpur auditorium"
                loading="lazy"
              />
            </div>
            <div className="ga2-tx">
              <h3>Global Entrepreneurship Summit</h3>
              <p>
                Our annual international summit, bringing together founders,
                investors and innovators. 12th – 14th February 2027.
              </p>

              <svg
                className="ga2-g"
                viewBox="0 0 300 236"
                role="img"
                aria-label="Timeline: 2006 E-Cell founded, 2007 GES begins, 2027 20th edition"
              >
                <defs>
                  <linearGradient id="ga2Area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00ffa3" stopOpacity="0.42" />
                    <stop offset="55%" stopColor="#106568" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#00ffa3" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="ga2Stroke" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="55%" stopColor="#00ffa3" />
                    <stop offset="100%" stopColor="#ffb84d" />
                  </linearGradient>
                </defs>
                <path className="ga2-gr" d="M0 58H300" />
                <path className="ga2-gr" d="M0 108H300" />
                <path className="ga2-gr" d="M0 158H300" />
                <path className="ga2-gr" d="M0 208H300" />

                <motion.path
                  className="ga2-area"
                  fill="url(#ga2Area)"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 1.1, delay: 1.25 }}
                  d="M20 208C50 204 75 180 105 162S150 158 175 136S215 120 232 98S262 66 280 56V230H20Z"
                />

                <motion.path
                  className="ga2-ln"
                  stroke="url(#ga2Stroke)"
                  initial={{ pathLength: 0, opacity: 0.35 }}
                  animate={
                    inView
                      ? { pathLength: 1, opacity: 1 }
                      : { pathLength: 0, opacity: 0.35 }
                  }
                  transition={{
                    duration: 1.9,
                    delay: 0.9,
                    ease: [0.19, 1, 0.22, 1],
                  }}
                  d="M20 208C50 204 75 180 105 162S150 158 175 136S215 120 232 98S262 66 280 56"
                />

                <motion.g
                  initial={{ opacity: 0, y: 6 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.65, delay: 0.95 }}
                >
                  <circle cx="20" cy="208" r="5.5" className="ga2-dot" />
                  <text x="34" y="220" className="ga2-yr">
                    2006
                  </text>
                  <text x="34" y="234" className="ga2-cap">
                    E-Cell founded
                  </text>
                </motion.g>

                <motion.g
                  initial={{ opacity: 0, y: 6 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.65, delay: 1.35 }}
                >
                  <circle cx="105" cy="162" r="5.5" className="ga2-dot" />
                  <text x="58" y="122" className="ga2-yr">
                    2007
                  </text>
                  <text x="58" y="136" className="ga2-cap">
                    GES begins
                  </text>
                </motion.g>

                <motion.g
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.7, delay: 2.1 }}
                >
                  <motion.circle
                    cx="280"
                    cy="56"
                    r="14"
                    className="ga2-halo"
                    animate={
                      inView
                        ? { r: [11, 17, 11], opacity: [0.45, 0.14, 0.45] }
                        : {}
                    }
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <circle cx="280" cy="56" r="6.5" className="ga2-dot-hot" />
                  <text x="294" y="22" textAnchor="end" className="ga2-yr-hot">
                    2027
                  </text>
                  <text x="294" y="36" textAnchor="end" className="ga2-cap">
                    20th edition
                  </text>
                </motion.g>
              </svg>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

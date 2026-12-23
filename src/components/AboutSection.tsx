"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ABOUT_BLOCKS, STARTUP_INITIATIVES } from "@/data/ges-data";

const BOXED_STATS = [
  { digits: "25,000", suffix: "+", label: "Footfall" },
  { digits: "80", suffix: "+", label: "Speakers" },
  { digits: "10", suffix: "+", label: "Competitions" },
  { digits: "2.87", suffix: "CR", label: "MAS Invested (2 Yrs)" },
  { digits: "24", suffix: "+", label: "Unicorns" },
];

const REEL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * Dribbble 23634265-Animated-counter inspired rolling odometer wheel
 * with EACH digit enclosed inside its own crisp rounded split-flap box
 * + right-to-left place-value cascade & Framer Motion spring overshoot!
 */
function OdometerDigitBox({
  digit,
  inView,
  delay,
}: {
  digit: number;
  inView: boolean;
  delay: number;
}) {
  return (
    <span className="counter-digit-box text-[clamp(1.65rem,2.6vw,2.45rem)] font-extrabold leading-none text-[var(--fg-primary)]">
      <motion.span
        initial={{ y: "0%" }}
        animate={{ y: inView ? `${-digit * 10}%` : "0%" }}
        transition={{
          type: "spring",
          stiffness: 115,
          damping: 16,
          mass: 0.9,
          delay,
        }}
        className="flex flex-col will-change-transform"
        style={{ position: "absolute", top: 0, left: 0, right: 0 }}
      >
        {REEL.map((n) => (
          <span
            key={n}
            className="flex h-[1.32em] w-full items-center justify-center tabular-nums"
          >
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function BoxedOdometerStat({
  digits,
  suffix,
  label,
}: {
  digits: string;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const chars = Array.from(digits);

  return (
    <div ref={ref} className="flex flex-col items-start gap-3">
      <div className="flex flex-wrap items-center gap-1">
        {chars.map((ch, idx) => {
          const isNum = ch >= "0" && ch <= "9";
          // Right-to-left place-value stagger matching Dribbble odometer wave
          const rtlDelay = (chars.length - 1 - idx) * 0.08;
          if (!isNum) {
            return (
              <span
                key={`${ch}-${idx}`}
                className="px-0.5 text-[clamp(1.65rem,2.5vw,2.3rem)] font-extrabold leading-none text-[var(--accent)]"
              >
                {ch}
              </span>
            );
          }
          return (
            <OdometerDigitBox
              key={`${ch}-${idx}`}
              digit={Number(ch)}
              inView={inView}
              delay={rtlDelay}
            />
          );
        })}
        <span className="ml-1 text-[clamp(1.2rem,1.9vw,1.65rem)] font-extrabold tracking-tight text-[var(--accent)]">
          {suffix}
        </span>
      </div>
      <span className="font-mono-meta text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
        {label}
      </span>
    </div>
  );
}

/**
 * Exact implementation of the user-supplied "About GES ’27.html":
 * - Top scroll-progress bar
 * - Mouse-tilting 3D extruded "About GES '27" header
 * - Alternating 5/7 & 7/5 rows with 3D perspective tilting frames, offset amber
 *   backing plane, cursor-tracked spotlight sheen, and exact extracted photos
 * - Floating subtle gold dust particles (reduced-motion safe)
 * - Boxed rolling odometer Impact Stats counters + 3 Flagship Initiatives
 */
export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const figRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let mx = 0;
    let my = 0;
    let queued = false;

    const draw = () => {
      queued = false;
      if (titleRef.current && !still) {
        titleRef.current.style.transform = `rotateY(${mx * 14}deg) rotateX(${
          -my * 12
        }deg)`;
      }
      if (progressRef.current) {
        const max = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        progressRef.current.style.transform = `scaleX(${Math.min(
          1,
          window.scrollY / max
        )})`;
      }
      figRefs.current.forEach((fig, idx) => {
        if (!fig) return;
        if (still || window.innerWidth <= 860) {
          fig.style.transform = "";
          return;
        }
        const parent = fig.parentElement;
        if (!parent) return;
        const r = parent.getBoundingClientRect();
        const t = Math.max(
          -1,
          Math.min(
            1,
            (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight
          )
        );
        fig.style.transform = `translateZ(${-Math.abs(t) * 95}px) rotateY(${
          (idx === 1 ? 10 : -10) + mx * 9
        }deg) rotateX(${t * 12 - my * 7}deg)`;
      });
    };

    const ask = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(draw);
      }
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
      ask();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    ask();

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, []);

  const handleFigMove = (
    e: React.PointerEvent<HTMLElement>,
    idx: number
  ) => {
    const fig = figRefs.current[idx];
    if (!fig) return;
    const r = fig.getBoundingClientRect();
    fig.style.setProperty("--x", `${((e.clientX - r.left) / r.width) * 100}%`);
    fig.style.setProperty("--y", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-[var(--bg-deep)] py-24 text-[var(--fg-primary)] sm:py-32"
    >
      {/* Thin Top Scroll Progress Bar */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[3px] origin-left scale-x-0 bg-[var(--accent)]"
      />

      {/* Subtle Floating Dust Particles matching About HTML */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 16 }).map((_, i) => (
          <span
            key={i}
            className="about-dust"
            style={{
              left: `${(i * 6.3 + 3) % 97}%`,
              bottom: "-12px",
              animationDuration: `${14 + (i % 5) * 4}s`,
              animationDelay: `-${(i * 2.1) % 18}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Centered 3D Extruded Header */}
        <div
          className="border-b border-[var(--border-soft)] pb-16 pt-4 text-center sm:pb-20"
          style={{ perspective: "900px" }}
        >
          <h2
            ref={titleRef}
            className="about-3d-title font-display text-[clamp(3.1rem,7.2vw,6.2rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-[var(--fg-primary)]"
          >
            About{" "}
            <span className="text-[var(--accent)]">GES &apos;27</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
            Fostering the spirit of entrepreneurship among the youth in the
            campus and beyond. Let&apos;s build an enterprising India.
          </p>
        </div>

        {/* Alternating 3D Perspective Rows (5/7 & 7/5) */}
        <div>
          {ABOUT_BLOCKS.map((block, idx) => {
            const isFlip = idx === 1;
            return (
              <motion.article
                key={block.id}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className={`grid items-center gap-12 border-b border-[var(--border-soft)] py-20 lg:gap-20 lg:py-28 ${
                  isFlip ? "lg:grid-cols-[7fr_5fr]" : "lg:grid-cols-[5fr_7fr]"
                }`}
              >
                <div className={isFlip ? "lg:order-2" : ""}>
                  <p className="font-mono-meta text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                    {block.label}
                  </p>
                  <h3 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[var(--fg-primary)]">
                    {block.heading}
                  </h3>
                  <p className="mt-6 text-[15.5px] leading-[1.82] text-[var(--fg-muted)]">
                    {block.body}
                  </p>
                  <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3 border-t border-[var(--border-soft)] pt-5">
                    {(block.chips ?? [block.highlight]).map((chip) => (
                      <li
                        key={chip}
                        className="font-display text-lg font-bold tracking-tight text-[var(--accent)]"
                      >
                        {chip}
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={isFlip ? "lg:order-1" : ""}
                  style={{ perspective: "1500px" }}
                >
                  <figure
                    ref={(el) => {
                      figRefs.current[idx] = el;
                    }}
                    onPointerMove={(e) => handleFigMove(e, idx)}
                    className="about-3d-figure bg-[var(--bg-card)]/40"
                  >
                    <img
                      src={block.image}
                      alt={block.imageAlt}
                      loading="lazy"
                      className="aspect-[8/5] w-full rounded-[4px] object-cover"
                    />
                  </figure>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Boxed Rolling Odometer Impact Stats Bar */}
        <div
          id="impact"
          className="mt-20 grid grid-cols-1 gap-x-8 gap-y-10 border-b border-[var(--border-soft)] pb-20 sm:grid-cols-2 lg:grid-cols-5"
        >
          {BOXED_STATS.map((stat) => (
            <BoxedOdometerStat
              key={stat.label}
              digits={stat.digits}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>

        {/* Flagship Initiatives */}
        <div id="startup-events" className="mt-20">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h3 className="font-display text-[clamp(2.2rem,3.8vw,3.3rem)] font-extrabold leading-tight tracking-[-0.03em] text-[var(--fg-primary)]">
              Flagship{" "}
              <span className="text-[var(--accent)]">Initiatives</span>
            </h3>
            <p className="max-w-md text-sm leading-relaxed text-[var(--fg-muted)]">
              Core E-Cell IIT Kharagpur programs culminating at Global
              Entrepreneurship Summit &apos;27.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {STARTUP_INITIATIVES.map((item, idx) => (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-card)] p-7 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/60"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-meta text-xs font-bold text-[var(--accent)]">
                      {item.index}
                    </span>
                    <span className="rounded-full border border-[var(--border-strong)] px-3 py-1 font-mono-meta text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                      {item.tag}
                    </span>
                  </div>
                  <h4 className="mt-6 text-xl font-bold tracking-tight text-[var(--fg-primary)]">
                    {item.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

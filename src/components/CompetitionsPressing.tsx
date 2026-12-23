"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { COMPETITIONS, MORE_COMPETITIONS } from "@/data/ges-data";

type TrackFilter = "all" | "flagship" | "competitions" | "pitching";

/**
 * Silky 60fps Dribbble "Pressing" stacked vinyl-sleeve competition deck:
 * - ZERO heavy scroll-jacking setState thrashing (instant smooth response!)
 * - Renders only the 4 visible sleeves in the GPU-composited stack
 * - Category filter tabs + Prev/Next arrows + direct sleeve clicks + smooth spring physics
 * - Compact 4-card row below covering Bid-2-Win, Venture Vault, CXOs Roundtable & Startup Quiz
 */
export function CompetitionsPressing() {
  const [filter, setFilter] = useState<TrackFilter>("all");
  const [activeIndex, setActiveIndex] = useState(0);

  const items = useMemo(() => {
    if (filter === "all") return COMPETITIONS;
    return COMPETITIONS.filter((c) => c.track === filter);
  }, [filter]);

  const total = items.length;
  const safeIndex = Math.min(activeIndex, total - 1);
  const active = items[safeIndex];

  const handleFilter = (next: TrackFilter) => {
    setFilter(next);
    setActiveIndex(0);
  };

  const step = (delta: number) => {
    setActiveIndex((prev) => ((prev + delta) % total + total) % total);
  };

  // Only mount up to 4 sleeves in the stack for locked 60fps compositing
  const visibleSleeves = useMemo(() => {
    const count = Math.min(total, 4);
    return Array.from({ length: count }, (_, depth) => {
      const idx = (safeIndex + depth) % total;
      return { comp: items[idx], idx, depth };
    }).reverse(); // Render back-to-front for natural DOM stacking
  }, [items, safeIndex, total]);

  return (
    <section
      id="competitions"
      className="relative bg-[var(--bg-primary)] py-24 text-[var(--fg-primary)] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Framed Pressing Showcase Card */}
        <div className="overflow-hidden rounded-[22px] border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-[var(--shadow-card)]">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-soft)] px-6 py-4 sm:px-10">
            <div className="flex flex-wrap items-center gap-4">
              <h2 className="text-lg font-semibold tracking-tight text-[var(--fg-primary)] sm:text-xl">
                Competitions &amp; Pitching
              </h2>

              <div className="flex flex-wrap items-center gap-1 rounded-full border border-[var(--border-soft)] bg-[var(--bg-primary)]/40 p-1">
                {(
                  [
                    { id: "all", label: "All" },
                    { id: "flagship", label: "Flagship" },
                    { id: "competitions", label: "Cases" },
                    { id: "pitching", label: "Pitching" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleFilter(tab.id)}
                    className={`relative rounded-full px-3 py-1 font-mono-meta text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                      filter === tab.id
                        ? "text-[var(--accent-ink)]"
                        : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
                    }`}
                  >
                    {filter === tab.id && (
                      <motion.span
                        layoutId="comp-track-pill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[var(--accent)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="font-mono-meta text-xs tracking-[0.14em] text-[var(--fg-muted)] tabular-nums">
                <strong className="text-[var(--fg-primary)]">
                  {String(safeIndex + 1).padStart(2, "0")}
                </strong>{" "}
                / {String(total).padStart(2, "0")}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous competition"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] text-[var(--fg-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next competition"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] text-[var(--fg-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Body Split: LEFT Competition Content | RIGHT Smooth Stacked Photo Sleeves */}
          <div className="grid items-center gap-12 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
            {/* LEFT */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono-meta text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                      {active.code}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-[var(--fg-subtle)]" />
                    <span className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                      {active.category}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-[clamp(2.4rem,4.5vw,3.9rem)] leading-[1.02] text-[var(--fg-primary)]">
                    {active.title}
                  </h3>

                  {active.partner && (
                    <p className="mt-2 text-sm font-medium text-[var(--fg-muted)]">
                      {active.partner}
                    </p>
                  )}

                  <p className="mt-5 max-w-xl text-[15px] leading-[1.72] text-[var(--fg-primary)]/85 sm:text-base">
                    {active.description}
                  </p>

                  <div className="mt-8 grid grid-cols-2 border-y border-[var(--border-soft)] py-4">
                    <div className="pr-4">
                      <span className="block font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[var(--fg-subtle)]">
                        Incentives / Pool
                      </span>
                      <span className="mt-1 block font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight text-[var(--accent)] tabular-nums">
                        {active.prize}
                      </span>
                    </div>
                    <div className="border-l border-[var(--border-soft)] pl-5">
                      <span className="block font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[var(--fg-subtle)]">
                        Venue
                      </span>
                      <span className="mt-1.5 block text-sm font-medium text-[var(--fg-primary)]">
                        Finals · IIT Kharagpur
                      </span>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={active.registerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-ink)] shadow-[var(--shadow-amber)] transition-transform duration-250 hover:-translate-y-0.5 hover:bg-[var(--accent-bright)]"
                    >
                      Register Now
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Compact Selector Pills */}
              <div className="mt-8 flex flex-wrap gap-2">
                {items.map((comp, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={comp.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`rounded-md border px-3 py-1.5 font-mono-meta text-[10.5px] uppercase tracking-[0.11em] transition-colors ${
                        isActive
                          ? "border-[var(--accent)] bg-[var(--accent)] font-semibold text-[var(--accent-ink)]"
                          : "border-[var(--border-soft)] text-[var(--fg-muted)] hover:border-[var(--accent)]/60 hover:text-[var(--fg-primary)]"
                      }`}
                    >
                      {comp.shortTitle}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT: Silky GPU-Composited Stacked Sleeves (only 4 DOM layers!) */}
            <div className="mt-10 sm:mt-14 lg:col-span-6 lg:mt-0">
              <div className="relative mx-auto flex h-[390px] w-full max-w-[440px] items-end justify-center pt-24 sm:h-[465px] sm:pt-28">
                {visibleSleeves.map(({ comp, idx, depth }) => {
                  const translateY = -depth * 32;
                  const scale = 1 - depth * 0.055;
                  const opacity = depth === 0 ? 1 : 1 - depth * 0.14;

                  return (
                    <motion.button
                      key={comp.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Select ${comp.title}`}
                      initial={false}
                      animate={{
                        y: translateY,
                        scale,
                        opacity,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 270,
                        damping: 29,
                        mass: 0.85,
                      }}
                      style={{ zIndex: 10 - depth }}
                      className="group absolute bottom-0 aspect-square w-full origin-top overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[#072F31] text-left shadow-[0_22px_52px_rgba(4,24,26,0.42)] will-change-transform focus-visible:outline-[var(--accent)]"
                    >
                      {/* Exposed Stepped Sleeve Header Band */}
                      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b border-[#EADDC9]/20 bg-[#072F31]/92 px-3.5 py-2 backdrop-blur-sm">
                        <span className="truncate text-[11px] font-semibold tracking-wide text-[#F5EEE2]">
                          {comp.shortTitle}
                        </span>
                        <span className="shrink-0 font-mono-meta text-[10px] font-semibold text-[#E6924D]">
                          {comp.prize}
                        </span>
                      </div>

                      <img
                        src={comp.image}
                        alt={comp.title}
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover pt-8 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Additional GES '27 Competitions Strip (from Brochure Pages 11-12) */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MORE_COMPETITIONS.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-card)] p-5 transition-colors hover:border-[var(--accent)]/60"
            >
              <h3 className="font-mono-meta text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

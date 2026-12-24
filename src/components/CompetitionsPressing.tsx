"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { COMPETITIONS, REGISTER_URL } from "@/data/ges-data";
import { BlurReveal } from "./BlurReveal";

type CatFilter = "all" | "flagship" | "cases" | "pitching";

interface CompItem {
  name: string;
  cat: "flagship" | "cases" | "pitching";
  type: string;
  by?: string;
  pool: string;
  venue: string;
  img: string;
  link: string;
  desc: string;
}

const COMP_DATA: CompItem[] = COMPETITIONS.map((c) => ({
  name: c.shortTitle,
  cat:
    c.id === "empresario" || c.id === "million-at-stake"
      ? "flagship"
      : c.track === "pitching"
        ? "pitching"
        : "cases",
  type: c.category,
  by: c.partner,
  pool: c.prize,
  venue: "Finals · IIT Kharagpur",
  img: c.image,
  link: c.registerUrl || REGISTER_URL,
  desc: c.description,
}));

const FILTERS: { key: CatFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "flagship", label: "Flagship" },
  { key: "cases", label: "Cases" },
  { key: "pitching", label: "Pitching" },
];

/**
 * Exact implementation of user-supplied ges-competitions.html
 * - Rounded obsidian showcase card with header filter pills + counter + arrows
 * - Cross-fading left details column + quick-jump chip strip
 * - Right-hand depth-stacked card deck (translateY(-o * 46px) scale(1 - o * 0.055))
 * - Uses all 9 local HD images from public/images/
 */
export function CompetitionsPressing() {
  const [filter, setFilter] = useState<CatFilter>("all");
  const [at, setAt] = useState(0);
  const [animOut, setAnimOut] = useState(false);

  const list = useMemo(
    () =>
      filter === "all" ? COMP_DATA : COMP_DATA.filter((d) => d.cat === filter),
    [filter]
  );

  const safeAt = at % Math.max(1, list.length);
  const active = list[safeAt] ?? COMP_DATA[0];

  const switchTo = (nextIdx: number) => {
    const wrapped = (nextIdx + list.length) % list.length;
    setAnimOut(true);
    window.setTimeout(() => {
      setAt(wrapped);
      setAnimOut(false);
    }, 180);
  };

  const applyFilter = (nextFilter: CatFilter) => {
    setFilter(nextFilter);
    setAnimOut(true);
    window.setTimeout(() => {
      setAt(0);
      setAnimOut(false);
    }, 180);
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      id="competitions"
      className="relative bg-[var(--bg-primary)] px-4 py-20 sm:px-6 sm:py-28"
    >
      <motion.div
        className="gc"
        initial={{
          opacity: 0,
          scale: 0.9,
          y: 44,
          clipPath: "inset(10% 6% 10% 6% round 38px)",
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
          y: 0,
          clipPath: "inset(0% 0% 0% 0% round 28px)",
        }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 1.0, ease: [0.19, 1, 0.22, 1] }}
      >
        <header>
          <BlurReveal as="h2">Competitions &amp; Pitching</BlurReveal>

          <div className="gc-row gc-filters">
            {FILTERS.map((f) => {
              const disabled =
                f.key !== "all" && !COMP_DATA.some((d) => d.cat === f.key);
              return (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={filter === f.key}
                  disabled={disabled}
                  onClick={() => applyFilter(f.key)}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="gc-nav">
            <b className="gc-count tabular-nums">
              {pad(safeAt + 1)} / {pad(list.length)}
            </b>
            <button
              type="button"
              aria-label="Previous"
              onClick={() => switchTo(safeAt - 1)}
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => switchTo(safeAt + 1)}
            >
              →
            </button>
          </div>
        </header>

        <div className="gc-main">
          <div>
            <div
              className={`gc-info ${animOut ? "out" : ""}`}
              aria-live="polite"
            >
              <p className="gc-type">{active.type}</p>
              <h3>{active.name}</h3>
              {active.by && <p className="gc-by">{active.by}</p>}
              <p className="gc-desc">{active.desc}</p>

              <div className="gc-pool">
                <b>{active.pool}</b>
                <span className="gc-venue">{active.venue}</span>
              </div>

              <a
                className="gc-reg"
                href={active.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                Register now
              </a>
            </div>

            <div className="gc-row gc-chips">
              {list.map((d, i) => (
                <button
                  key={d.name}
                  type="button"
                  aria-pressed={i === safeAt}
                  onClick={() => switchTo(i)}
                >
                  {d.name}
                </button>
              ))}
            </div>
          </div>

          <div className="gc-stack" aria-hidden="true">
            {COMP_DATA.map((d) => {
              const j = list.indexOf(d);
              const o =
                j >= 0 ? (j - safeAt + list.length) % list.length : 99;
              const seen = j >= 0 && o < 4;

              return (
                <figure
                  key={d.name}
                  className="gc-card"
                  style={{
                    transform: seen
                      ? `translateY(${-o * 46}px) scale(${1 - o * 0.055})`
                      : "translateY(60px) scale(0.9)",
                    opacity: seen ? 1 - o * 0.2 : 0,
                    zIndex: seen ? 10 - o : 0,
                  }}
                >
                  <div>
                    {d.name}
                    <span>{d.pool}</span>
                  </div>
                  <img src={d.img} alt="" loading="lazy" />
                </figure>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

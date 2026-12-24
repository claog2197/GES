"use client";

import { useEffect, useRef, useState } from "react";

const DIGITS = Array.from({ length: 20 }, (_, i) => i % 10);

function DrumDigit({ target, delay }: { target: number; delay: number }) {
  return (
    <span className="gs-d">
      <span
        style={
          {
            "--n": 10 + target,
            "--k": delay,
          } as React.CSSProperties
        }
      >
        {DIGITS.map((d, idx) => (
          <i key={idx}>{d}</i>
        ))}
      </span>
    </span>
  );
}

/**
 * Exact implementation of user-supplied ges-stats.html
 * - Obsidian teal (#020B0D) full-width stat spotlight with cursor-following glow
 * - Hero rolling vertical drum counter: 25,000+ Footfall
 * - 4-column grid: 80+ Speakers, 10+ Competitions, 2.87 Cr Invested, 24+ Unicorns
 */
export function StatsSection() {
  const rootRef = useRef<HTMLElement>(null);
  const [waiting, setWaiting] = useState(true);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !("IntersectionObserver" in window)) {
      setWaiting(false);
    } else {
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setWaiting(false);
            io.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      io.observe(root);
      return () => io.disconnect();
    }
  }, []);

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
    <section
      ref={rootRef}
      id="stats"
      className={`gs ${waiting ? "gs-wait" : ""}`}
      aria-label="GES in numbers"
    >
      <div className="gs-grid">
        {/* Hero Stat: 25,000+ Footfall */}
        <div className="gs-card gs-hero">
          <div className="gs-num" role="img" aria-label="25,000+">
            <DrumDigit target={2} delay={0} />
            <DrumDigit target={5} delay={1} />
            <span className="gs-s">,</span>
            <DrumDigit target={0} delay={3} />
            <DrumDigit target={0} delay={4} />
            <DrumDigit target={0} delay={5} />
            <span className="gs-s">+</span>
          </div>
          <p>Footfall</p>
        </div>

        {/* 80+ Speakers */}
        <div className="gs-card">
          <div className="gs-num" role="img" aria-label="80+">
            <DrumDigit target={8} delay={0} />
            <DrumDigit target={0} delay={1} />
            <span className="gs-s">+</span>
          </div>
          <p>Speakers</p>
        </div>

        {/* 10+ Competitions */}
        <div className="gs-card">
          <div className="gs-num" role="img" aria-label="10+">
            <DrumDigit target={1} delay={0} />
            <DrumDigit target={0} delay={1} />
            <span className="gs-s">+</span>
          </div>
          <p>Competitions</p>
        </div>

        {/* 2.87 Cr Invested */}
        <div className="gs-card">
          <div className="gs-num" role="img" aria-label="2.87 Cr">
            <DrumDigit target={2} delay={0} />
            <span className="gs-s">.</span>
            <DrumDigit target={8} delay={2} />
            <DrumDigit target={7} delay={3} />
            <span className="gs-s"> Cr</span>
          </div>
          <p>Invested at Million At Stake in 2 years</p>
        </div>

        {/* 24+ Unicorns */}
        <div className="gs-card">
          <div className="gs-num" role="img" aria-label="24+">
            <DrumDigit target={2} delay={0} />
            <DrumDigit target={4} delay={1} />
            <span className="gs-s">+</span>
          </div>
          <p>Unicorns</p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { REGISTER_URL } from "@/data/ges-data";

/**
 * Webflow fold-scroll-video-clonable inspired expanding hero featuring
 * the ORIGINAL revolving 3D sphere video (/videos/earth.mp4) from ges-2026.vercel.app
 * (zero AI-generated images!).
 */
export function HeroExpanding() {
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Expanding stadium pill -> full viewport inset frame
  const frameWidth = useTransform(scrollYProgress, [0, 0.42], ["84%", "97%"]);
  const frameHeight = useTransform(
    scrollYProgress,
    [0, 0.42],
    ["46vh", "94vh"]
  );
  const frameRadius = useTransform(
    scrollYProgress,
    [0, 0.42],
    ["999px", "24px"]
  );
  const videoScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.02, 1.0]);

  const introOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.22], [0, -56]);

  const ch1Opacity = useTransform(
    scrollYProgress,
    [0.34, 0.46, 0.62, 0.7],
    [0, 1, 1, 0]
  );
  const ch1Y = useTransform(
    scrollYProgress,
    [0.34, 0.46, 0.62, 0.7],
    [42, 0, 0, -36]
  );

  const ch2Opacity = useTransform(
    scrollYProgress,
    [0.68, 0.8, 0.95, 1],
    [0, 1, 1, 1]
  );
  const ch2Y = useTransform(scrollYProgress, [0.68, 0.8, 0.95, 1], [42, 0, 0, 0]);

  return (
    <section
      ref={trackRef}
      aria-label="Global Entrepreneurship Summit 2027 Hero"
      className="relative h-[250vh] bg-[var(--bg-primary)] grain-overlay"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-3 pt-20 pb-4 sm:px-6">
        {/* Top Masthead */}
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="relative z-20 mx-auto mb-5 flex max-w-5xl flex-col items-center text-center sm:mb-7"
        >
          <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
            <span className="rounded-full bg-[var(--accent)] px-3.5 py-1 font-mono-meta text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]">
              12th – 14th Feb 2027
            </span>
            <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-deep)]/80 px-3.5 py-1 font-mono-meta text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--fg-primary)]">
              IIT Kharagpur
            </span>
            <span className="hidden rounded-full bg-[var(--bg-alt)] px-3.5 py-1 font-mono-meta text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--fg-on-alt)] sm:inline-block">
              20th Edition
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.65rem,6.5vw,5.75rem)] leading-[0.95] tracking-[-0.025em] text-[var(--fg-primary)]">
            Global Entrepreneurship
            <span className="block italic text-[var(--fg-secondary)]">
              Summit &apos;27
            </span>
          </h1>
        </motion.div>

        {/* Stadium-Pill Expanding Original Revolving Globe Video */}
        <motion.div
          style={{
            width: frameWidth,
            height: frameHeight,
            borderRadius: frameRadius,
          }}
          className="relative z-10 overflow-hidden border border-[var(--border-strong)] bg-[#062426] shadow-[0_32px_90px_rgba(7,47,49,0.45)] will-change-transform"
        >
          <motion.video
            style={{ scale: videoScale }}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="h-full w-full object-cover object-center opacity-95 will-change-transform"
          >
            <source src="/videos/earth.mp4" type="video/mp4" />
          </motion.video>

          {/* Subtle cohesive teal-amber atmospheric tint matching palette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(7,47,49,0.22)_0%,rgba(7,47,49,0.72)_100%)]"
          />

          {/* Chapter 1 */}
          <motion.div
            style={{ opacity: ch1Opacity, y: ch1Y }}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-[#062426]/45 px-6 text-center backdrop-blur-[1px]"
          >
            <span className="mb-4 rounded-full border border-[#EADDC9]/40 bg-[#072F31]/75 px-4 py-1.5 font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[#E6924D]">
              Let&apos;s Build an Enterprising India
            </span>
            <h2 className="max-w-3xl font-display text-[clamp(2.2rem,5vw,4.5rem)] leading-[1.02] text-[#F5EEE2]">
              20th Edition of India&apos;s premier student-run summit at{" "}
              <span className="italic text-[#E6924D]">IIT Kharagpur.</span>
            </h2>
          </motion.div>

          {/* Chapter 2 */}
          <motion.div
            style={{ opacity: ch2Opacity, y: ch2Y }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-[#062426]/62 px-6 text-center backdrop-blur-[2px]"
          >
            <span className="mb-4 rounded-full border border-[#EADDC9]/35 bg-[#072F31]/80 px-4 py-1.5 font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[#EADDC9]">
              12th – 14th February 2027
            </span>
            <h2 className="max-w-4xl font-display text-[clamp(2.2rem,5vw,4.6rem)] leading-[1.02] text-[#F5EEE2]">
              25,000+ Footfall · 80+ Speakers ·{" "}
              <span className="italic text-[#E6924D]">
                10+ National Competitions.
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#EADDC9]/92 sm:text-base">
              Three days of marquee keynotes, Empresario, Million At Stake,
              hands-on workshops, and high-trust investor connects.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-semibold text-[var(--accent-ink)] shadow-[var(--shadow-amber)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent-bright)]"
              >
                Register for GES &apos;27
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#competitions"
                className="inline-flex items-center gap-2 rounded-full border border-[#EADDC9]/45 bg-[#072F31]/65 px-6 py-3.5 text-sm font-medium text-[#F5EEE2] backdrop-blur-sm transition-colors hover:border-[#F5EEE2] hover:bg-[#F5EEE2]/10"
              >
                Explore Competitions
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          style={{ opacity: introOpacity }}
          className="relative z-20 mt-5 flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-2 sm:flex-row sm:px-6"
        >
          <p className="max-w-md text-center text-sm leading-relaxed text-[var(--fg-muted)] sm:text-left">
            Presented by Entrepreneurship Cell, Rajendra Mishra School of
            Engineering Entrepreneurship, IIT Kharagpur.
          </p>

          <div className="flex items-center gap-3">
            <a
              href="#about"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-deep)]/65 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--fg-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Explore
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-bright)]"
            >
              Register
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

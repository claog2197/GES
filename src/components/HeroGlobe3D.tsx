"use client";

import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { REGISTER_URL } from "@/data/ges-data";
import GlyphIris from "./GlyphIris";
import { BlurReveal } from "./BlurReveal";
import { useSectionTransition } from "./SectionTransitionProvider";

/**
 * Hero Section — High-Tech Innovation (#0A1F21 / #106568 / #00FFA3)
 * Powered by the interactive WebGL2 GlyphIris component (drag to spin,
 * hover light, tap to re-bloom) with crisp Sora + Share Tech Mono typography.
 */
export function HeroGlobe3D() {
  const { navigateToSection } = useSectionTransition();

  return (
    <section
      id="hero"
      aria-label="Global Entrepreneurship Summit 2027 Hero"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#020b0d] pt-24 pb-16 text-[#e6f2ee]"
    >
      {/* Subtle Radial Atmosphere + Technical Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(65% 65% at 72% 48%, rgba(16,101,104,0.42), transparent 70%), radial-gradient(48% 48% at 18% 22%, rgba(0,255,163,0.12), transparent 72%), linear-gradient(rgba(0,255,163,0.035) 1px, transparent 1px) 0 0 / 56px 56px, linear-gradient(90deg, rgba(0,255,163,0.035) 1px, transparent 1px) 0 0 / 56px 56px",
        }}
      />

      {/* Ambient Bottom Fade into About (#0A1F21) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[#0a1f21]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-10">
        {/* Left Editorial Column */}
        <div className="relative z-20 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00ffa3]/40 bg-[#0a1f21]/80 px-4 py-1.5 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#00ffa3]" />
            <span className="font-mono-meta text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7dffd0]">
              20th Edition · 12–14 Feb 2027
            </span>
          </div>

          <BlurReveal
            as="h1"
            duration={0.95}
            className="mt-6 font-display text-[clamp(2.85rem,5.9vw,5.4rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#e6f2ee]"
          >
            Global
            <br />
            Entrepreneurship
            <br />
            <span className="italic text-[#00ffa3] drop-shadow-[0_0_28px_rgba(0,255,163,0.38)]">
              Summit &apos;27
            </span>
          </BlurReveal>

          <BlurReveal
            as="p"
            delay={0.14}
            className="mt-6 max-w-lg text-[15.5px] leading-[1.75] text-[#93ada8] sm:text-[17px]"
          >
            India&apos;s premier international startup summit at{" "}
            <strong className="font-semibold text-[#e6f2ee]">
              IIT Kharagpur
            </strong>
            . Connecting 25,000+ builders, 80+ global speakers, investors, and
            bold ideas for three transformative days.
          </BlurReveal>

          {/* Compact Telemetry Row */}
          <div className="mt-8 grid max-w-md grid-cols-3 gap-3 border-y border-[#106568]/55 py-4 font-mono-meta">
            <div>
              <p className="text-lg font-bold text-[#00ffa3] sm:text-xl">
                25K+
              </p>
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#93ada8]">
                Footfall
              </p>
            </div>
            <div className="border-l border-[#106568]/55 pl-3">
              <p className="text-lg font-bold text-[#e6f2ee] sm:text-xl">80+</p>
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#93ada8]">
                Speakers
              </p>
            </div>
            <div className="border-l border-[#106568]/55 pl-3">
              <p className="text-lg font-bold text-[#00ffa3] sm:text-xl">
                2.87 Cr
              </p>
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#93ada8]">
                MAS Invested
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-[54px] items-center gap-2 rounded-full bg-[#00ffa3] px-8 text-[14.5px] font-bold text-[#020b0d] shadow-[0_14px_38px_-10px_rgba(0,255,163,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7dffd0]"
            >
              Register for GES &apos;27
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => navigateToSection("/#about", "About GES")}
              className="group inline-flex h-[54px] items-center gap-2 rounded-full border border-[#00ffa3]/40 bg-[#0a1f21]/65 px-7 text-[14px] font-semibold text-[#e6f2ee] backdrop-blur-md transition-all duration-300 hover:border-[#00ffa3] hover:text-[#00ffa3]"
            >
              Explore Summit
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Right Interactive WebGL2 Glyph Iris Showcase */}
        <div className="relative h-[460px] w-full sm:h-[560px] lg:col-span-6 lg:h-[76vh]">
          {/* Soft glowing aura behind the glyph plant */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(0,255,163,0.16)_0%,rgba(16,101,104,0.22)_38%,transparent_72%)] blur-2xl"
          />

          <GlyphIris
            background="transparent"
            textColor="#7dffd0"
            flowers={3}
            scale={96}
            glyphSize={9.2}
            colors={{
              petal: "#106568",
              highlight: "#7dffd0",
              rim: "#00ffa3",
              stem: "#00c98a",
            }}
            look={{ glow: 6.2, shimmer: 4, dust: 5 }}
            entrance={{ animate: false, delay: 0.2, duration: 10.5, pushIn: true }}
            pointer={{ drag: true, light: 7, tap: true }}
            motion={{ sway: 4.5, turn: 0.8, breathe: 3.5 }}
            readouts={{ show: true, tags: 1, every: 3.4 }}
            className="h-full w-full"
          />

          <div className="pointer-events-none absolute bottom-2 right-2 rounded-full border border-[#00ffa3]/28 bg-[#0a1f21]/80 px-3.5 py-1.5 font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#93ada8] backdrop-blur-md">
            Drag to rotate · Tap to re-bloom
          </div>
        </div>
      </div>
    </section>
  );
}

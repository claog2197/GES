"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { BlurReveal } from "./BlurReveal";
import { HoldRegisterButton } from "./WildButtons";
import { TESTIMONIALS } from "@/data/ges-data";

export function TestimonialsUnified() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[var(--bg-alt)]/80 pb-28 pt-24 text-[var(--fg-on-alt)] sm:pb-32 sm:pt-28"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Giant Oversized Low-Opacity Offset Watermark Headline */}
        <div className="relative mb-14 flex flex-col items-center text-center">
          <span
            aria-hidden="true"
            className="pointer-events-none select-none font-display text-[clamp(3.6rem,11.5vw,9.5rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.045em] text-[var(--fg-on-alt)] opacity-[0.075] sm:translate-y-3"
          >
            Testimonials
          </span>

          <BlurReveal
            as="h2"
            className="relative -mt-4 font-display text-[clamp(2.5rem,4.6vw,4.2rem)] leading-[1.02] text-[var(--fg-on-alt)] sm:-mt-8"
          >
            Voices that trust{" "}
            <span className="italic text-[var(--accent)]">GES</span>
          </BlurReveal>
          <p className="mt-4 max-w-lg text-[15px] text-[var(--fg-on-alt-muted)]">
            Reflections from global executives, central bankers, and industry
            architects who experienced IIT Kharagpur&apos;s flagship summit.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.58,
                delay: idx * 0.06,
                ease: [0.19, 1, 0.22, 1],
              }}
              className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--border-on-alt)] bg-[var(--bg-alt-card)] p-7 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-card-hover)]"
            >
              <div>
                <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)]/15 text-[var(--accent)]">
                  <Quote className="h-4 w-4 fill-current" />
                </div>

                <p className="text-[15px] leading-[1.68] text-[var(--fg-on-alt)]/90">
                  &ldquo;{item.quoteBefore}
                  <span className="font-semibold text-[var(--accent)]">
                    {item.highlight}
                  </span>
                  {item.quoteAfter}&rdquo;
                </p>
              </div>

              <div className="mt-7 flex items-center gap-3.5 border-t border-[var(--border-on-alt)] pt-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] font-mono-meta text-xs font-bold text-[#020B0D]">
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[var(--fg-on-alt)]">
                    {item.author}
                  </p>
                  <p className="truncate text-xs text-[var(--fg-on-alt-muted)]">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}

          {/* 6th Balanced Editorial Invitation Card */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.58,
              delay: 0.3,
              ease: [0.19, 1, 0.22, 1],
            }}
            className="flex h-full flex-col justify-between rounded-2xl border border-[#00FFA3]/35 bg-[#106568] p-7 text-[#E6F2EE] shadow-[var(--shadow-card)]"
          >
            <div>
              <span className="inline-block rounded-full bg-[#00FFA3] px-3 py-1 font-mono-meta text-[10px] font-semibold uppercase tracking-[0.16em] text-[#020B0D]">
                GES &apos;27 · 20th Edition
              </span>
              <h3 className="mt-5 font-display text-3xl leading-[1.08] text-[#E6F2EE]">
                Let&apos;s build an{" "}
                <span className="italic text-[#00FFA3]">
                  enterprising India.
                </span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#E6F2EE]/85">
                Join 25,000+ footfall on 12th – 14th February 2027 at IIT
                Kharagpur.
              </p>
            </div>

            <div className="mt-7">
              <HoldRegisterButton />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

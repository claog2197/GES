"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Quote } from "lucide-react";
import { REGISTER_URL, TESTIMONIALS } from "@/data/ges-data";

export function TestimonialsUnified() {
  return (
    <section
      id="testimonials"
      className="relative bg-[var(--bg-alt)] pb-28 pt-24 text-[var(--fg-on-alt)] sm:pb-32 sm:pt-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-14 flex flex-col items-center text-center">
          <span className="inline-flex items-center rounded-full border border-[var(--accent)]/60 bg-[var(--accent)]/12 px-4 py-1 font-mono-meta text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Testimonials
          </span>

          <h2 className="mt-5 font-display text-[clamp(2.5rem,4.6vw,4.2rem)] leading-[1.02] text-[var(--fg-on-alt)]">
            Voices that trust{" "}
            <span className="italic text-[var(--accent)]">GES</span>
          </h2>
          <p className="mt-4 max-w-lg text-[15px] text-[var(--fg-on-alt-muted)]">
            Reflections from global executives, central bankers, and industry
            architects who experienced IIT Kharagpur&apos;s flagship summit.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex h-full flex-col justify-between rounded-2xl bg-[var(--bg-alt-card)] p-7 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
            >
              <div>
                <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)]/15 text-[var(--accent)]">
                  <Quote className="h-4 w-4 fill-current" />
                </div>

                <p className="text-[15px] leading-[1.68] text-[var(--fg-on-alt)]/88">
                  &ldquo;{item.quoteBefore}
                  <span className="font-semibold text-[var(--accent)]">
                    {item.highlight}
                  </span>
                  {item.quoteAfter}&rdquo;
                </p>
              </div>

              <div className="mt-7 flex items-center gap-3.5 border-t border-[var(--border-on-alt)] pt-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] font-mono-meta text-xs font-bold text-[#072F31]">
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
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex h-full flex-col justify-between rounded-2xl bg-[#0B4649] p-7 text-[#F5EEE2] shadow-[var(--shadow-card)]"
          >
            <div>
              <span className="inline-block rounded-full bg-[var(--accent)] px-3 py-1 font-mono-meta text-[10px] font-semibold uppercase tracking-[0.16em] text-[#072F31]">
                GES &apos;27 · 20th Edition
              </span>
              <h3 className="mt-5 font-display text-3xl leading-[1.08] text-[#F5EEE2]">
                Let&apos;s build an{" "}
                <span className="italic text-[#E6924D]">
                  enterprising India.
                </span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#EADDC9]/82">
                Join 25,000+ footfall on 12th – 14th February 2027 at IIT
                Kharagpur.
              </p>
            </div>

            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#072F31] transition-colors hover:bg-[var(--accent-bright)]"
            >
              Claim Your Pass
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

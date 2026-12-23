"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { REGISTER_URL, WHY_ATTEND_CARDS } from "@/data/ges-data";

export function WhyAttendStack() {
  return (
    <section
      id="why-ges"
      className="relative bg-[var(--bg-alt)] py-24 text-[var(--fg-on-alt)] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Column */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <span className="inline-block rounded-full border border-[var(--accent)]/60 bg-[var(--accent)]/14 px-3.5 py-1 font-mono-meta text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              Startups · Students · Collaborations
            </span>

            <h2 className="mt-5 font-display text-[clamp(2.5rem,4.6vw,4.1rem)] leading-[1.02] text-[var(--fg-on-alt)]">
              Why Attend{" "}
              <span className="italic text-[var(--accent)]">GES &apos;27?</span>
            </h2>

            <p className="mt-5 max-w-md text-[15px] leading-[1.7] text-[var(--fg-on-alt-muted)] sm:text-base">
              Associate with E-Cell IIT Kharagpur for startup funding connects,
              structured student incentives, and nationwide institute
              collaborations.
            </p>

            <div className="mt-8 flex flex-col items-start gap-3 sm:max-w-[260px]">
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-[var(--accent-ink)] shadow-[var(--shadow-amber)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent-bright)]"
              >
                Register for GES &apos;27
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <Link
                href="/sponsors"
                className="group flex h-[52px] w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[var(--fg-on-alt)]/45 bg-transparent px-6 text-sm font-semibold text-[var(--fg-on-alt)] transition-all duration-300 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
              >
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                Partner With Us
              </Link>
            </div>
          </div>

          {/* Right Interlocking Stacking Chevron Cards */}
          <div className="relative space-y-12 lg:col-span-7 lg:space-y-16">
            {WHY_ATTEND_CARDS.map((card, index) => {
              const isFirst = index === 0;
              const isPrimary = card.variant === "primary";
              const isTeal = card.variant === "teal";

              const fillColor = isPrimary
                ? "#D97E36"
                : isTeal
                  ? "#072F31"
                  : "#F9F4EB";

              const strokeColor = isPrimary
                ? "#B86322"
                : isTeal
                  ? "#0B4649"
                  : "#106568";

              const textClasses = isTeal
                ? "text-[#F5EEE2]"
                : "text-[#072F31]";

              const subTextClasses = isTeal
                ? "text-[#EADDC9]/85"
                : "text-[#072F31]/82";

              const topOffset = 98 + index * 74;

              return (
                <div
                  key={card.id}
                  style={{
                    top: `${topOffset}px`,
                    zIndex: 10 + index,
                  }}
                  className="sticky mx-auto w-full max-w-[560px] lg:ml-auto lg:mr-0"
                >
                  <div className="relative drop-shadow-[0_24px_48px_rgba(7,47,49,0.2)]">
                    {!isFirst && (
                      <svg
                        viewBox="0 0 600 60"
                        className="block w-full translate-y-[1px]"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M0,0 L300,56 L600,0 L600,60 L0,60 Z"
                          fill={fillColor}
                        />
                        <path
                          d="M0,1 L300,57 L600,1"
                          fill="none"
                          stroke={strokeColor}
                          strokeWidth="1.5"
                        />
                      </svg>
                    )}

                    <div
                      style={{
                        backgroundColor: fillColor,
                        borderColor: strokeColor,
                      }}
                      className={`relative px-8 py-9 sm:px-10 sm:py-11 ${
                        isFirst
                          ? "rounded-t-2xl border-x-[1.5px] border-t-[1.5px]"
                          : "border-x-[1.5px]"
                      } ${textClasses}`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span
                            className={`font-mono-meta text-[11px] font-semibold uppercase tracking-[0.16em] ${
                              isTeal
                                ? "text-[#E6924D]"
                                : isPrimary
                                  ? "text-[#072F31]/75"
                                  : "text-[#B86322]"
                            }`}
                          >
                            {card.subtitle}
                          </span>
                          <h3 className="mt-2 text-[clamp(1.5rem,2.4vw,2rem)] font-bold uppercase tracking-[0.03em]">
                            {card.title}
                          </h3>
                        </div>
                        <span
                          className={`font-display text-4xl italic leading-none ${
                            isTeal
                              ? "text-[#EADDC9]/35"
                              : "text-[#072F31]/25"
                          }`}
                        >
                          0{index + 1}
                        </span>
                      </div>

                      <div
                        className={`my-5 h-px w-full ${
                          isTeal
                            ? "bg-[#EADDC9]/20"
                            : "bg-[#072F31]/16"
                        }`}
                      />

                      <ul className="space-y-3.5">
                        {card.points.map((point) => (
                          <li key={point} className="flex items-start gap-3">
                            <span
                              className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                isTeal
                                  ? "bg-[#D97E36] text-[#072F31]"
                                  : isPrimary
                                    ? "bg-[#072F31] text-[#F5EEE2]"
                                    : "bg-[#106568] text-[#F5EEE2]"
                              }`}
                            >
                              <Check className="h-3 w-3 stroke-[2.6]" />
                            </span>
                            <span
                              className={`text-[14.5px] leading-relaxed ${subTextClasses}`}
                            >
                              {point}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <svg
                      viewBox="0 0 600 60"
                      className="block w-full -translate-y-[1px]"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M0,0 L600,0 L600,4 L300,56 L0,4 Z"
                        fill={fillColor}
                      />
                      <path
                        d="M0,3 L300,56 L600,3"
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth="1.5"
                      />
                    </svg>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

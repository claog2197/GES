"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { REGISTER_URL, WHY_ATTEND_CARDS } from "@/data/ges-data";
import { BlurReveal } from "./BlurReveal";

const LEFT_LIST = [
  {
    num: "01",
    title: "Startups",
    desc: "Investor connect, exposure & hiring",
  },
  {
    num: "02",
    title: "Students",
    desc: "Upskilling, prizes & unforgettable nights",
  },
  {
    num: "03",
    title: "Collaborations",
    desc: "E-Cells, faculty & ecosystem partners",
  },
];

/**
 * Why Attend GES '27
 * - Left sticky column: EXACT implementation of user-supplied ges-why-left.html
 * - Right column: Existing interlocking V-cutout sticky stacking cards kept intact
 */
export function WhyAttendStack() {
  return (
    <section
      id="why-ges"
      className="relative bg-[var(--bg-primary)] py-24 text-[var(--fg-primary)] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Column — Exact ges-why-left.html */}
          <div className="wl lg:sticky lg:top-28 lg:col-span-5">
            <BlurReveal as="h2">
              Why Attend <em>GES ’27?</em>
            </BlurReveal>

            <p>
              Associate with E-Cell IIT Kharagpur for startup funding connects,
              structured student incentives, and nationwide institute
              collaborations.
            </p>

            <ul>
              {LEFT_LIST.map((item) => (
                <li key={item.num} tabIndex={0}>
                  <span className="wl-n">{item.num}</span>
                  <div>
                    <b>{item.title}</b>
                    <div className="wl-more">
                      <p>{item.desc}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="wl-btns">
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Register for GES ’27
              </a>
              <Link href="/sponsors">Partner With Us</Link>
            </div>
          </div>

          {/* Right Interlocking Stacking Chevron Cards (kept as is, harmonized to High-Tech Innovation theme) */}
          <div className="relative space-y-12 lg:col-span-7 lg:space-y-16">
            {WHY_ATTEND_CARDS.map((card, index) => {
              const isFirst = index === 0;
              const isPrimary = card.variant === "primary";
              const isTeal = card.variant === "teal";

              const fillColor = isPrimary
                ? "#0F4C4F"
                : isTeal
                  ? "#137275"
                  : "#E9F3EF";

              const strokeColor = isPrimary
                ? "#00FFA3"
                : isTeal
                  ? "#7DFFD0"
                  : "#106568";

              const textClasses = isPrimary || isTeal
                ? "text-[#F4FBF9]"
                : "text-[#0A2426]";

              const subTextClasses = isPrimary || isTeal
                ? "text-[#D4ECE5]"
                : "text-[#26474A]";

              const topOffset = 98 + index * 96;

              return (
                <div
                  key={card.id}
                  style={{
                    top: `${topOffset}px`,
                    zIndex: 10 + index,
                  }}
                  className="sticky mx-auto w-full max-w-[560px] lg:ml-auto lg:mr-0"
                >
                  <div className="relative drop-shadow-[0_24px_48px_rgba(0,0,0,0.38)]">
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
                              isPrimary || isTeal
                                ? "text-[#7DFFD0]"
                                : "text-[#0F5D47]"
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
                            isPrimary || isTeal
                              ? "text-[#7DFFD0]/40"
                              : "text-[#106568]/30"
                          }`}
                        >
                          0{index + 1}
                        </span>
                      </div>

                      <div
                        className={`my-5 h-px w-full ${
                          isPrimary || isTeal
                            ? "bg-[#7DFFD0]/25"
                            : "bg-[#106568]/18"
                        }`}
                      />

                      <ul className="space-y-3.5">
                        {card.points.map((point) => (
                          <li key={point} className="flex items-start gap-3">
                            <span
                              className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                isPrimary || isTeal
                                  ? "bg-[#00FFA3] text-[#020B0D]"
                                  : "bg-[#106568] text-[#F4FBF9]"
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

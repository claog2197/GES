"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FooterECell } from "@/components/FooterECell";
import {
  SPONSORS_2026,
  SPONSORS_2025,
  CONTACT_TEAM_2027,
} from "@/data/ges-data";

export default function SponsorsPage() {
  const [year, setYear] = useState<"2026" | "2025">("2026");
  const tiers = year === "2026" ? SPONSORS_2026 : SPONSORS_2025;

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--fg-primary)]">
      <Navbar />

      <section className="mx-auto max-w-7xl px-5 pb-20 pt-32 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--fg-muted)] transition-colors hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Summit
        </Link>

        <div className="mt-8 flex flex-col justify-between gap-6 border-b border-[var(--border-soft)] pb-10 lg:flex-row lg:items-end">
          <div>
            <h1 className="font-display text-[clamp(2.8rem,5.5vw,5rem)] leading-[0.98] text-[var(--fg-primary)]">
              Our <span className="italic text-[var(--accent)]">Partners</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--fg-muted)]">
              Explore the brands, institutions, and innovation partners backing
              the Global Entrepreneurship Summit at IIT Kharagpur.
            </p>
          </div>

          <div className="inline-flex rounded-full border border-[var(--border-strong)] bg-[var(--bg-deep)] p-1">
            {(["2026", "2025"] as const).map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setYear(yr)}
                className={`rounded-full px-5 py-2 font-mono-meta text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  year === yr
                    ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
                }`}
              >
                {yr} Partners
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 space-y-12">
          {tiers.map((group) => (
            <div key={group.tier}>
              <h2 className="mb-5 font-mono-meta text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                {group.tier}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {group.names.map((partner) => (
                  <div
                    key={partner}
                    className="flex min-h-[86px] items-center justify-center rounded-xl border border-[#00FFA3]/25 bg-[#0D2B2E] px-5 py-4 text-center text-sm font-semibold text-[#E6F2EE] shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00FFA3]"
                  >
                    {partner}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 border-t border-[var(--border-soft)] pt-16">
          <h2 className="font-display text-[clamp(2.2rem,4vw,3.5rem)] leading-tight text-[var(--fg-primary)]">
            Sponsorship{" "}
            <span className="italic text-[var(--accent)]">Inquiries</span>
          </h2>
          <p className="mt-2 text-base text-[var(--fg-muted)]">
            Connect with the GES &apos;27 team for partnership opportunities.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CONTACT_TEAM_2027.map((person) => (
              <div
                key={person.email}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-card)] p-7 shadow-[var(--shadow-soft)]"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)] font-mono-meta text-sm font-bold text-[#020B0D]">
                    {person.initials}
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-[var(--fg-primary)]">
                    {person.name}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--fg-muted)]">
                    {person.role}
                  </p>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-[var(--border-soft)] pt-5 text-sm">
                  <a
                    href={`mailto:${person.email}`}
                    className="flex items-center gap-2.5 text-[13px] text-[var(--fg-primary)] hover:text-[var(--accent)]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span className="break-all">{person.email}</span>
                  </a>
                  <a
                    href={`tel:${person.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-2.5 text-[var(--fg-primary)] hover:text-[var(--accent)]"
                  >
                    <Phone className="h-4 w-4 text-[var(--accent)]" />
                    <span>{person.phone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FooterECell topBg="primary" />
    </main>
  );
}

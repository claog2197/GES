"use client";

import Link from "next/link";
import { ArrowLeft, Mail, Phone, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FooterECell } from "@/components/FooterECell";
import { CONTACT_TEAM_2027 } from "@/data/ges-data";

export default function ContactPage() {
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

        <div className="mt-8 border-b border-[var(--border-soft)] pb-10">
          <h1 className="font-display text-[clamp(2.8rem,5.5vw,5rem)] leading-[0.98] text-[var(--fg-primary)]">
            Contact <span className="italic text-[var(--accent)]">Us</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--fg-muted)]">
            Reach out to the GES &apos;27 core organizing team at
            Entrepreneurship Cell, IIT Kharagpur for sponsorships, partnerships,
            and event collaborations.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {CONTACT_TEAM_2027.map((person) => (
            <div
              key={person.email}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-card)] p-7 shadow-[var(--shadow-soft)]"
            >
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] font-mono-meta text-base font-bold text-[#020B0D]">
                  {person.initials}
                </div>
                <h2 className="mt-5 text-xl font-semibold text-[var(--fg-primary)]">
                  {person.name}
                </h2>
                <p className="mt-1 text-xs text-[var(--accent)]">
                  {person.role}
                </p>
              </div>

              <div className="mt-6 space-y-3 border-t border-[var(--border-soft)] pt-5 text-sm">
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

        <div className="mt-10 flex items-start gap-3 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-deep)] p-6 text-sm text-[var(--fg-muted)]">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
          <span>
            Entrepreneurship Cell, Rajendra Mishra School of Engineering
            Entrepreneurship, Indian Institute of Technology Kharagpur, West
            Bengal 721302 · GES &apos;27: 12th – 14th February 2027
          </span>
        </div>
      </section>

      <FooterECell topBg="primary" />
    </main>
  );
}

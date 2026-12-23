"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, MapPin, Search, X, Check } from "lucide-react";
import {
  EVENT_HIGHLIGHTS,
  INFORMAL_NIGHT,
  REGISTER_URL,
  type EventHighlight,
} from "@/data/ges-data";

export function EventsHighlights() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<EventHighlight | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return EVENT_HIGHLIGHTS;
    return EVENT_HIGHLIGHTS.filter(
      (ev) =>
        ev.title.toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q) ||
        ev.summary.toLowerCase().includes(q)
    );
  }, [query]);

  const featured = filtered.filter((e) => e.format === "featured");
  const spotlights = filtered.filter((e) => e.format === "spotlight");

  return (
    <section
      id="events"
      className="relative bg-[var(--bg-primary)] py-24 text-[var(--fg-primary)] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Architectural Crosshair Frame Box (esummit.in inspired) */}
        <div className="relative rounded-xl border border-[var(--border-strong)] bg-[var(--bg-deep)]/65 p-6 sm:p-10 lg:p-12">
          {[
            "-top-[9px] -left-[9px]",
            "-top-[9px] -right-[9px]",
            "-bottom-[9px] -left-[9px]",
            "-bottom-[9px] -right-[9px]",
          ].map((pos) => (
            <span
              key={pos}
              aria-hidden="true"
              className={`pointer-events-none absolute ${pos} flex h-[18px] w-[18px] items-center justify-center font-mono-meta text-sm leading-none text-[var(--accent)]`}
            >
              +
            </span>
          ))}

          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <h2 className="font-display text-[clamp(2.4rem,4.4vw,3.9rem)] leading-none text-[var(--fg-primary)]">
              Event{" "}
              <span className="italic text-[var(--accent)]">Highlights</span>
            </h2>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--fg-subtle)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search events"
                aria-label="Search events"
                className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] py-2.5 pl-10 pr-4 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-subtle)] transition-colors focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
          </div>

          {featured.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featured.map((ev, idx) => (
                <motion.article
                  key={ev.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => setSelected(ev)}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[var(--border-soft)] bg-[var(--bg-card)] shadow-[var(--shadow-soft)] transition-all duration-400 hover:-translate-y-1.5 hover:border-[var(--accent)]/70"
                >
                  <div className="relative aspect-[7/4] w-full overflow-hidden bg-[#072F31]">
                    <img
                      src={ev.image}
                      alt={ev.title}
                      loading="lazy"
                      className="ges-photo-grade h-full w-full object-cover group-hover:scale-[1.05]"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full border border-[#EADDC9]/30 bg-[#072F31]/80 px-3 py-1 font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#F5EEE2] backdrop-blur-sm">
                      {ev.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h3 className="text-[21px] font-semibold tracking-tight text-[var(--fg-primary)] transition-colors group-hover:text-[var(--accent)]">
                        {ev.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                        {ev.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--border-soft)] pt-4">
                      <div className="flex items-center gap-2.5">
                        <div className="flex -space-x-2">
                          <span className="h-6 w-6 rounded-full border-2 border-[var(--bg-card)] bg-[var(--accent)]" />
                          <span className="h-6 w-6 rounded-full border-2 border-[var(--bg-card)] bg-[var(--fg-primary)]" />
                          <span className="h-6 w-6 rounded-full border-2 border-[var(--bg-card)] bg-[#1B8488]" />
                        </div>
                        <span className="font-mono-meta text-[11px] text-[var(--fg-muted)]">
                          {ev.attendees}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelected(ev);
                        }}
                        className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-bright)]"
                      >
                        Explore
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}

          {spotlights.length > 0 && (
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              {spotlights.map((ev) => (
                <article
                  key={ev.id}
                  onClick={() => setSelected(ev)}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[var(--border-soft)] bg-[var(--bg-card)] shadow-[var(--shadow-soft)] transition-all duration-400 hover:-translate-y-1 hover:border-[var(--accent)]/65 sm:flex-row"
                >
                  <div className="relative h-48 w-full shrink-0 overflow-hidden sm:h-auto sm:w-48">
                    <img
                      src={ev.image}
                      alt={ev.title}
                      loading="lazy"
                      className="ges-photo-grade h-full w-full object-cover group-hover:scale-[1.06]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-center p-6">
                    <span className="inline-flex items-center gap-1.5 font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
                      <MapPin className="h-3.5 w-3.5" />
                      {ev.category}
                    </span>
                    <h3 className="mt-2 text-xl font-semibold text-[var(--fg-primary)] transition-colors group-hover:text-[var(--accent)]">
                      {ev.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                      {ev.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Compact Informal Night Hall of Fame Strip (from Brochure Page 7) */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-soft)] pt-7">
            <span className="font-mono-meta text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              Past Informal Night Headliners
            </span>
            <div className="flex flex-wrap gap-2.5">
              {INFORMAL_NIGHT.map((item) => (
                <span
                  key={item.year}
                  className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-medium text-[var(--fg-primary)]"
                >
                  <span className="mr-1.5 font-mono-meta text-[10px] text-[var(--accent)]">
                    {item.year}
                  </span>
                  {item.name}
                </span>
              ))}
            </div>
          </div>

          {filtered.length === 0 && (
            <div className="py-14 text-center">
              <p className="text-base text-[var(--fg-muted)]">
                No event highlights match &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-4 rounded-full border border-[var(--accent)] px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Event Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#041d1f]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[var(--fg-primary)] shadow-[0_32px_90px_rgba(0,0,0,0.45)]"
            >
              <div className="relative h-56 w-full overflow-hidden sm:h-64">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close event details"
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#072F31]/85 text-[#F5EEE2] hover:bg-[var(--accent)] hover:text-[#072F31]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-7 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                  <span>{selected.category}</span>
                  <span className="h-1 w-1 rounded-full bg-[var(--fg-subtle)]" />
                  <span className="text-[var(--fg-muted)]">
                    {selected.venue}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-4xl text-[var(--fg-primary)]">
                  {selected.title}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-[var(--fg-muted)]">
                  {selected.summary}
                </p>

                <ul className="mt-6 space-y-3 border-t border-[var(--border-soft)] pt-5">
                  {selected.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-3 text-sm text-[var(--fg-primary)]/88"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/20 text-[var(--accent)]">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--fg-primary)] hover:bg-[var(--accent)]/12"
                  >
                    Close
                  </button>
                  <a
                    href={REGISTER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-bright)]"
                  >
                    Register for GES &apos;27
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

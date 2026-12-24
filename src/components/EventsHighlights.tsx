"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import {
  EVENT_HIGHLIGHTS,
  REGISTER_URL,
  type EventHighlight,
} from "@/data/ges-data";

const SUBTITLES: Record<string, string> = {
  keynotes: "Big voices, one stage",
  workshops: "Learn by building",
  "fireside-chats": "Honest, close-up talk",
  "empresario-highlights": "Final pitches, INR 8M+",
  "arena-informal-night": "Stand-up with Ashish Solanki",
};

/**
 * Exact one-view expanding gallery inspired by event-highlights-one-view.html
 * - Fits cleanly inside 100svh with 2 expanding flex rows (3 top + 2 bottom)
 * - Italic Instrument Serif "Highlights" heading masked by the active card's photo
 * - Auto-cycles smoothly every 2.8s (pauses on hover, focus, modal open, reduced motion)
 * - Uses 100% real scraped photography from ges-data.ts
 * - Clean React Portal modal with venue, details, and Register link (arrow-free)
 */
export function EventsHighlights() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState<EventHighlight | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (paused || selected) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % EVENT_HIGHLIGHTS.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [paused, selected]);

  const activeEvent = EVENT_HIGHLIGHTS[activeIdx] ?? EVENT_HIGHLIGHTS[0];
  const row1 = EVENT_HIGHLIGHTS.slice(0, 3);
  const row2 = EVENT_HIGHLIGHTS.slice(3, 5);

  const renderTile = (ev: EventHighlight, idx: number) => {
    const isOn = idx === activeIdx;
    const subtitle = SUBTITLES[ev.id] ?? ev.category;
    return (
      <button
        key={ev.id}
        type="button"
        className={`eh-tile ${isOn ? "on" : ""}`}
        style={{ "--p": `url(${ev.image})` } as React.CSSProperties}
        onPointerEnter={() => {
          setPaused(true);
          setActiveIdx(idx);
        }}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => {
          setPaused(true);
          setActiveIdx(idx);
        }}
        onBlur={() => setPaused(false)}
        onClick={() => {
          setActiveIdx(idx);
          setSelected(ev);
        }}
      >
        <span className="eh-tile-copy">
          <strong>{ev.title}</strong>
          <em>{subtitle}</em>
        </span>
      </button>
    );
  };

  return (
    <section
      id="events"
      className="eh-section"
      style={{ "--h": `url(${activeEvent.image})` } as React.CSSProperties}
    >
      <div className="eh-main">
        <h2 className="eh-title">
          Event <i>Highlights</i>
        </h2>

        <div className="eh-row">
          {row1.map((ev, i) => renderTile(ev, i))}
        </div>

        <div className="eh-row eh-row-bottom">
          {row2.map((ev, i) => renderTile(ev, i + 3))}
        </div>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelected(null)}
                className="fixed inset-0 z-[120] flex items-center justify-center bg-[#041416]/80 p-4 backdrop-blur-md"
              >
                <motion.div
                  initial={{ opacity: 0, y: 28, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 18, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="eh-modal-title"
                  className="eh-modal w-full max-w-[720px] max-h-[90svh] overflow-y-auto rounded-[22px]"
                >
                  <div className="relative h-[min(38svh,340px)] w-full overflow-hidden bg-[#020b0d]">
                    <img
                      src={selected.image}
                      alt={selected.title}
                      className="h-full w-full object-cover object-[center_25%]"
                    />
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      aria-label="Close event details"
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#020b0d]/80 text-[#e8f5f0] transition-colors hover:bg-[#00ffa3] hover:text-[#020b0d]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-3 font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#00ffa3]">
                      <span>{selected.category}</span>
                      <span className="h-1 w-1 rounded-full bg-current opacity-50" />
                      <span className="opacity-80">{selected.venue}</span>
                    </div>

                    <h3 id="eh-modal-title" className="eh-modal-title mt-2">
                      {selected.title}
                    </h3>

                    <p className="mt-3 text-[15px] leading-[1.7] text-[var(--fg-muted)]">
                      {selected.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[var(--border-soft)] pt-5">
                      {selected.details.map((d) => (
                        <li
                          key={d}
                          className="flex items-start gap-3 text-sm text-[var(--fg-primary)]/90"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00ffa3]/20 text-[#00ffa3]">
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setSelected(null)}
                        className="rounded-xl border border-[var(--border-strong)] px-5 py-2.5 text-sm font-semibold text-[var(--fg-primary)] hover:bg-[#00ffa3]/12"
                      >
                        Close
                      </button>
                      <a
                        href={REGISTER_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-xl bg-[#00ffa3] px-6 py-2.5 text-sm font-bold text-[#04140c] transition-colors hover:bg-[#7dffd0]"
                      >
                        Register for GES ’27
                      </a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}

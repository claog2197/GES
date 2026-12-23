"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { SPEAKERS, type Speaker } from "@/data/ges-data";

/**
 * Concave 3D Perspective Curved Speaker Carousel (inspired by Dufour Collaborative)
 * - Center card sits upright and slightly recessed with active Role + "SHOW BIO →"
 * - ±1 adjacent cards angle inward toward the viewer, ±2 bleed cleanly off left/right edges
 * - Smooth infinite auto-looping (pauses on hover, focus, drag, or open bio drawer)
 * - Pure #FFFFFF studio backing inside rounded-xl portrait frames
 * - Centered Prev / 01 / 12 / Next controls matching the exact reference silhouette
 * - Strict 60/30/10 Deep Ocean Teal / Warm Linen / Burnt Amber palette
 */

function getCircularOffset(index: number, active: number, total: number) {
  let diff = index - active;
  const half = total / 2;
  while (diff > half) diff -= total;
  while (diff < -half) diff += total;
  return diff;
}

function getCardTransform(offset: number, isMobile: boolean): {
  transform: string;
  opacity: number;
  zIndex: number;
  pointerEvents: "auto" | "none";
} {
  const abs = Math.abs(offset);
  const sign = offset === 0 ? 0 : offset > 0 ? 1 : -1;

  if (isMobile) {
    if (abs === 0) {
      return {
        transform: "translate3d(-50%, -50%, 0px) rotateY(0deg)",
        opacity: 1,
        zIndex: 30,
        pointerEvents: "auto",
      };
    }
    if (abs === 1) {
      return {
        transform: `translate3d(calc(-50% + ${sign * 270}px), -50%, 40px) rotateY(${
          -sign * 22
        }deg)`,
        opacity: 0.9,
        zIndex: 20,
        pointerEvents: "auto",
      };
    }
    return {
      transform: `translate3d(calc(-50% + ${sign * 520}px), -50%, 140px) rotateY(${
        -sign * 34
      }deg)`,
      opacity: 0,
      zIndex: 5,
      pointerEvents: "none",
    };
  }

  // Desktop concave amphitheater curve (matches Dufour Collaborative reference)
  // Keep center card at z = 0px (never negative Z inside preserve-3d, which causes
  // Chromium hit-testing to swallow mouse clicks on the z=0 parent plane!)
  if (abs === 0) {
    return {
      transform: "translate3d(-50%, -50%, 0px) rotateY(0deg)",
      opacity: 1,
      zIndex: 30,
      pointerEvents: "auto",
    };
  }
  if (abs === 1) {
    return {
      transform: `translate3d(calc(-50% + ${sign * 342}px), -50%, 64px) rotateY(${
        -sign * 20
      }deg)`,
      opacity: 1,
      zIndex: 25,
      pointerEvents: "auto",
    };
  }
  if (abs === 2) {
    return {
      transform: `translate3d(calc(-50% + ${sign * 668}px), -50%, 228px) rotateY(${
        -sign * 33
      }deg)`,
      opacity: 0.98,
      zIndex: 20,
      pointerEvents: "auto",
    };
  }
  if (abs === 3) {
    return {
      transform: `translate3d(calc(-50% + ${sign * 968}px), -50%, 440px) rotateY(${
        -sign * 42
      }deg)`,
      opacity: 0.65,
      zIndex: 10,
      pointerEvents: "none",
    };
  }

  return {
    transform: `translate3d(calc(-50% + ${sign * 1190}px), -50%, 560px) rotateY(${
      -sign * 46
    }deg)`,
    opacity: 0,
    zIndex: 1,
    pointerEvents: "none",
  };
}

export function SpeakersCarousel3D() {
  const count = SPEAKERS.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [modalSpeakerIndex, setModalSpeakerIndex] = useState<number | null>(
    null
  );
  const dragStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const step = useCallback(
    (delta: number) => {
      setActiveIndex((prev) => (prev + delta + count) % count);
    },
    [count]
  );

  // Smooth infinite auto-looping
  useEffect(() => {
    if (paused || modalSpeakerIndex !== null) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 3400);

    return () => window.clearInterval(timer);
  }, [paused, modalSpeakerIndex, count]);

  // Keyboard nav when modal is open
  useEffect(() => {
    if (modalSpeakerIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalSpeakerIndex(null);
      if (e.key === "ArrowRight")
        setModalSpeakerIndex((prev) =>
          prev === null ? null : (prev + 1) % count
        );
      if (e.key === "ArrowLeft")
        setModalSpeakerIndex((prev) =>
          prev === null ? null : (prev - 1 + count) % count
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalSpeakerIndex, count]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.clientX;
    setPaused(true);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current !== null) {
      const dx = e.clientX - dragStartXRef.current;
      if (dx < -45) step(1);
      else if (dx > 45) step(-1);
    }
    dragStartXRef.current = null;
    setPaused(false);
  };

  const activeModalSpeaker: Speaker | null =
    modalSpeakerIndex !== null ? SPEAKERS[modalSpeakerIndex] : null;

  return (
    <section
      id="speakers"
      className="relative w-full overflow-hidden bg-[var(--bg-ink)] py-20 text-[var(--fg-primary)] sm:py-22"
    >
      {/* Section Title */}
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 text-center sm:mb-8"
        >
          <span className="font-mono-meta text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Voices That Shaped GES
          </span>
          <h2 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.4rem)] leading-[0.98] text-[var(--fg-primary)]">
            Past <span className="italic text-[var(--accent)]">Speakers</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
            Founders, global CEOs, and policy visionaries who have taken the
            stage at IIT Kharagpur.
          </p>
        </motion.div>
      </div>

      {/* Edge-to-Edge Concave 3D Perspective Stage */}
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => {
          setPaused(false);
          dragStartXRef.current = null;
        }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative mx-auto h-[450px] w-full cursor-grab select-none overflow-hidden active:cursor-grabbing sm:h-[476px]"
        style={{
          perspective: isMobile ? "980px" : "1520px",
          perspectiveOrigin: "50% 50%",
        }}
      >
        <div
          className="pointer-events-none relative h-full w-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {SPEAKERS.map((speaker, idx) => {
            const offset = getCircularOffset(idx, activeIndex, count);
            const isCenter = offset === 0;
            const isCutout = speaker.image.includes("/speakers-cutout/");
            const pose = getCardTransform(offset, isMobile);

            return (
              <article
                key={speaker.id}
                role="button"
                tabIndex={Math.abs(offset) <= 2 ? 0 : -1}
                data-active={isCenter ? "true" : "false"}
                aria-label={`${speaker.firstName} ${speaker.lastName}, ${speaker.role} ${speaker.organization}`}
                onClick={() => {
                  if (isCenter) {
                    setModalSpeakerIndex(idx);
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (isCenter) setModalSpeakerIndex(idx);
                    else setActiveIndex(idx);
                  }
                }}
                style={{
                  transform: pose.transform,
                  opacity: pose.opacity,
                  zIndex: pose.zIndex,
                  pointerEvents: pose.pointerEvents,
                  transition:
                    "transform 0.78s cubic-bezier(0.625, 0.05, 0, 1), opacity 0.55s ease, box-shadow 0.4s ease",
                  backfaceVisibility: "hidden",
                }}
                className={`speaker-card group absolute left-1/2 top-1/2 flex w-[256px] flex-col overflow-hidden rounded-xl border bg-[#0d4a4d] shadow-[0_26px_60px_rgba(4,24,26,0.42)] will-change-transform focus-visible:outline-[var(--accent)] sm:w-[292px] ${
                  isCenter
                    ? "border-[var(--accent)]/65 shadow-[0_30px_70px_rgba(4,24,26,0.52)]"
                    : "border-[#EADDC9]/18 hover:border-[var(--accent)]/55"
                }`}
              >
                {/* Clean Pure WHITE Portrait Background */}
                <div className="relative h-[292px] w-full overflow-hidden bg-white sm:h-[318px]">
                  <img
                    src={speaker.image}
                    alt={`${speaker.firstName} ${speaker.lastName}`}
                    draggable={false}
                    className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                      isCutout
                        ? "object-contain object-bottom px-2 pt-3"
                        : "object-cover object-[50%_18%]"
                    }`}
                  />
                </div>

                {/* Solid Teal Footer Plate (Dufour Collaborative Silhouette) */}
                <div className="relative flex min-h-[78px] flex-col items-center justify-center bg-[#106568] px-4 py-4 text-center sm:px-5 sm:py-4.5">
                  <h3 className="text-[19px] leading-tight tracking-tight text-[#F5EEE2] sm:text-[21px]">
                    <span className="font-light italic text-[#EADDC9]">
                      {speaker.firstName}
                    </span>{" "}
                    <span className="font-semibold">{speaker.lastName}</span>
                  </h3>

                  <div className="speaker-card-more w-full">
                    <div className="speaker-card-details flex flex-col items-center pt-1.5">
                      <p className="font-mono-meta text-[10px] font-semibold uppercase tracking-[0.15em] text-[#EADDC9]/85">
                        {speaker.role} · {speaker.organization}
                      </p>
                      <span className="mt-2.5 inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-3.5 py-1.5 font-mono-meta text-[10px] font-bold uppercase tracking-[0.14em] text-[#072F31] transition-colors group-hover:bg-[var(--accent-bright)]">
                        Show Bio
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Centered Navigation Bar — ← PREV   01 / 12   NEXT → */}
      <div className="relative z-40 mt-5 flex items-center justify-center gap-4 sm:mt-6 sm:gap-6">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous speaker"
          className="inline-flex h-11 items-center gap-2.5 rounded-md border border-[var(--accent)] bg-transparent px-4 font-mono-meta text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--fg-primary)] transition-all duration-200 hover:bg-[var(--accent)] hover:text-[#072F31]"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-sm bg-[var(--accent)] text-[#072F31]">
            <ArrowLeft className="h-3 w-3" />
          </span>
          Prev
        </button>

        <span className="min-w-[66px] text-center font-mono-meta text-[12px] font-semibold tracking-[0.14em] text-[var(--fg-primary)] tabular-nums">
          {String(activeIndex + 1).padStart(2, "0")}{" "}
          <span className="text-[var(--fg-muted)]">
            / {String(count).padStart(2, "0")}
          </span>
        </span>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next speaker"
          className="inline-flex h-11 items-center gap-2.5 rounded-md border border-[#EADDC9]/75 bg-[var(--accent)] px-4 font-mono-meta text-[11px] font-bold uppercase tracking-[0.16em] text-[#072F31] shadow-[var(--shadow-amber)] transition-all duration-200 hover:bg-[var(--accent-bright)]"
        >
          Next
          <span className="flex h-5 w-5 items-center justify-center rounded-sm bg-[#072F31]/16 text-[#072F31]">
            <ArrowRight className="h-3 w-3" />
          </span>
        </button>
      </div>

      {/* Right-Side Slide-Over Bio Modal Drawer */}
      <AnimatePresence>
        {activeModalSpeaker && modalSpeakerIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setModalSpeakerIndex(null)}
            className="fixed inset-0 z-[70] flex justify-end bg-[#041d1f]/75 backdrop-blur-sm"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${activeModalSpeaker.firstName} ${activeModalSpeaker.lastName} biography`}
              className="flex h-full w-full max-w-[540px] flex-col overflow-y-auto border-l border-[var(--border-strong)] bg-[var(--bg-primary)] p-7 text-[var(--fg-primary)] sm:p-10"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[var(--border-soft)] pb-5">
                <span className="font-mono-meta text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                  Past Speakers
                </span>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setModalSpeakerIndex(
                        (modalSpeakerIndex - 1 + count) % count
                      )
                    }
                    aria-label="Previous speaker"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <span className="font-mono-meta text-[11px] text-[var(--fg-muted)] tabular-nums">
                    {String(modalSpeakerIndex + 1).padStart(2, "0")} /{" "}
                    {String(count).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setModalSpeakerIndex((modalSpeakerIndex + 1) % count)
                    }
                    aria-label="Next speaker"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalSpeakerIndex(null)}
                    aria-label="Close speaker bio"
                    className="ml-2 inline-flex h-8 items-center gap-1 rounded-full bg-[var(--accent)] px-3.5 font-mono-meta text-[10px] font-semibold uppercase tracking-[0.14em] text-[#072F31] hover:bg-[var(--accent-bright)]"
                  >
                    Close
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="h-40 w-40 shrink-0 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-white">
                  <img
                    src={activeModalSpeaker.image}
                    alt={`${activeModalSpeaker.firstName} ${activeModalSpeaker.lastName}`}
                    className={`h-full w-full ${
                      activeModalSpeaker.image.includes("/speakers-cutout/")
                        ? "object-contain object-bottom px-2 pt-2"
                        : "object-cover object-[50%_18%]"
                    }`}
                  />
                </div>

                <div>
                  <h3 className="text-3xl leading-tight sm:text-4xl">
                    <span className="font-display font-light italic text-[1.15em]">
                      {activeModalSpeaker.firstName}
                    </span>{" "}
                    <span className="font-medium">
                      {activeModalSpeaker.lastName}
                    </span>
                  </h3>
                  <p className="mt-2 font-mono-meta text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                    {activeModalSpeaker.role}
                  </p>
                  <p className="mt-1 text-sm text-[var(--fg-muted)]">
                    {activeModalSpeaker.organization}
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-5 border-t border-[var(--border-soft)] pt-7">
                {activeModalSpeaker.bio.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-[15px] leading-[1.8] text-[var(--fg-primary)]/88"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

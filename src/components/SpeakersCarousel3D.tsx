"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { BlurReveal } from "./BlurReveal";

const SPEAKERS_DATA: [string, string, string, string, string][] = [
  [
    "Sundar",
    "Pichai",
    "CEO · Google & Alphabet",
    "/speakers-hd/sundar-pichai.jpg",
    "IIT Kharagpur alumnus who leads Google and its parent company, Alphabet.",
  ],
  [
    "Alakh",
    "Pandey",
    "Founder & CEO · PhysicsWallah",
    "/speakers-studio/alakh-pandey.jpg",
    "Teacher turned founder who built PhysicsWallah from a YouTube channel into an edtech company.",
  ],
  [
    "Ritesh",
    "Aggarwal",
    "Co-Founder & CEO · OYO",
    "/speakers-hd/ritesh-aggarwal.jpg",
    "Started young and built OYO into an international hospitality company.",
  ],
  [
    "Nitin",
    "Gadkari",
    "Minister · Road Transport & Highways",
    "/speakers-hd/nitin-gadkari.jpg",
    "Union Minister known for his focus on India’s highway expansion.",
  ],
  [
    "Smriti",
    "Irani",
    "Former Minister · Women & Child Development",
    "/speakers-hd/smriti-irani.jpg",
    "Former Union Minister who was an actor before entering public life.",
  ],
  [
    "Suresh",
    "Prabhu",
    "Former Minister · Ministry of Railways",
    "/speakers-hd/suresh-prabhu.jpg",
    "Chartered accountant and former Union Minister who has held several portfolios.",
  ],
  [
    "Arjun",
    "Malhotra",
    "Co-Founder · HCL",
    "/speakers-studio/arjun-malhotra.jpg",
    "IIT Kharagpur alumnus and one of the founding team of HCL.",
  ],
  [
    "Anupam",
    "Mittal",
    "Co-Founder · Shaadi.com",
    "/speakers-studio/anupam-mittal.jpg",
    "Entrepreneur and investor, also known as a judge on Shark Tank India.",
  ],
  [
    "Sean",
    "Sohn",
    "CEO · Krafton India",
    "/speakers-studio/sean-sohn.jpg",
    "Leads the India business of the game company Krafton.",
  ],
  [
    "Rajat",
    "Sharma",
    "Chairman · India TV",
    "/speakers-studio/rajat-sharma.jpg",
    "Journalist and broadcaster, known for the show Aap Ki Adalat.",
  ],
  [
    "Karthi Kumar",
    "Marshan",
    "Former CMO · Mastercard",
    "/speakers-cutout/kartik-marshan.png",
    "Marketing leader and former chief marketing officer.",
  ],
  [
    "Rajni",
    "Hasija",
    "Former Director · IRCTC",
    "/speakers-studio/rajni-hasija.jpg",
    "Former director at IRCTC.",
  ],
];

/**
 * Concave Spiral 3D Speaker Carousel (exact ges-speakers.html silhouette)
 * - Slowed calm editorial drift (0.14 cards/sec, pauses on hover/drag/modal)
 * - Rock-solid React Portal modal overlay (replaces fragile native <dialog>
 *   so clicking "Show bio" or the center card ALWAYS opens smoothly with zero scroll jump!)
 * - Spinning conic-gradient border + 5fr/6fr portrait & bio layout
 */
export function SpeakersCarousel3D() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const countRef = useRef<HTMLSpanElement>(null);

  const [autoPlay, setAutoPlay] = useState(true);
  const [mounted, setMounted] = useState(false);
  const autoRef = useRef(true);
  const [selected, setSelected] = useState<
    [string, string, string, string, string] | null
  >(null);
  const selectedRef = useRef<typeof selected>(null);

  const n = SPEAKERS_DATA.length;
  const stateRef = useRef({
    pos: 2,
    goal: null as number | null,
    drag: null as { x: number; pos: number } | null,
    moved: false,
    hover: false,
    last: 0,
    front: -1,
    R: 1200,
    step: 0.23,
    onScreen: true,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    autoRef.current = autoPlay;
  }, [autoPlay]);

  useEffect(() => {
    selectedRef.current = selected;
  }, [selected]);

  // Escape key closes bio modal
  useEffect(() => {
    if (!selected) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [selected]);

  useEffect(() => {
    const stage = stageRef.current;
    const root = rootRef.current;
    if (!stage || !root) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setAutoPlay(false);
      autoRef.current = false;
    }

    const st = stateRef.current;
    const wrap = (v: number) => (((v % n) + n * 1.5) % n) - n / 2;

    const updateSize = () => {
      st.R = Math.max(800, window.innerWidth * 0.85);
      st.step = (Math.min(270, window.innerWidth * 0.6) + 10) / st.R;
    };
    updateSize();
    window.addEventListener("resize", updateSize);

    const draw = () => {
      const now = Math.round(((st.pos % n) + n) % n) % n;
      cardRefs.current.forEach((c, i) => {
        if (!c) return;
        const o = wrap(i - st.pos);
        const d = Math.abs(o);
        const a = o * st.step;
        const seen = d < 5.5;
        c.style.visibility = seen ? "" : "hidden";
        if (!seen) return;
        // Center card sits at z = 0px so Chromium never swallows clicks on preserve-3d!
        c.style.transform = `translate3d(${Math.sin(a) * st.R}px, 0px, ${
          (1 - Math.cos(a)) * st.R
        }px) rotateY(${-a}rad)`;
        c.style.opacity = `${Math.min(1, 5.5 - d)}`;
        c.style.setProperty("--dim", `${Math.min(0.42, d * 0.11)}`);
      });
      if (now !== st.front) {
        st.front = now;
        cardRefs.current.forEach((c, i) => {
          if (c) c.classList.toggle("on", i === st.front);
        });
        if (countRef.current) {
          countRef.current.textContent = `${String(st.front + 1).padStart(
            2,
            "0"
          )} / ${n}`;
        }
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      st.onScreen = entry.isIntersecting;
    });
    io.observe(stage);

    let rafId = 0;
    const frame = (t: number) => {
      if (!st.onScreen) {
        st.last = t;
        rafId = requestAnimationFrame(frame);
        return;
      }
      const dt = st.last ? Math.min((t - st.last) / 1000, 0.05) : 0.016;
      st.last = t;

      if (st.goal !== null) {
        st.pos += (st.goal - st.pos) * (1 - Math.exp(-dt * 5));
        if (Math.abs(st.goal - st.pos) < 0.002) {
          st.pos = st.goal;
          st.goal = null;
        }
      } else if (
        autoRef.current &&
        !st.drag &&
        !st.hover &&
        !selectedRef.current
      ) {
        // Calm, luxurious drift speed (~7.1s per speaker instead of fast 2.5s!)
        st.pos += dt * 0.14;
      }
      draw();
      rafId = requestAnimationFrame(frame);
    };
    draw();
    rafId = requestAnimationFrame(frame);

    const onDown = (e: PointerEvent) => {
      // Never intercept button clicks inside cards!
      if ((e.target as HTMLElement).closest("button")) return;
      st.drag = { x: e.clientX, pos: st.pos };
      st.moved = false;
      st.goal = null;
    };
    const onMove = (e: PointerEvent) => {
      if (!st.drag) return;
      const dx = e.clientX - st.drag.x;
      if (Math.abs(dx) > 8) st.moved = true;
      if (st.moved) st.pos = st.drag.pos - dx / 320;
    };
    const onUp = () => {
      st.drag = null;
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") st.hover = true;
    };
    const onLeave = () => {
      st.hover = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (selectedRef.current) return;
      if (e.key === "ArrowLeft")
        st.goal = Math.round(st.goal ?? st.pos) - 1;
      if (e.key === "ArrowRight")
        st.goal = Math.round(st.goal ?? st.pos) + 1;
    };

    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointerenter", onEnter);
    stage.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    root.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", updateSize);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointerenter", onEnter);
      stage.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      root.removeEventListener("keydown", onKey);
    };
  }, [n]);

  const openBio = (item: [string, string, string, string, string]) => {
    stateRef.current.goal = null;
    setSelected(item);
  };

  const handleCardClick = (
    idx: number,
    item: [string, string, string, string, string]
  ) => {
    const st = stateRef.current;
    if (st.moved) return;
    if (idx !== st.front) {
      const wrap = (v: number) => (((v % n) + n * 1.5) % n) - n / 2;
      st.goal = st.pos + wrap(idx - st.pos);
      return;
    }
    openBio(item);
  };

  const nudge = (delta: number) => {
    const st = stateRef.current;
    st.goal = Math.round(st.goal ?? st.pos) + delta;
  };

  return (
    <section
      ref={rootRef}
      className="gk"
      id="speakers"
      aria-roledescription="carousel"
    >
      <BlurReveal as="h2">
        Past <em>Speakers</em>
      </BlurReveal>
      <p>
        Founders, global CEOs, and policy visionaries who have taken the stage
        at IIT Kharagpur. Hover to pause · Click any active speaker for bio.
      </p>

      <div ref={stageRef} className="gk-stage">
        {SPEAKERS_DATA.map((item, i) => {
          const [first, lastName, role, src] = item;
          const isCutout = src.includes("/speakers-cutout/");
          return (
            <article
              key={`${first}-${lastName}`}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="gk-card"
              onClick={() => handleCardClick(i, item)}
            >
              <img
                src={src}
                alt={`${first} ${lastName}`}
                draggable={false}
                className={isCutout ? "gk-cutout" : ""}
              />
              <div className="gk-cap">
                <h3>
                  <i>{first}</i> {lastName}
                </h3>
                <div className="gk-more">
                  <small>{role}</small>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openBio(item);
                    }}
                  >
                    Show bio
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="gk-nav">
        <button type="button" onClick={() => nudge(-1)}>
          ← Prev
        </button>
        <span ref={countRef} aria-live="polite" className="tabular-nums">
          03 / {n}
        </span>
        <button type="button" onClick={() => nudge(1)}>
          Next →
        </button>
        <button
          type="button"
          className="gk-play"
          onClick={() => setAutoPlay((v) => !v)}
        >
          {autoPlay ? "Pause" : "Play"}
        </button>
      </div>

      {/* Portal Bio Modal — guaranteed zero scroll jump & instant open/close */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={() => setSelected(null)}
                role="dialog"
                aria-modal="true"
                aria-label={`${selected[0]} ${selected[1]} biography`}
                className="fixed inset-0 z-[150] flex items-center justify-center bg-[#020b0d]/85 p-4 backdrop-blur-md"
              >
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 18, scale: 0.96 }}
                  transition={{ duration: 0.36, ease: [0.19, 1, 0.22, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="gk-modal-shell"
                >
                  <div className="gk-in">
                    <div className="gk-modal-photo">
                      <img
                        src={selected[3]}
                        alt={`${selected[0]} ${selected[1]}`}
                        className={
                          selected[3].includes("/speakers-cutout/")
                            ? "bg-white object-contain object-bottom px-4 pt-6"
                            : "object-cover object-top"
                        }
                      />
                    </div>
                    <div className="gk-text">
                      <h3>
                        {selected[0]} {selected[1]}
                      </h3>
                      <small>{selected[2]}</small>
                      <p>{selected[4]}</p>
                      <button
                        type="button"
                        onClick={() => setSelected(null)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#00ffa3] px-6 py-2.5 font-sans text-sm font-bold text-[#020b0d] transition-colors hover:bg-[#7dffd0]"
                      >
                        <X className="h-4 w-4" />
                        Close
                      </button>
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

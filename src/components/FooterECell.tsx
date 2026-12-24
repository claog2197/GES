"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SOCIAL_LINKS } from "@/data/ges-data";
import { BlurReveal } from "./BlurReveal";

import { useTheme } from "./ThemeProvider";

const N_LAYERS = 18;

/**
 * Exact implementation of user-supplied ges-footer.html
 * - Midnight Deep Teal (#0A1F21) + cursor spotlight (#106568) + Mint (#00FFA3)
 * - Fully theme-aware for Light Mode too
 * - Local /logos/ecell-logo.png, links, circular social icon buttons
 * - Frosted underline-only contact form with confirmation message
 * - 18-layer 3D extruded pointer-tilted "GES ’27" SVG wordmark
 */
export function FooterECell({
  topBg: _topBg,
}: {
  topBg?: "alt" | "primary";
}) {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const rootRef = useRef<HTMLElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const root = rootRef.current;
    const word = wordRef.current;
    if (!root || !word) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let tx = 0,
      ty = 0,
      x = 0,
      y = 0,
      raf = 0;

    const run = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      word.style.transform = `rotateX(${14 - y * 12}deg) rotateY(${x * 16}deg)`;
      raf =
        Math.abs(tx - x) + Math.abs(ty - y) > 0.001
          ? requestAnimationFrame(run)
          : 0;
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };

    const onMove = (e: PointerEvent) => {
      const b = root.getBoundingClientRect();
      tx = (e.clientX - b.left) / b.width - 0.5;
      ty = (e.clientY - b.top) / b.height - 0.5;
      root.style.setProperty("--mx", `${e.clientX - b.left}px`);
      root.style.setProperty("--my", `${e.clientY - b.top}px`);
      wake();
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
      wake();
    };

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(
      `Thanks ${name || "there"} — your message has been recorded for the GES ’27 team.`
    );
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <footer ref={rootRef} className="gf">
      <div className="gf-in">
        <div className="gf-grid">
          <div>
            <img
              className="gf-logo"
              src="/logos/ecell-logo.png"
              alt="Entrepreneurship Cell, IIT Kharagpur"
            />
            <BlurReveal as="h2">Reach out to us</BlurReveal>
            <p>
              Get to know about entrepreneurship and recent happenings in the
              startup world. Stay updated with Global Entrepreneurship Summit
              ’27, 12th – 14th February 2027 at IIT Kharagpur.
            </p>

            <div className="gf-links">
              <ul>
                <li>
                  <Link href="/#about">About us</Link>
                </li>
                <li>
                  <Link href="/#why-ges">Why attend</Link>
                </li>
                <li>
                  <Link href="/#competitions">Competitions</Link>
                </li>
                <li>
                  <Link href="/#events">Events</Link>
                </li>
                <li>
                  <Link href="/#speakers">Speakers</Link>
                </li>
                <li>
                  <Link href="/sponsors">Sponsors</Link>
                </li>
              </ul>

              <ul>
                <li>
                  <Link href="/contact">
                    <svg viewBox="0 0 24 24">
                      <path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4c0 1-1 2-2 2A16 16 0 0 1 3 6c0-1 1-2 2-2z" />
                    </svg>
                    Contact us
                  </Link>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg viewBox="0 0 24 24">
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <path d="M17.5 6.5h.01" />
                    </svg>
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M5 10v10M5 5h.01M11 20V10m0 4a4 4 0 0 1 8 0v6" />
                    </svg>
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M17 3h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V7h3z" />
                    </svg>
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="m4 4 12 16h4L8 4zM4 20l7-7M20 4l-7 7" />
                    </svg>
                    X / Twitter
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <input
              name="name"
              placeholder="Your name"
              aria-label="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              name="email"
              type="email"
              placeholder="Your email"
              aria-label="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <textarea
              name="message"
              rows={4}
              placeholder="Your message"
              aria-label="Your message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
            <button type="submit">Submit</button>
            <output>{status}</output>
          </form>
        </div>

        {/* 18-Layer 3D Extruded "GES ’27" Wordmark */}
        <div className="gf-stage">
          <div ref={wordRef} className="gf-word" role="img" aria-label="GES ’27">
            {Array.from({ length: N_LAYERS }, (_, i) => {
              const front = i === N_LAYERS - 1;
              const t = i / N_LAYERS;
              const fill = front
                ? "url(#gfg)"
                : isLight
                  ? `rgb(${Math.round(145 - 65 * t)},${Math.round(198 - 80 * t)},${Math.round(182 - 74 * t)})`
                  : `rgb(${Math.round(8 + 6 * t)},${Math.round(36 + 60 * t)},${Math.round(38 + 62 * t)})`;
              return (
                <svg
                  key={i}
                  viewBox="0 0 1000 230"
                  aria-hidden="true"
                  style={{ transform: `translateZ(${(i - N_LAYERS) * 2.4}px)` }}
                >
                  {front && (
                    <defs>
                      <linearGradient id="gfg" x1="0" y1="0" x2="0" y2="1">
                        {isLight ? (
                          <>
                            <stop offset="0" stopColor="#106568" />
                            <stop offset="0.55" stopColor="#0A1F21" />
                            <stop offset="1" stopColor="#008F5B" />
                          </>
                        ) : (
                          <>
                            <stop offset="0" stopColor="#E6FFF6" />
                            <stop offset="0.45" stopColor="#00FFA3" />
                            <stop offset="1" stopColor="#106568" />
                          </>
                        )}
                      </linearGradient>
                    </defs>
                  )}
                  <text
                    x="0"
                    y="205"
                    textLength="1000"
                    lengthAdjust="spacingAndGlyphs"
                    fill={fill}
                  >
                    GES ’27
                  </text>
                </svg>
              );
            })}
          </div>
        </div>

        <div className="gf-base">
          © 2027 GES · Entrepreneurship Cell, IIT Kharagpur
        </div>
      </div>
    </footer>
  );
}

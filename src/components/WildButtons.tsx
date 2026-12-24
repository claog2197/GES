"use client";

import { useEffect, useRef, useState } from "react";
import { REGISTER_URL } from "@/data/ges-data";

/**
 * Tear-off Ticket CTA ("Grab your pass | ’27") from GES ’27 wild buttons.html
 * - Matches Deep Ocean Teal / Electric Cyan-Mint theme (Dark & Light Mode)
 * - Perforated stub tilts cleanly on hover & focus
 */
export function GrabPassTicketButton({
  label = "Grab your pass",
  stub = "’27",
  href = REGISTER_URL,
  className = "",
}: {
  label?: string;
  stub?: string;
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`wb-ticket ${className}`}
    >
      <span className="wb-ticket-main">{label}</span>
      <span className="wb-ticket-stub" aria-hidden="true">
        {stub}
      </span>
    </a>
  );
}

/**
 * Tactile Press-and-Hold CTA ("Hold to register" → "Keep holding" → "You’re in!")
 * from GES ’27 wild buttons.html
 * - Supports mouse, touch (iPhone/Android), and keyboard (Space/Enter)
 * - Opens REGISTER_URL smoothly after holding 1.35s
 */
export function HoldRegisterButton({
  href = REGISTER_URL,
  className = "",
}: {
  href?: string;
  className?: string;
}) {
  const [holding, setHolding] = useState(false);
  const [done, setDone] = useState(false);
  const timerRef = useRef<number | null>(null);

  const label = done
    ? "You’re in!"
    : holding
      ? "Keep holding…"
      : "Hold to register";

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => () => clearTimer(), []);

  const startHold = () => {
    if (timerRef.current !== null) return;
    setDone(false);
    setHolding(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setDone(true);
      // Avoid passing "noopener" to window.open() so we can accurately detect
      // popup blockers (with "noopener" browsers always return null!).
      const win = window.open(href, "_blank");
      if (win) {
        try {
          win.opener = null;
        } catch {
          // ignore cross-origin opener guard errors
        }
      } else {
        // Fallback when popup blockers stop async setTimeout window.open()
        window.location.assign(href);
      }
      window.setTimeout(() => {
        setDone(false);
        setHolding(false);
      }, 1100);
    }, 1350);
  };

  const stopHold = () => {
    if (done) return;
    clearTimer();
    setHolding(false);
  };

  return (
    <button
      type="button"
      className={`wb-hold ${holding ? "is-hold" : ""} ${done ? "is-done" : ""} ${className}`}
      onPointerDown={startHold}
      onPointerUp={stopHold}
      onPointerLeave={stopHold}
      onPointerCancel={stopHold}
      onBlur={stopHold}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) {
          e.preventDefault();
          startHold();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === " " || e.key === "Enter") {
          stopHold();
        }
      }}
      onContextMenu={(e) => e.preventDefault()}
    >
      <span className="wb-hold-fill" aria-hidden="true" />
      <span className="wb-hold-label" aria-live="polite">
        {label}
      </span>
    </button>
  );
}

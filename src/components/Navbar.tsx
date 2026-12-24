"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { REGISTER_URL } from "@/data/ges-data";
import { GesLogo } from "./GesLogo";
import { useTheme } from "./ThemeProvider";
import { useSectionTransition } from "./SectionTransitionProvider";

const NAV_ITEMS = [
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Stats", href: "/#stats", sectionId: "stats" },
  { label: "Why Attend", href: "/#why-ges", sectionId: "why-ges" },
  { label: "Competitions", href: "/#competitions", sectionId: "competitions" },
  { label: "Speakers", href: "/#speakers", sectionId: "speakers" },
  { label: "Events", href: "/#events", sectionId: "events" },
  { label: "Sponsors", href: "/sponsors", sectionId: "" },
  { label: "Contact", href: "/contact", sectionId: "" },
];

/**
 * Scrolltide Glass Tabs inspired Navbar (#c-glass-tabs)
 * - Liquid refractive glass lens indicator glides with spring physics
 * - Tracks active section on scroll via IntersectionObserver
 * - Triggers Monument diagonal shutter transition when switching sections
 * - Smoothly hides on scroll down, reappears on scroll up
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [lensStyle, setLensStyle] = useState({ left: 5, width: 72, opacity: 0 });
  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastYRef = useRef(0);
  const { theme, toggleTheme } = useTheme();
  const { navigateToSection } = useSectionTransition();

  const targetIdx = hoveredIdx !== null ? hoveredIdx : activeIdx;

  // Measure target tab to glide liquid glass lens smoothly
  useEffect(() => {
    const updateLens = () => {
      const btn = itemRefs.current[targetIdx];
      const nav = navRef.current;
      if (!btn || !nav) return;
      const nb = nav.getBoundingClientRect();
      const bb = btn.getBoundingClientRect();
      setLensStyle({
        left: bb.left - nb.left,
        width: bb.width,
        opacity: 1,
      });
    };
    updateLens();
    window.addEventListener("resize", updateLens);
    return () => window.removeEventListener("resize", updateLens);
  }, [targetIdx]);

  // 3-Phase Smart Navbar Visibility:
  // 1) Top landing sphere (y < 140): hidden so the giant 65vh Globe owns the screen!
  // 2) Initial scroll reveal (140 <= y <= 520): glides smoothly into view!
  // 3) Deep scroll (y > 520): hides on scroll down, reappears on scroll up!
  useEffect(() => {
    lastYRef.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 140);

      if (y < 140) {
        setHidden(true);
      } else if (y <= 520) {
        setHidden(false);
      } else if (y > lastYRef.current + 6) {
        setHidden(true);
      } else if (y < lastYRef.current - 6) {
        setHidden(false);
      }
      lastYRef.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track visible section to glide active glass tab automatically
  useEffect(() => {
    const sectionItems = NAV_ITEMS.map((item, idx) => ({
      id: item.sectionId,
      idx,
    })).filter((x) => x.id);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const found = sectionItems.find((s) => s.id === entry.target.id);
            if (found) setActiveIdx(found.idx);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.05 }
    );

    sectionItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (
    idx: number,
    href: string,
    label: string
  ) => {
    setActiveIdx(idx);
    setMobileOpen(false);
    navigateToSection(href, label);
  };

  return (
    <>
      <header
        style={{
          backgroundColor: scrolled ? "var(--navbar-bg)" : "transparent",
          transform:
            hidden && !mobileOpen ? "translateY(-115%)" : "translateY(0)",
        }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-350 ease-out will-change-transform ${
          scrolled
            ? "border-b border-[#00ffa3]/15 py-2.5 backdrop-blur-xl shadow-[0_12px_32px_rgba(0,0,0,0.35)]"
            : "py-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-8 lg:px-10">
          <Link
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateToSection("/", "GES ’27");
            }}
            className="shrink-0 focus-visible:outline-none"
          >
            <GesLogo />
          </Link>

          {/* Scrolltide Glass Tabs Floating Bar */}
          <nav
            ref={navRef}
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredIdx(null)}
            className="glass-tabs-shell hidden xl:flex"
          >
            {/* Spring Liquid Glass Lens Indicator */}
            <motion.div
              aria-hidden="true"
              className="glass-tabs-lens"
              animate={{
                x: lensStyle.left,
                width: lensStyle.width,
                opacity: lensStyle.opacity,
              }}
              transition={{
                type: "spring",
                stiffness: 420,
                damping: 30,
                mass: 0.72,
              }}
            />

            {NAV_ITEMS.map((item, idx) => {
              const isActive = idx === targetIdx;
              return (
                <button
                  key={item.href}
                  type="button"
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  onBlur={() => setHoveredIdx(null)}
                  onClick={() => handleNavClick(idx, item.href, item.label)}
                  className={`relative z-10 cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold tracking-tight transition-colors duration-200 ${
                    isActive
                      ? "text-[var(--nav-active-ink)] drop-shadow-[0_0_10px_rgba(0,255,163,0.3)]"
                      : "text-[var(--nav-inactive-ink)] hover:text-[var(--fg-primary)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            {/* Tactile Pill Theme Switch (itsasidejob-inspired) with Ink-Wipe Click Origin */}
            <button
              type="button"
              onClick={(e) => toggleTheme(e)}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="theme-pill-toggle"
              data-theme-state={theme}
            >
              <span className="theme-pill-thumb">
                {theme === "dark" ? (
                  <Moon className="h-3.5 w-3.5" />
                ) : (
                  <Sun className="h-3.5 w-3.5" />
                )}
              </span>
              <Sun className="theme-pill-icon theme-pill-sun h-3.5 w-3.5" />
              <Moon className="theme-pill-icon theme-pill-moon h-3.5 w-3.5" />
            </button>

            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center justify-center rounded-full bg-[#00ffa3] px-5 py-2.5 text-[12.5px] font-bold tracking-tight text-[#020b0d] shadow-[0_10px_28px_-8px_rgba(0,255,163,0.55)] transition-all duration-250 hover:-translate-y-0.5 hover:bg-[#7dffd0] sm:inline-flex"
            >
              Register
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/80 text-[var(--fg-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] xl:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[60] bg-[#020b0d]/80 backdrop-blur-md xl:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-[min(86vw,360px)] flex-col border-l border-[#00ffa3]/25 bg-[#0a1f21] p-6 text-[#e6f2ee]"
            >
              <div className="flex items-center justify-between border-b border-[#106568]/60 pb-5">
                <GesLogo compact />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#00ffa3]/35 text-[#e6f2ee] hover:border-[#00ffa3] hover:text-[#00ffa3]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-1">
                {NAV_ITEMS.map((item, idx) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => handleNavClick(idx, item.href, item.label)}
                    className="flex items-center justify-between rounded-xl px-3 py-3 text-left text-lg font-semibold text-[#e6f2ee]/90 transition-colors hover:bg-[#106568]/45 hover:text-[#00ffa3]"
                  >
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>

              <div className="mt-auto border-t border-[#106568]/60 pt-6">
                <a
                  href={REGISTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center rounded-full bg-[#00ffa3] px-6 py-3.5 text-sm font-bold text-[#020b0d] transition-colors hover:bg-[#7dffd0]"
                >
                  Register Now
                </a>
                <p className="mt-4 text-center font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#93ada8]">
                  12th – 14th Feb 2027 · IIT Kharagpur
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

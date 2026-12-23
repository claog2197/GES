"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { REGISTER_URL } from "@/data/ges-data";
import { GesLogo } from "./GesLogo";
import { useTheme } from "./ThemeProvider";

const NAV_ITEMS = [
  { label: "About", href: "/#about" },
  { label: "Why Attend", href: "/#why-ges" },
  { label: "Competitions", href: "/#competitions" },
  { label: "Speakers", href: "/#speakers" },
  { label: "Events", href: "/#events" },
  { label: "Sponsors", href: "/sponsors" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastYRef = useRef(0);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    lastYRef.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);

      // Hide smoothly when scrolling down, reappear cleanly on scroll up or near top
      if (y > 120 && y > lastYRef.current + 6) {
        setHidden(true);
      } else if (y < lastYRef.current - 6 || y <= 80) {
        setHidden(false);
      }
      lastYRef.current = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        style={{
          backgroundColor: "var(--navbar-bg)",
          transform: hidden && !mobileOpen ? "translateY(-110%)" : "translateY(0)",
        }}
        className={`fixed inset-x-0 top-0 z-50 backdrop-blur-lg transition-all duration-300 ease-out will-change-transform ${
          scrolled
            ? "border-b border-[var(--border-soft)] py-2.5 shadow-[0_8px_28px_rgba(4,24,26,0.2)]"
            : "border-b border-[var(--border-soft)]/50 py-3.5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-10">
          <Link href="/" className="focus-visible:outline-none">
            <GesLogo />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 rounded-full border border-[var(--border-soft)] bg-[var(--bg-deep)]/65 px-2 py-1.5 backdrop-blur-md lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-1.5 text-[12.5px] font-semibold tracking-tight text-[var(--fg-primary)]/85 transition-colors duration-200 hover:bg-[var(--accent)]/18 hover:text-[var(--fg-primary)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-deep)]/70 text-[var(--fg-primary)] transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden items-center gap-1.5 rounded-full bg-[var(--accent)] px-5 py-2.5 text-[12.5px] font-bold tracking-tight text-[var(--accent-ink)] shadow-[var(--shadow-amber)] transition-all duration-250 hover:-translate-y-0.5 hover:bg-[var(--accent-bright)] sm:inline-flex"
            >
              Register
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-deep)]/70 text-[var(--fg-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] lg:hidden"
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
            className="fixed inset-0 z-[60] bg-[#041d1f]/70 backdrop-blur-md lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-[min(86vw,360px)] flex-col border-l border-[var(--border-soft)] bg-[var(--bg-primary)] p-6 text-[var(--fg-primary)]"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-soft)] pb-5">
                <GesLogo compact />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--fg-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-3 text-lg font-semibold text-[var(--fg-primary)]/90 transition-colors hover:bg-[var(--accent)]/12 hover:text-[var(--accent)]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-50" />
                  </Link>
                ))}
              </nav>

              <div className="mt-auto border-t border-[var(--border-soft)] pt-6">
                <a
                  href={REGISTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-bold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-bright)]"
                >
                  Register Now
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <p className="mt-4 text-center font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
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

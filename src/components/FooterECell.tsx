"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Instagram,
  Linkedin,
  Facebook,
  Phone,
  CheckCircle2,
  Globe,
} from "lucide-react";
import { SOCIAL_LINKS } from "@/data/ges-data";

export function FooterECell({
  topBg = "alt",
}: {
  topBg?: "alt" | "primary";
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div
      className="pt-4"
      style={{
        backgroundColor:
          topBg === "primary" ? "var(--bg-primary)" : "var(--bg-alt)",
      }}
    >
      <footer className="footer-spotlight relative overflow-hidden rounded-t-[28px] border-t border-[#EADDC9]/16 px-6 pb-10 pt-20 text-[#EADDC9] sm:px-10 sm:pt-24 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
            {/* LEFT COLUMN */}
            <div className="lg:col-span-6">
              <div className="mb-6 flex items-center gap-3">
                <img
                  src="/logos/ecell-logo.png"
                  alt="Entrepreneurship Cell IIT Kharagpur"
                  className="h-10 w-auto object-contain brightness-100"
                />
              </div>

              <h2 className="text-[clamp(1.9rem,3.2vw,2.6rem)] font-semibold tracking-tight text-[#F5EEE2]">
                Reach out to Us
              </h2>
              <p className="mt-3 max-w-md text-[15px] leading-[1.7] text-[#EADDC9]/78">
                Get to know about Entrepreneurship and recent happenings in the
                Startup world. Stay updated with Global Entrepreneurship Summit
                &apos;27 (12th – 14th Feb 2027) at IIT Kharagpur.
              </p>

              <div className="mt-9 grid grid-cols-2 gap-8 sm:max-w-md">
                <ul className="space-y-3 text-[15px] font-medium text-[#F5EEE2]">
                  <li>
                    <Link
                      href="/#about"
                      className="transition-colors hover:text-[#E6924D]"
                    >
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#why-ges"
                      className="transition-colors hover:text-[#E6924D]"
                    >
                      Why Attend
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#competitions"
                      className="transition-colors hover:text-[#E6924D]"
                    >
                      Competitions
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#events"
                      className="transition-colors hover:text-[#E6924D]"
                    >
                      Events
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#speakers"
                      className="transition-colors hover:text-[#E6924D]"
                    >
                      Speakers
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/sponsors"
                      className="transition-colors hover:text-[#E6924D]"
                    >
                      Sponsors
                    </Link>
                  </li>
                </ul>

                <ul className="space-y-3 text-[15px] font-medium text-[#F5EEE2]">
                  <li>
                    <Link
                      href="/contact"
                      className="group inline-flex items-center gap-3 transition-colors hover:text-[#E6924D]"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F5EEE2] text-[#072F31] transition-colors group-hover:bg-[#D97E36]">
                        <Phone className="h-3.5 w-3.5" />
                      </span>
                      Contact Us
                    </Link>
                  </li>
                  <li>
                    <a
                      href={SOCIAL_LINKS.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 transition-colors hover:text-[#E6924D]"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F5EEE2] text-[#072F31] transition-colors group-hover:bg-[#D97E36]">
                        <Instagram className="h-3.5 w-3.5" />
                      </span>
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a
                      href={SOCIAL_LINKS.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 transition-colors hover:text-[#E6924D]"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F5EEE2] text-[#072F31] transition-colors group-hover:bg-[#D97E36]">
                        <Linkedin className="h-3.5 w-3.5" />
                      </span>
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      href={SOCIAL_LINKS.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 transition-colors hover:text-[#E6924D]"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F5EEE2] text-[#072F31] transition-colors group-hover:bg-[#D97E36]">
                        <Facebook className="h-3.5 w-3.5" />
                      </span>
                      Facebook
                    </a>
                  </li>
                  <li>
                    <a
                      href={SOCIAL_LINKS.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 transition-colors hover:text-[#E6924D]"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F5EEE2] text-[#072F31] transition-colors group-hover:bg-[#D97E36]">
                        <Globe className="h-3.5 w-3.5" />
                      </span>
                      X / Twitter
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* RIGHT COLUMN: Minimalist Underline-Only Form */}
            <div className="lg:col-span-6 lg:pl-10">
              {submitted ? (
                <div className="flex h-full min-h-[260px] flex-col items-start justify-center rounded-2xl border border-[#EADDC9]/25 bg-[#0B4649]/70 p-8">
                  <CheckCircle2 className="h-10 w-10 text-[#E6924D]" />
                  <h3 className="mt-4 font-display text-3xl text-[#F5EEE2]">
                    Message received.
                  </h3>
                  <p className="mt-2 text-sm text-[#EADDC9]/80">
                    Thank you for reaching out to Entrepreneurship Cell, IIT
                    Kharagpur. Our GES &apos;27 team will connect with you
                    shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-full border border-[#EADDC9]/35 px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5EEE2] hover:border-[#D97E36] hover:text-[#E6924D]"
                  >
                    Send another note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div>
                    <label htmlFor="footer-name" className="sr-only">
                      Your Name
                    </label>
                    <input
                      id="footer-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name"
                      required
                      className="w-full border-b border-[#EADDC9]/45 bg-transparent pb-3 text-[15px] text-[#F5EEE2] placeholder:text-[#EADDC9]/55 transition-colors focus:border-[#D97E36] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="footer-email" className="sr-only">
                      Your Email
                    </label>
                    <input
                      id="footer-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email"
                      required
                      className="w-full border-b border-[#EADDC9]/45 bg-transparent pb-3 text-[15px] text-[#F5EEE2] placeholder:text-[#EADDC9]/55 transition-colors focus:border-[#D97E36] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="footer-message" className="sr-only">
                      Your Message
                    </label>
                    <textarea
                      id="footer-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Your Message"
                      className="w-full resize-none border-b border-[#EADDC9]/45 bg-transparent pb-3 text-[15px] text-[#F5EEE2] placeholder:text-[#EADDC9]/55 transition-colors focus:border-[#D97E36] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="h-12 w-full rounded-full bg-[#D97E36] text-sm font-semibold text-[#072F31] shadow-[var(--shadow-amber)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E6924D]"
                  >
                    Submit
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="mt-16 flex flex-col items-center">
            <div className="h-px w-full max-w-md bg-[#EADDC9]/25" />
            <p className="py-4 text-center font-mono-meta text-xs tracking-[0.14em] text-[#EADDC9]/75">
              © 2027 GES · Entrepreneurship Cell, IIT Kharagpur
            </p>
            <div className="h-px w-44 bg-[#EADDC9]/25" />
          </div>
        </div>
      </footer>
    </div>
  );
}

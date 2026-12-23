"use client";

import { useEffect, useRef } from "react";

/**
 * Hosts the exact user-supplied ges27-3d-hero.html inside a seamless
 * scroll-synced sticky viewport iframe so every single visual detail renders
 * bit-for-bit identically:
 * - Full 4096×2048 WebGL 3D Earth shader with coastlines, 15° grid & cyan rim
 * - Three.js r128 orbiting GES '27 rocket launch vehicle, engine flames,
 *   trailing golden ₹ coins & green ₹ banknotes, 5 floating coins, 3 waving notes
 * - Interactive drag-to-spin globe, IIT Kharagpur pulsing pin & great-circle arcs
 * - Warp parallax starfield + shooting star
 * - 3D-extruded frosted-glass cards (12–14 February 2027, IIT Kharagpur, 20th edition)
 * - Scroll-driven tilted screen expansion & "Three days at IIT Kharagpur" end card
 */
export function HeroGlobe3D() {
  const trackRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const iframe = iframeRef.current;
    if (!track || !iframe) return;

    let rafId = 0;
    let lastTarget = -1;

    const sendProgress = () => {
      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const denom = Math.max(rect.height - vh, 1);
      const target = Math.min(1, Math.max(0, -rect.top / denom / 0.8));

      if (Math.abs(target - lastTarget) > 0.0005) {
        lastTarget = target;
        iframe.contentWindow?.postMessage(
          { type: "ges-hero-scroll", target },
          "*"
        );
      }
      rafId = requestAnimationFrame(sendProgress);
    };

    const onLoad = () => {
      lastTarget = -1;
      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const target = Math.min(
        1,
        Math.max(0, -rect.top / Math.max(rect.height - vh, 1) / 0.8)
      );
      iframe.contentWindow?.postMessage(
        { type: "ges-hero-scroll", target },
        "*"
      );
    };

    iframe.addEventListener("load", onLoad);
    rafId = requestAnimationFrame(sendProgress);

    return () => {
      cancelAnimationFrame(rafId);
      iframe.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <section
      ref={trackRef}
      aria-label="Global Entrepreneurship Summit 2027 3D Hero"
      className="relative h-[320vh] w-full bg-[#10151a]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#10151a]">
        <iframe
          ref={iframeRef}
          src="/hero-exact.html?embed=1"
          title="Global Entrepreneurship Summit ’27 3D Hero"
          scrolling="no"
          allow="accelerometer; gyroscope"
          className="h-full w-full border-0 bg-[#10151a]"
          style={{ display: "block" }}
        />
      </div>
    </section>
  );
}

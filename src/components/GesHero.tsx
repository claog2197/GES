"use client";

import { useEffect, useMemo, useRef } from "react";
import Globe from "./Globe";
import OrbitingRocketOverlay from "./OrbitingRocketOverlay";
import { GrabPassTicketButton } from "./WildButtons";
import { useTheme } from "./ThemeProvider";
import { useSectionTransition } from "./SectionTransitionProvider";

const STATS = [
  ["25K+", "Footfall"],
  ["80+", "Speakers"],
  ["2.87 Cr", "MAS invested"],
];

/**
 * Epic Space Warp Hero (v2 — Larger 65% Globe + Zero-Clip Rocket + Rise on Scroll):
 * - Globe fills ~64–68% of the screen at landing (y = 0) with deep warp starfield
 * - No Saturn ring — only the rocket's delicate defined orbital trajectory
 * - 3D "GES ’27" rocket flies cleanly OUTSIDE the Earth (occlusion mask R=0.445*S,
 *   orbit rx=rz=0.62*S) spitting a wide, softly fading billowing trail of ₹ coins & notes
 * - On scroll down: Globe smoothly glides UP & RIGHT while headline + stats + CTAs appear LEFT!
 */
export default function GesHero() {
  const trackRef = useRef<HTMLElement>(null);
  const starCanvasRef = useRef<HTMLCanvasElement>(null);
  const topTitleRef = useRef<HTMLHeadingElement>(null);
  const globeClusterRef = useRef<HTMLDivElement>(null);
  const globeBoxRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const badgeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollProgressRef = useRef(0);

  const { theme } = useTheme();
  const { navigateToSection } = useSectionTransition();
  const isLight = theme === "light";

  const dotsConfig = useMemo(
    () => ({
      color: isLight ? "#0b7b56" : "#00ffa3",
      size: 5,
      density: 8,
      allDots: false,
    }),
    [isLight]
  );

  const markerConfig = useMemo(
    () => ({
      markers: [{ lat: 22.32, lng: 87.31 }],
      color: "#ffffff",
      size: 76,
    }),
    []
  );

  useEffect(() => {
    const canvas = starCanvasRef.current;
    const track = trackRef.current;
    const cluster = globeClusterRef.current;
    const topTitle = topTitleRef.current;
    const copy = copyRef.current;
    const aura = auraRef.current;
    const hint = scrollHintRef.current;
    if (!canvas || !track || !cluster || !topTitle || !copy || !aura || !hint)
      return;

    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const stars = Array.from({ length: 220 }, () => [
      Math.random() * 2 - 1,
      Math.random() * 2 - 1,
      0.08 + Math.random() * 0.92,
    ]);

    let mx = 0;
    let my = 0;
    let p = 0;
    let prev = 0;
    let time = 0;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 1;
      const h = canvas.clientHeight || 1;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const smoothstep = (a: number, b: number, x: number) => {
      const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
      return k * k * (3 - 2 * k);
    };

    const tick = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const desktop = vw >= 960;

      const rect = track.getBoundingClientRect();
      const denom = Math.max(1, track.offsetHeight - vh);
      const goal = Math.min(1, Math.max(0, -rect.top / denom / 0.72));
      p = reduced ? goal : p + (goal - p) * 0.09;
      scrollProgressRef.current = p;
      const e = p * p * (3 - 2 * p);
      const v = Math.abs(p - prev);
      prev = p;
      if (!reduced) time += 0.012;

      if (ctx) {
        const w = canvas.clientWidth || 1;
        const h = canvas.clientHeight || 1;
        ctx.clearRect(0, 0, w, h);

        for (const q of stars) {
          if (!reduced) q[2] -= 0.0009 + v * 0.55;
          if (q[2] <= 0.05) q[2] += 0.95;
          const k = 0.35 / q[2];
          const X = w / 2 + q[0] * w * k - mx * 38 * k;
          const Y = h / 2 + q[1] * h * k - my * 38 * k;
          const alpha = Math.min(isLight ? 0.42 : 0.85, (1 - q[2]) * 0.85);
          ctx.strokeStyle = isLight
            ? `rgba(16, 101, 104, ${alpha})`
            : `rgba(218, 252, 240, ${alpha})`;
          ctx.lineWidth = Math.min(2.1, k);
          ctx.beginPath();
          ctx.moveTo(X, Y);
          ctx.lineTo(X + (X - w / 2) * v * 6 + 1, Y + (Y - h / 2) * v * 6);
          ctx.stroke();
        }

        const u = (time * 0.2) % 1;
        if (!reduced && !isLight && u < 0.28) {
          const sx = w * (0.08 + u * 2.2);
          const sy = h * (0.1 + u * 0.62);
          const g = ctx.createLinearGradient(sx - 120, sy - 38, sx, sy);
          g.addColorStop(0, "rgba(0,255,163,0)");
          g.addColorStop(1, "rgba(255,255,255,0.95)");
          ctx.strokeStyle = g;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(sx - 120, sy - 38);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        }
      }

      // Top title recedes cleanly upward into space before the navbar appears
      const titleFade = Math.max(0, 1 - e * 2.8);
      topTitle.style.opacity = String(titleFade);
      topTitle.style.transform = `translate3d(0, ${-e * 125}px, 0) scale(${
        1 - e * 0.16
      })`;

      // LARGE 65vh Globe at landing -> glides UP & RIGHT as you scroll down!
      const shiftX = desktop ? e * Math.min(vw * 0.25, 355) : 0;
      const startY = desktop ? 52 : 34;
      const shiftY = desktop ? startY - e * 105 : startY - e * 175;
      const scale = desktop ? 1.0 - e * 0.22 : 0.88 - e * 0.16;

      cluster.style.transform = `translate3d(calc(-50% + ${
        shiftX + mx * 12
      }px), calc(-50% + ${shiftY + my * 10}px), 0) scale(${scale})`;

      aura.style.transform = `translate3d(calc(-50% + ${shiftX}px), calc(-50% + ${shiftY}px), 0) scale(${
        1.48 - e * 0.5
      })`;
      aura.style.opacity = String(0.95 - e * 0.22);

      // Widely spread-out 3D floating badges glide outward on scroll
      const spreadDirs = [
        [-1, -0.2],
        [1, -0.3],
        [1, 0.3],
      ];
      badgeRefs.current.forEach((b, i) => {
        if (!b) return;
        const [dx, dy] = spreadDirs[i];
        b.style.opacity = String(Math.max(0, 1 - e * 1.7));
        b.style.transform = `translate3d(${dx * e * 220 + mx * (20 + i * 6)}px, ${
          dy * e * 120 + my * (14 + i * 4)
        }px, 0)`;
        b.style.pointerEvents = e < 0.5 ? "auto" : "none";
      });

      // Left panel rises smoothly into view as Globe moves UP & RIGHT
      const rev = smoothstep(0.22, 0.78, p);
      copy.style.opacity = String(rev);
      copy.style.transform = `translate3d(${(1 - rev) * -28}px, ${
        (1 - rev) * 32
      }px, 0)`;
      copy.style.filter = rev > 0.98 ? "none" : `blur(${(1 - rev) * 10}px)`;
      copy.style.pointerEvents = rev > 0.48 ? "auto" : "none";

      hint.style.opacity = String(Math.max(0, 1 - p * 4));

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, [isLight]);

  return (
    <section ref={trackRef} id="hero" className="gh-cine-track">
      <div className="gh-cine-stage">
        <canvas
          ref={starCanvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        />

        <div ref={auraRef} aria-hidden="true" className="gh-cine-aura" />

        <h1 ref={topTitleRef} className="gh-top-title">
          Global Entrepreneurship
          <br />
          <em>Summit ’27</em>
        </h1>

        {/* Giant 65vh Globe -> Glides UP & RIGHT on scroll */}
        <div ref={globeClusterRef} className="gh-cine-cluster gh-cluster-lg">
          <div ref={globeBoxRef} className="gh-cine-globe">
            <Globe
              scale={9.2}
              speed={1.7}
              stopOnHover={false}
              fill="dots"
              oceanColor={isLight ? "#c6e2d9" : "#061b1d"}
              outlineColor={isLight ? "#0b7b56" : "#00ffa3"}
              graticuleColor={isLight ? "#8cbab0" : "#154145"}
              initialLatitude={21}
              initialLongitude={-84}
              dots={dotsConfig}
              markerConfig={markerConfig}
            />
          </div>
        </div>

        {/* Zero-clip 3D Rocket orbiting cleanly OUTSIDE the Globe + billowing cash trail */}
        <OrbitingRocketOverlay
          globeRef={globeBoxRef}
          scrollProgressRef={scrollProgressRef}
        />

        <div
          ref={(el) => {
            badgeRefs.current[0] = el;
          }}
          className="gh-3d-pill gh-3d-pill-live gh-3d-pop gh-3d-show gh-spread-date"
        >
          <span className="gh-pill-text">12–14 Feb 2027</span>
        </div>

        <div
          ref={(el) => {
            badgeRefs.current[1] = el;
          }}
          className="gh-3d-pill gh-3d-pill-live gh-3d-pop gh-3d-show gh-spread-kgp"
        >
          <span className="gh-pill-text">IIT Kharagpur</span>
        </div>

        <div
          ref={(el) => {
            badgeRefs.current[2] = el;
          }}
          className="gh-3d-pill gh-3d-pill-live gh-3d-pop gh-3d-show gh-spread-edition"
        >
          <span className="gh-pill-text">20th Edition</span>
        </div>

        <div className="gh-cine-copy-wrap">
          <div ref={copyRef} className="gh-cine-copy">
            <h2>
              Global Entrepreneurship <em>Summit ’27</em>
            </h2>

            <p>
              India’s premier international startup summit at{" "}
              <strong>IIT Kharagpur</strong>. Connecting 25,000+ builders, 80+
              global speakers, investors, and bold ideas for three
              transformative days.
            </p>

            <div className="gh-stats">
              {STATS.map(([n, l]) => (
                <div key={l}>
                  <b>{n}</b>
                  {l}
                </div>
              ))}
            </div>

            <div className="gh-actions">
              <GrabPassTicketButton label="Grab your pass" stub="’27" />
              <button
                type="button"
                className="gh-sec"
                onClick={() => navigateToSection("/#about", "About GES")}
              >
                Explore Summit
              </button>
            </div>
          </div>
        </div>

        <div ref={scrollHintRef} className="gh-scroll-cue">
          Scroll to explore
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";

/**
 * Scrolltide "Night Halftone" inspired WebGL background (#sh-halftone-night)
 * - Classic 45-degree rotated fine-grained print halftone dot screen
 * - Multi-octave domain-warped fBM cloud/fluid field drives dot radii so dots
 *   vanish in dark voids, crisp up through cobalt-teal midtones, and softly
 *   bloom/merge into luminous ice-cyan highlights at peaks
 * - Smooth cursor interaction: pointer gently swells & illuminates nearby clouds
 * - Adapted seamlessly for both Dark Mode and Light Mode
 * - Capped DPR (<= 1.5), pauses off-tab, respects prefers-reduced-motion, clean disposal
 */
const VERT_SRC = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision mediump float;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uTime;
uniform float uLight;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.02 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 fc = gl_FragCoord.xy;
  float minDim = max(min(uRes.x, uRes.y), 1.0);
  vec2 uv = (fc - 0.5 * uRes) / minDim;

  // Slow organic fluid cloud warp (seamless drifting feel)
  float t = uTime * 0.14;
  vec2 warp = vec2(
    fbm(uv * 2.2 + vec2(t, -t * 0.65)),
    fbm(uv * 2.2 + vec2(-t * 0.8, t * 0.9) + vec2(5.2, 1.3))
  );
  float field = fbm(uv * 2.6 + warp * 1.45 + vec2(t * 0.4, t * 0.25));

  // Cursor interaction: smooth luminous ripple swelling nearby halftone dots
  vec2 mUv = (uMouse - 0.5 * uRes) / minDim;
  float mDist = length(uv - mUv);
  float mGlow = exp(-mDist * mDist * 6.5);
  float mRipple = 0.06 * sin(mDist * 22.0 - uTime * 3.0) * exp(-mDist * 2.6);

  float tone = clamp((field - 0.34) * 1.18 + mGlow * 0.14 + mRipple * 0.4, 0.0, 1.0);

  // Classic 45-degree rotated halftone print lattice
  float c = 0.70710678;
  mat2 r45 = mat2(c, -c, c, c);
  float cellPx = uRes.x < 640.0 ? 9.0 : 8.5;
  vec2 rotPos = (r45 * fc) / cellPx;
  vec2 cell = fract(rotPos) - 0.5;
  float d = length(cell);

  // Softer, smaller dots with restrained bloom
  float dotRadius = tone * 0.52;
  float aa = 0.14;
  float dots = 1.0 - smoothstep(dotRadius - aa, dotRadius + aa, d);
  float peakBloom = smoothstep(0.78, 1.0, tone) * 0.14;
  float mask = clamp(dots + peakBloom, 0.0, 1.0);

  // Dark Mode: subtle, calm Night Halftone atmosphere
  vec3 dVoid = vec3(0.039, 0.122, 0.129);       // #0A1F21
  vec3 dMid  = vec3(0.070, 0.340, 0.460);       // muted deep teal-blue
  vec3 dHigh = vec3(0.280, 0.680, 0.740);       // soft cyan highlight
  vec3 dMint = vec3(0.050, 0.800, 0.560);
  vec3 darkTone = mix(dMid, dHigh, smoothstep(0.35, 0.95, tone));
  darkTone = mix(darkTone, dMint, mGlow * 0.18);
  vec3 darkCol = mix(dVoid, darkTone, mask);

  // Light Mode: very faint airy print-halftone
  vec3 lVoid = vec3(0.937, 0.969, 0.957);       // #EFF7F4
  vec3 lMid  = vec3(0.200, 0.500, 0.530);
  vec3 lHigh = vec3(0.063, 0.396, 0.408);
  vec3 lightTone = mix(lMid, lHigh, smoothstep(0.35, 0.95, tone));
  vec3 lightCol = mix(lVoid, lightTone, mask * (0.18 + mGlow * 0.12));

  vec3 col = mix(darkCol, lightCol, uLight);
  float alpha = mask * mix(0.11 + mGlow * 0.06, 0.065 + mGlow * 0.04, uLight);

  gl_FragColor = vec4(col, alpha);
}
`;

export function HalftoneNightBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uMouse = gl.getUniformLocation(prog, "uMouse");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uLight = gl.getUniformLocation(prog, "uLight");

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = Math.round(window.innerWidth * dpr);
      h = Math.round(window.innerHeight * dpr);
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    };
    resize();

    let mx = w * 0.5;
    let my = h * 0.5;
    let tx = mx;
    let ty = my;
    let lightGoal =
      document.documentElement.getAttribute("data-theme") === "light" ? 1 : 0;
    let lightVal = lightGoal;
    let paused = document.hidden;

    const onPointer = (e: PointerEvent) => {
      tx = e.clientX * dpr;
      ty = (window.innerHeight - e.clientY) * dpr;
    };

    const onVisibility = () => {
      paused = document.hidden;
    };

    const observer = new MutationObserver(() => {
      lightGoal =
        document.documentElement.getAttribute("data-theme") === "light"
          ? 1
          : 0;
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    let raf = 0;
    const t0 = performance.now();

    const draw = (now: number) => {
      if (!paused) {
        const elapsed = reduced ? 0 : (now - t0) * 0.001;
        mx += (tx - mx) * 0.075;
        my += (ty - my) * 0.075;
        lightVal += (lightGoal - lightVal) * 0.09;

        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(uRes, w, h);
        gl.uniform2f(uMouse, mx, my);
        gl.uniform1f(uTime, elapsed);
        gl.uniform1f(uLight, lightVal);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }

      if (!reduced) {
        raf = requestAnimationFrame(draw);
      }
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] h-full w-full opacity-60"
    />
  );
}

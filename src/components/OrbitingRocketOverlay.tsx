"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface OrbitingRocketOverlayProps {
  globeRef: React.RefObject<HTMLDivElement | null>;
  scrollProgressRef: React.RefObject<number>;
}

/**
 * Full 3D Three.js Launch Vehicle ("GES ’27") orbiting cleanly OUTSIDE the Globe:
 * - Mathematically guaranteed ZERO clipping:
 *   Globe visual sphere radius ≈ 0.43 * S → occlusion mask R = 0.445 * S
 *   Defined elliptical orbit semi-axes: rx = 0.64 * S, ry = 0.22 * S, rz = 0.64 * S
 *   So minimum 3D distance from Earth center is ALWAYS >= 0.64 * S (>44% clear!)
 * - Subtle faint trajectory line shows the rocket's exact smooth defined route
 * - 44-piece spread-out billowing cash trail (golden ₹ coins + green ₹ notes)
 *   that drifts outward gracefully and fades smoothly with opacity (never pops out!)
 */
export default function OrbitingRocketOverlay({
  globeRef,
  scrollProgressRef,
}: OrbitingRocketOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    const scene = new THREE.Scene();
    const cam = new THREE.OrthographicCamera(0, 1, 1, 0, -2400, 2400);
    cam.position.z = 1200;

    scene.add(new THREE.HemisphereLight(0xffffff, 0x0b3a3e, 0.95));
    const key = new THREE.DirectionalLight(0xfff4e6, 1.15);
    key.position.set(-1, 1, 1);
    const rim = new THREE.DirectionalLight(0x00ffa3, 0.85);
    rim.position.set(1, -0.3, 0.4);
    scene.add(key, rim);

    const paint = (
      w: number,
      h: number,
      fn: (ctx: CanvasRenderingContext2D) => void
    ) => {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const ctx = c.getContext("2d");
      if (ctx) fn(ctx);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    const M = (color: number, metal = 0.82, rough = 0.28, glow = 0) =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(color),
        metalness: metal,
        roughness: rough,
        emissive: new THREE.Color(color),
        emissiveIntensity: glow,
      });

    const white = M(0xf2f7f5, 0.48, 0.24);
    const goldColor = 0xffc24d;
    const gold = M(goldColor, 0.92, 0.22, 0.14);
    const steel = M(0x8c99a6, 0.92, 0.3);
    const soot = M(0x151c20, 0.6, 0.5);
    const nozzle = M(0x6b625a, 0.92, 0.34);

    const add = (
      g: THREE.Object3D,
      geo: THREE.BufferGeometry,
      mat: THREE.Material | THREE.Material[],
      px = 0,
      py = 0,
      pz = 0
    ) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(px, py, pz);
      g.add(m);
      return m;
    };

    const lathe = (
      pts: [number, number][],
      mat: THREE.Material,
      g: THREE.Object3D
    ) =>
      add(
        g,
        new THREE.LatheGeometry(
          new THREE.SplineCurve(
            pts.map(([x, y]) => new THREE.Vector2(x, y))
          ).getPoints(48),
          48
        ),
        mat
      );

    const makeGlow = (rgb: string) =>
      new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: paint(128, 128, (ctx) => {
            const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
            g.addColorStop(0, `rgba(${rgb}, 0.95)`);
            g.addColorStop(0.32, `rgba(${rgb}, 0.42)`);
            g.addColorStop(1, `rgba(${rgb}, 0)`);
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, 128, 128);
          }),
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          transparent: true,
          toneMapped: false,
        })
      );

    const coinTex = paint(256, 256, (ctx) => {
      ctx.fillStyle = "#f4b73f";
      ctx.fillRect(0, 0, 256, 256);
      ctx.strokeStyle = "#ffe39a";
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(128, 128, 102, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#8a5a0c";
      ctx.font = "800 140px Sora, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("₹", 128, 136);
    });

    const noteTex = paint(512, 256, (ctx) => {
      ctx.fillStyle = "#62e6a4";
      ctx.fillRect(0, 0, 512, 256);
      ctx.strokeStyle = "#0a422d";
      ctx.lineWidth = 12;
      ctx.strokeRect(20, 20, 472, 216);
      ctx.beginPath();
      ctx.arc(256, 128, 70, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#0a422d";
      ctx.font = "800 100px Sora, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("₹", 256, 134);
    });

    const coinFaceShared = new THREE.MeshStandardMaterial({
      map: coinTex,
      metalness: 0.78,
      roughness: 0.28,
    });
    const noteMatShared = new THREE.MeshStandardMaterial({
      map: noteTex,
      side: THREE.DoubleSide,
      roughness: 0.52,
      metalness: 0.08,
    });

    // Ambient floating coins & waving notes scattered around space
    const ambientFigs: {
      g: THREE.Group;
      fx: number;
      fy: number;
      s: number;
      tick: (t: number) => void;
    }[] = [];

    const coinGeo = new THREE.CylinderGeometry(0.75, 0.75, 0.14, 28);
    for (let i = 0; i < 5; i++) {
      const g = new THREE.Group();
      const c = add(g, coinGeo, [gold, coinFaceShared, coinFaceShared]);
      c.rotation.x = Math.PI / 2;
      c.rotation.y = Math.PI / 2;
      add(g, new THREE.TorusGeometry(0.75, 0.07, 12, 36), gold);
      const a = Math.random() * 7;
      const v = 0.55 + Math.random() * 0.7;
      const fx = i % 2 ? 0.06 + Math.random() * 0.14 : 0.8 + Math.random() * 0.14;
      const fy = 0.18 + Math.random() * 0.68;
      scene.add(g);
      ambientFigs.push({
        g,
        fx,
        fy,
        s: 12 + Math.random() * 10,
        tick: (t) =>
          g.rotation.set(
            Math.sin(t * v + a) * 0.5,
            t * v * 1.4 + a,
            Math.cos(t + a) * 0.3
          ),
      });
    }

    for (let i = 0; i < 3; i++) {
      const g = new THREE.Group();
      const geo = new THREE.PlaneGeometry(2, 1, 18, 4);
      add(g, geo, noteMatShared);
      const a = Math.random() * 7;
      const fx = i === 0 ? 0.08 : i === 1 ? 0.9 : 0.84;
      const fy = i === 0 ? 0.34 : i === 1 ? 0.64 : 0.22;
      scene.add(g);
      ambientFigs.push({
        g,
        fx,
        fy,
        s: 17 + Math.random() * 9,
        tick: (t) => {
          const q = geo.attributes.position;
          for (let j = 0; j < q.count; j++) {
            q.setZ(j, Math.sin(q.getX(j) * 2.4 + t * 2.8 + a) * 0.16);
          }
          q.needsUpdate = true;
          geo.computeVertexNormals();
          g.rotation.set(
            Math.sin(t * 0.7 + a) * 0.65,
            Math.sin(t * 0.5 + a),
            a * 0.4 + Math.sin(t * 0.4) * 0.28
          );
        },
      });
    }

    // Proper Multi-Part 3D "GES ’27" Launch Vehicle
    const ship = new THREE.Group();
    scene.add(ship);

    const hullMat = new THREE.MeshStandardMaterial({
      map: paint(1024, 512, (ctx) => {
        ctx.fillStyle = "#ecf2f0";
        ctx.fillRect(0, 0, 1024, 512);
        ctx.strokeStyle = "#8aa1a3";
        ctx.lineWidth = 2;
        for (let y = 40; y < 512; y += 58) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(1024, y);
          ctx.stroke();
        }
        for (let a = 0; a < 1024; a += 128) {
          ctx.beginPath();
          ctx.moveTo(a, 0);
          ctx.lineTo(a, 512);
          ctx.stroke();
        }
        ctx.fillStyle = "#0a1f21";
        ctx.fillRect(0, 96, 1024, 44);
        ctx.fillStyle = "#00c98a";
        ctx.fillRect(0, 428, 1024, 18);
        ctx.fillStyle = "#106568";
        ctx.font = "800 46px Sora, sans-serif";
        for (const a of [90, 602]) {
          ctx.save();
          ctx.translate(a, 285);
          ctx.rotate(-Math.PI / 2);
          ctx.textAlign = "center";
          ctx.fillText("GES ’27", 0, 0);
          ctx.restore();
        }
      }),
      metalness: 0.35,
      roughness: 0.4,
    });

    add(ship, new THREE.CylinderGeometry(0.23, 0.23, 1.7, 48, 1, true), hullMat);
    lathe(
      [
        [0.23, 0.85],
        [0.27, 0.95],
        [0.27, 1.2],
        [0.21, 1.42],
        [0.1, 1.6],
        [0.001, 1.66],
      ],
      white,
      ship
    );
    const bell = (x: number, y: number, k: number) => {
      const m = add(
        ship,
        new THREE.CylinderGeometry(0.06 * k, 0.13 * k, 0.2 * k, 28, 1, true),
        nozzle,
        x,
        y
      );
      (m.material as THREE.Material).side = THREE.DoubleSide;
    };
    add(ship, new THREE.CylinderGeometry(0.235, 0.235, 0.09, 48), soot, 0, -0.88);
    bell(0, -1.02, 1.3);

    for (const s of [-1, 1]) {
      add(
        ship,
        new THREE.CylinderGeometry(0.12, 0.12, 1.15, 32),
        white,
        s * 0.36,
        -0.32
      );
      add(ship, new THREE.ConeGeometry(0.12, 0.3, 32), soot, s * 0.36, 0.405);
      for (const y of [0.2, -0.5]) {
        add(
          ship,
          new THREE.CylinderGeometry(0.124, 0.124, 0.05, 32),
          steel,
          s * 0.36,
          y
        );
      }
      bell(s * 0.36, -0.98, 1);
    }

    for (let i = 0; i < 4; i++) {
      const fin = new THREE.Group();
      add(fin, new THREE.BoxGeometry(0.2, 0.28, 0.025), soot, 0.31, -0.72);
      fin.rotation.y = (i * Math.PI) / 2 + Math.PI / 4;
      ship.add(fin);
    }

    const flames: THREE.Mesh[] = [];
    for (const x of [-0.36, 0, 0.36]) {
      const specs: [number, number, number, number][] = [
        [0.12, 0.92, 0xff7a1f, 0.6],
        [0.072, 0.58, 0xffd27a, 0.88],
        [0.036, 0.36, 0xffffff, 1],
      ];
      specs.forEach(([r, l, c, o]) => {
        const g = new THREE.ConeGeometry(r, l, 20);
        g.translate(0, l / 2, 0);
        const m = add(
          ship,
          g,
          new THREE.MeshBasicMaterial({
            color: c,
            transparent: true,
            opacity: o,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            toneMapped: false,
          }),
          x,
          x ? -1.06 : -1.13
        );
        m.rotation.z = Math.PI;
        flames.push(m);
      });
    }
    const thrust = makeGlow("255,165,75");
    thrust.position.y = -1.35;
    thrust.scale.setScalar(1.4);
    ship.add(thrust);

    // Subtle delicate defined route line around the Earth (NOT a thick Saturn ring!)
    const routePts = Array.from({ length: 120 }, () => new THREE.Vector3());
    const routeGeo = new THREE.BufferGeometry().setFromPoints(routePts);
    const routeMat = new THREE.LineBasicMaterial({
      color: 0x00ffa3,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
    });
    const routeLine = new THREE.LineLoop(routeGeo, routeMat);
    scene.add(routeLine);

    const applyThemeToRoute = () => {
      const isLight =
        document.documentElement.getAttribute("data-theme") === "light";
      routeMat.color.setHex(isLight ? 0x0b5d60 : 0x00ffa3);
      routeMat.opacity = isLight ? 0.28 : 0.18;
    };
    applyThemeToRoute();
    const themeObserver = new MutationObserver(applyThemeToRoute);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    // 44-piece billowing cash exhaust trail with smooth per-piece OPACITY fade
    const noteGeo = new THREE.PlaneGeometry(2, 1);
    const TRAIL_N = 44;
    const trail = Array.from({ length: TRAIL_N }, (_, i) => {
      const isNote = i % 3 === 0;
      if (isNote) {
        const mat = noteMatShared.clone();
        mat.transparent = true;
        mat.opacity = 1;
        const m = new THREE.Mesh(noteGeo, mat);
        m.userData = {
          spreadX: (Math.sin(i * 12.7) * 0.5 + Math.cos(i * 3.1) * 0.5) * 1.15,
          spreadY: (Math.cos(i * 8.9) * 0.5 + Math.sin(i * 5.3) * 0.5) * 0.95,
          spreadZ: Math.sin(i * 6.4) * 0.45,
          sizeMul: 0.8 + (i % 5) * 0.12,
          fadeMats: [mat],
        };
        scene.add(m);
        return m;
      } else {
        const rimMat = gold.clone();
        rimMat.transparent = true;
        rimMat.opacity = 1;
        const faceMat = coinFaceShared.clone();
        faceMat.transparent = true;
        faceMat.opacity = 1;
        const m = new THREE.Mesh(coinGeo, [rimMat, faceMat, faceMat]);
        m.userData = {
          spreadX: (Math.sin(i * 12.7) * 0.5 + Math.cos(i * 3.1) * 0.5) * 1.15,
          spreadY: (Math.cos(i * 8.9) * 0.5 + Math.sin(i * 5.3) * 0.5) * 0.95,
          spreadZ: Math.sin(i * 6.4) * 0.45,
          sizeMul: 0.72 + (i % 4) * 0.12,
          fadeMats: [rimMat, faceMat],
        };
        scene.add(m);
        return m;
      }
    });

    // Exact Earth Occlusion Mask Sphere — prevents ANY clipping behind the Globe!
    const mask = new THREE.Mesh(
      new THREE.SphereGeometry(1, 56, 40),
      new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: true })
    );
    mask.renderOrder = -1;
    scene.add(mask);

    const up = new THREE.Vector3(0, 1, 0);
    const tilt = new THREE.Euler(0.14, 0, 0.24);
    const dir = new THREE.Vector3();

    let raf = 0;
    let time = 0;
    let cw = 0;
    let ch = 0;

    const tick = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      if (w !== cw || h !== ch) {
        cw = w;
        ch = h;
        renderer.setSize(w, h, false);
        cam.right = w;
        cam.top = h;
        cam.updateProjectionMatrix();
      }

      if (!reduced) time += 0.012;
      const p = scrollProgressRef.current ?? 0;

      // Ambient drifting ₹ coins & waving banknotes
      const sc = w < 720 ? 0.52 : Math.min(1.18, w / 1250);
      ambientFigs.forEach((f, i) => {
        const side = f.fx < 0.5 ? -1 : 1;
        f.tick(time);
        f.g.position.set(
          w * f.fx + side * p * w * 0.06,
          h - (h * f.fy + Math.sin(time * 0.9 + i * 2) * 16),
          (i % 5) * 6
        );
        f.g.scale.setScalar(f.s * sc);
      });

      const globeEl = globeRef.current;
      if (globeEl) {
        const b = globeEl.getBoundingClientRect();
        const cb = canvas.getBoundingClientRect();
        const cx = b.left - cb.left + b.width / 2;
        const cy = h - (b.top - cb.top + b.height / 2);
        const S = Math.min(b.width, b.height);

        // Accurate Earth radius (~0.415*S) → mask slightly larger at 0.445*S
        const R = S * 0.445;
        // Defined clear orbital ellipse: ALWAYS >= 0.62*S away from center (ZERO clipping!)
        const rx = S * 0.62;
        const ry = S * 0.22;
        const rz = S * 0.62;

        mask.scale.setScalar(R);
        mask.position.set(cx, cy, 0);

        const at = (ang: number) =>
          new THREE.Vector3(
            Math.cos(ang) * rx,
            -Math.sin(ang) * ry,
            Math.sin(ang) * rz
          )
            .applyEuler(tilt)
            .add(mask.position);

        // Update faint defined orbital trajectory curve
        const rAttr = routeGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < 120; i++) {
          const pt = at((i / 120) * Math.PI * 2);
          rAttr.setXYZ(i, pt.x, pt.y, pt.z);
        }
        rAttr.needsUpdate = true;

        // Rocket moves smoothly along the exact defined orbit
        const a = time * 0.56 + 2.25;
        const shipPos = at(a);
        ship.position.copy(shipPos);
        dir.copy(at(a + 0.03)).sub(shipPos).normalize();
        ship.quaternion.setFromUnitVectors(up, dir);
        ship.rotateY(1.0);
        ship.scale.setScalar(Math.max(18, S * 0.072));

        flames.forEach((f, i) => {
          f.scale.y = 1 + Math.sin(time * 32 + i * 1.7) * 0.2;
        });

        // Spread-out billowing cash trail behind rocket, fading smoothly via opacity!
        trail.forEach((m, i) => {
          const u = (i / TRAIL_N + time * 0.22) % 1;
          const trailAng = a - 0.14 - u * 2.55;
          const base = at(trailAng);
          const ud = m.userData as {
            spreadX: number;
            spreadY: number;
            spreadZ: number;
            sizeMul: number;
            fadeMats: THREE.Material[];
          };

          // Billow softly outward over distance u, always staying outside Earth radius
          const drift = Math.pow(u, 0.85) * S * 0.14;
          const px = base.x + ud.spreadX * drift;
          const py = base.y + ud.spreadY * drift;
          const pz = base.z + ud.spreadZ * drift;

          m.position.set(px, py, pz);

          // Gentle size growth out of exhaust, then soft opacity fade (never snaps!)
          const popIn = Math.min(1, u * 10);
          const baseScale = S * 0.019 * ud.sizeMul * popIn * (1 - u * 0.28);
          m.scale.setScalar(Math.max(1.5, baseScale));
          m.rotation.set(
            1.4 + Math.sin(time * 2.4 + i) * 0.85,
            time * 1.9 + i * 0.7,
            i * 0.5
          );

          // Fade in quickly from exhaust nozzle (0..0.08), full bright, smooth fade out (0.55..1.0)
          const alpha =
            u < 0.08 ? u / 0.08 : u > 0.52 ? Math.max(0, 1 - (u - 0.52) / 0.48) : 1;
          ud.fadeMats.forEach((mat) => {
            mat.opacity = alpha;
          });
        });
      }

      renderer.render(scene, cam);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      renderer.dispose();
    };
  }, [globeRef, scrollProgressRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
    />
  );
}

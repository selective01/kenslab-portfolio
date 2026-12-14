"use client";

import { useEffect, useRef } from "react";

/**
 * A rising, twisting column of small 3D balls in Ink & Ember colours.
 * three.js is loaded only after the page has finished loading, the loop pauses
 * when the hero is off screen or the tab is hidden, and people who ask for less
 * motion (or slow devices) get one still, fully grown frame instead.
 */
export function ParticleColumn({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    const start = async () => {
      const THREE = await import("three");
      if (cancelled || !hostRef.current) return;
      cleanup = mount(THREE, host);
    };

    // Wait until the page has loaded and the browser is idle, so the hero text and photo come first.
    const idle = (cb: () => void) =>
      typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(cb, { timeout: 1500 }) : setTimeout(cb, 300);
    const begin = () => idle(() => void start());
    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", begin);
      cleanup?.();
    };
  }, []);

  return <div ref={hostRef} aria-hidden className={`pointer-events-none ${className}`} />;
}

type Three = typeof import("three");

function mount(THREE: Three, host: HTMLDivElement) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const small = window.innerWidth < 768;
  // Only truly constrained devices get a still frame. (iPhones report 4 CPU cores,
  // so core count is not a useful signal; phones get fewer balls instead.)
  const lowEnd =
    nav.connection?.saveData === true || (nav.deviceMemory !== undefined && nav.deviceMemory <= 1);
  const still = reduceMotion || lowEnd;

  let renderer: InstanceType<Three["WebGLRenderer"]>;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  } catch {
    return () => {}; // No WebGL: the hero simply has no animation.
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.75));
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.style.cssText = "width:100%;height:100%;display:block;opacity:0;transition:opacity 1.2s ease";
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
  camera.position.set(0, 0, 9.5);

  // Warm key light from the upper right, ember rim light from behind, low warm fill.
  scene.add(new THREE.AmbientLight(0xffe4cc, 0.55));
  const key = new THREE.DirectionalLight(0xffd2a8, 2.6);
  key.position.set(3, 4, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xe8671a, 2.2);
  rim.position.set(-4, 1.5, -3);
  scene.add(rim);

  const group = new THREE.Group();
  scene.add(group);

  // ── Particles ──
  const COUNT = small ? 800 : 2600;
  const SPARKS = small ? 110 : 320;
  const ball = new THREE.IcosahedronGeometry(1, 2);
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0.08 });
  const balls = new THREE.InstancedMesh(ball, mat, COUNT);
  const sparkMat = new THREE.MeshBasicMaterial({ color: 0xff5a1f });
  const sparks = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), sparkMat, SPARKS);
  group.add(balls, sparks);

  const palette = [
    [0x141414, 22], [0x1f1612, 22], [0x2b1b13, 20], [0x3a2318, 14], [0x5a3019, 9], [0xe8671a, 9], [0xf4a15f, 4],
  ] as const;
  const pickColor = (r: number) => {
    let acc = 0;
    for (const [hex, w] of palette) {
      acc += w / 100;
      if (r < acc) return hex;
    }
    return palette[0][0];
  };

  type P = { t: number; a: number; w: number; rf: number; s: number; jx: number; jy: number; jz: number };
  const rand = mulberry32(7);
  const make = (count: number, inner: boolean, size: () => number): P[] =>
    Array.from({ length: count }, () => ({
      t: Math.pow(rand(), 0.8),
      a: rand() * Math.PI * 2,
      w: (0.18 + rand() * 0.32) * (rand() < 0.85 ? 1 : -1),
      rf: inner ? rand() * 0.6 : 0.3 + 0.7 * Math.sqrt(rand()),
      s: size(),
      jx: rand() - 0.5,
      jy: rand() - 0.5,
      jz: rand() - 0.5,
    }));
  const ps = make(COUNT, false, () => (rand() < 0.06 ? 0.085 + rand() * 0.03 : 0.04 + rand() * 0.032));
  const ss = make(SPARKS, true, () => 0.014 + rand() * 0.012);
  const color = new THREE.Color();
  ps.forEach((p, i) => balls.setColorAt(i, color.setHex(pickColor(rand()))));
  if (balls.instanceColor) balls.instanceColor.needsUpdate = true;

  // The spine: rises, sways, then curls over at the top.
  const H = 5.8, Y0 = -3.6, CURL = 0.7;
  const spine = (t: number, T: number, out: InstanceType<Three["Vector3"]>) => {
    const tc = Math.min(t, CURL);
    let y = Y0 + tc * H;
    let x = 0.5 * Math.sin(t * 4.2 - T * 0.35) * (0.3 + t);
    const z = 0.45 * Math.cos(t * 3.1 - T * 0.3) * (0.3 + t);
    if (t > CURL) {
      const s = (t - CURL) / (1 - CURL);
      const R = 0.75 + 0.1 * Math.sin(T * 0.5);
      const phi = s * Math.PI * (0.95 + 0.1 * Math.sin(T * 0.4));
      y += R * Math.sin(phi);
      x -= R * (1 - Math.cos(phi));
    }
    return out.set(x, y, z);
  };
  const radius = (t: number) => 0.5 - 0.2 * t;

  const dummy = new THREE.Object3D();
  const a = new THREE.Vector3(), b = new THREE.Vector3(), tan = new THREE.Vector3();
  const nrm = new THREE.Vector3(), bin = new THREE.Vector3(), up = new THREE.Vector3(0, 0, 1);

  const place = (list: P[], mesh: InstanceType<Three["InstancedMesh"]>, T: number, grow: number) => {
    list.forEach((p, i) => {
      const front = grow - p.t;
      if (front <= 0) {
        dummy.scale.setScalar(0);
      } else {
        spine(p.t, T, a);
        spine(Math.min(p.t + 0.01, 1), T, b);
        tan.subVectors(b, a).normalize();
        nrm.crossVectors(tan, up).normalize();
        bin.crossVectors(tan, nrm);
        const ang = p.a + T * p.w;
        const r = radius(p.t) * p.rf;
        // Loose, scattered balls at the growing tip and at the very top.
        const loose = Math.max(0, 0.08 - front) * 9 + Math.max(0, p.t - 0.93) * 7;
        dummy.position
          .copy(a)
          .addScaledVector(nrm, Math.cos(ang) * r)
          .addScaledVector(bin, Math.sin(ang) * r)
          .add(b.set(p.jx, p.jy + 0.3, p.jz).multiplyScalar(loose));
        dummy.scale.setScalar(p.s * smooth(Math.min(front / 0.05, 1)));
      }
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  };

  // ── Sizing ──
  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the whole column in view on narrow boxes.
    camera.position.z = camera.aspect < 0.6 ? 9.5 / Math.max(camera.aspect / 0.6, 0.7) : 9.5;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  // ── Pointer tilt ──
  let px = 0, py = 0, tx = 0, ty = 0;
  const onMove = (e: PointerEvent) => {
    px = (e.clientX / window.innerWidth) * 2 - 1;
    py = (e.clientY / window.innerHeight) * 2 - 1;
  };
  if (!still) window.addEventListener("pointermove", onMove, { passive: true });

  const frame = (T: number, grow: number, dt = 1 / 60) => {
    // Follow the pointer quickly (about a quarter of a second), the same on any refresh rate.
    const k = 1 - Math.exp(-dt * 9);
    tx += (px - tx) * k;
    ty += (py - ty) * k;
    group.rotation.y = Math.sin(T * 0.15) * 0.25 + tx * 0.5;
    group.rotation.x = ty * 0.2;
    place(ps, balls, T, grow);
    place(ss, sparks, T, grow);
    renderer.render(scene, camera);
  };

  let raf = 0, visible = true, last = performance.now(), T = 0, shown = false;
  const observers: IntersectionObserver[] = [];
  const onVis = () => schedule();

  if (still) {
    frame(6, 1.02);
    canvas.style.opacity = "1";
    return () => dispose();
  }

  // ── Loop, paused off screen or in a hidden tab ──
  const tick = (now: number) => {
    raf = 0;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    T += dt;
    const grow = 1.02 * easeOutCubic(Math.min(T / 3.2, 1));
    frame(T, grow, dt);
    if (!shown) {
      canvas.style.opacity = "1";
      shown = true;
    }
    schedule();
  };
  function schedule() {
    if (!raf && visible && !document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  }
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  io.observe(host);
  observers.push(io);
  document.addEventListener("visibilitychange", onVis);
  schedule();

  function dispose() {
    if (raf) cancelAnimationFrame(raf);
    observers.forEach((o) => o.disconnect());
    ro.disconnect();
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("visibilitychange", onVis);
    ball.dispose();
    sparks.geometry.dispose();
    mat.dispose();
    sparkMat.dispose();
    renderer.dispose();
    canvas.remove();
  }
  return dispose;
}

const smooth = (x: number) => x * x * (3 - 2 * x);
const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

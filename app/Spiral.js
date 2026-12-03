"use client";

import { useEffect, useRef } from "react";

// Particle spiral galaxy on a canvas. `warpRef.current` (0..1) speeds it up and zooms it for the transition.
export default function Spiral({ warpRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, dpr, raf;
    let t = 0;
    let warp = 0;

    const ARMS = 4;
    const COUNT = window.innerWidth < 700 ? 1400 : 2600;
    const particles = Array.from({ length: COUNT }, () => {
      const r = Math.pow(Math.random(), 0.7); // denser near the core
      return {
        r,
        arm: Math.floor(Math.random() * ARMS),
        jitter: (Math.random() - 0.5) * (0.35 + r * 0.5),
        size: Math.random() * 1.4 + 0.3,
        hue: 215 + r * 70 + (Math.random() - 0.5) * 20, // blue core → violet edge
        tw: Math.random() * Math.PI * 2,
      };
    });

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function frame() {
      const target = warpRef?.current ?? 0;
      warp += (target - warp) * 0.04;
      t += reduced ? 0 : 0.0016 + warp * 0.03;

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = `rgba(0,0,0,${0.32 - warp * 0.22})`; // trails grow during warp
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * (0.46 + warp * 0.9);

      // core glow
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.45);
      g.addColorStop(0, `rgba(140,160,255,${0.22 + warp * 0.3})`);
      g.addColorStop(0.4, "rgba(110,60,255,0.07)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.45, 0, Math.PI * 2);
      ctx.fill();

      for (const p of particles) {
        const angle = p.r * 9 + (p.arm / ARMS) * Math.PI * 2 + p.jitter - t * (2.2 - p.r);
        const rad = p.r * R;
        const x = cx + Math.cos(angle) * rad;
        const y = cy + Math.sin(angle) * rad * 0.92;
        const a = (0.35 + 0.65 * Math.abs(Math.sin(p.tw + t * 6))) * (1 - p.r * 0.55);
        ctx.fillStyle = `hsla(${p.hue},95%,${62 + warp * 20}%,${a})`;
        ctx.beginPath();
        ctx.arc(x, y, p.size * (1 + warp * 1.5), 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [warpRef]);

  return <canvas ref={canvasRef} className="spiral" aria-hidden="true" />;
}

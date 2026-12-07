"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  crimson: boolean;
}

export function AmbientParticleGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let lastScrollY = window.scrollY;
    let scrollBoost = 0;

    const initParticles = () => {
      const isMobile = window.innerWidth < 768;
      const count = isMobile ? 28 : 65;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -0.14 - Math.random() * 0.28,
        radius: 0.9 + Math.random() * 1.9,
        alpha: 0.24 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        crimson: Math.random() > 0.22,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollBoost = Math.max(-3.5, Math.min(3.5, scrollBoost + delta * 0.04));

      if (gridRef.current) {
        const gridShift = -(currentY * 0.14) % 64;
        gridRef.current.style.backgroundPosition = `0px ${gridShift}px`;
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });

    let tick = 0;
    const render = () => {
      tick += 0.015;
      scrollBoost *= 0.92;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx + Math.sin(tick + p.phase) * 0.16;
        p.y += p.vy - scrollBoost * (0.35 + p.radius * 0.2);

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        } else if (p.y > height + 12) {
          p.y = -12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const pulse = 0.72 + 0.28 * Math.sin(tick * 2 + p.phase);
        const alpha = p.alpha * pulse;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.crimson
          ? `rgba(229, 27, 43, ${alpha})`
          : `rgba(255, 255, 255, ${alpha * 0.6})`;
        ctx.fill();

        if (p.crimson && p.radius > 1.7) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(229, 27, 43, ${alpha * 0.14})`;
          ctx.fill();
        }
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#080808]"
    >
      {/* Continuous Dark Coordinate Grid With Scroll Drift */}
      <div
        ref={gridRef}
        className="bg-editorial-grid absolute inset-0 opacity-50"
      />

      {/* Subtle Crimson Horizon Perspective Grid Tint */}
      <div
        className="absolute inset-x-0 bottom-0 h-[42vh] opacity-25"
        style={{
          background:
            "linear-gradient(to top, rgba(229, 27, 43, 0.22) 0%, rgba(143, 16, 26, 0.08) 40%, transparent 100%)",
        }}
      />

      {/* Micro-Coordinate Details */}
      <div className="absolute left-6 top-24 hidden font-mono text-[10px] tracking-widest text-white/25 lg:block">
        + 37.7749° N · NODE_SYNC
      </div>
      <div className="absolute right-8 top-24 hidden font-mono text-[10px] tracking-widest text-[#E51B2B]/45 lg:block">
        [ GRID_04 // LIVE_MATCH_SIM ]
      </div>
      <div className="absolute bottom-6 left-8 hidden font-mono text-[10px] tracking-widest text-white/25 lg:block">
        SYS.COORD // 00.14.92
      </div>

      {/* Crimson Architectural Radial Ambient Glows */}
      <div
        className="absolute -right-24 -top-24 h-[540px] w-[680px] rounded-full opacity-40 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle at 40% 40%, #E51B2B 0%, #8F101A 45%, transparent 75%)",
        }}
      />
      <div
        className="absolute -bottom-36 left-[6%] h-[420px] w-[580px] rounded-full opacity-30 blur-[125px]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, #8F101A 0%, #3d060b 55%, transparent 80%)",
        }}
      />

      {/* Glowing Red Digital Dust Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";

interface Flake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  speedX: number;
  swayOffset: number;
  swaySpeed: number;
  opacity: number;
  isGold: boolean;
}

// Automatically turns off after 1st February 2027 (00:00:00 IST on Feb 2, 2027)
const SNOW_CUTOFF_MS = new Date("2027-02-02T00:00:00+05:30").getTime();

export default function WinterSnow() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (Date.now() >= SNOW_CUTOFF_MS) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    // Respect user accessibility preference for reduced motion
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const setSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setSize();

    const flakeCount = width < 640 ? 28 : 52;
    const flakes: Flake[] = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.4 + Math.random() * 2.4,
      speedY: 0.35 + Math.random() * 0.65,
      speedX: (Math.random() - 0.5) * 0.25,
      swayOffset: Math.random() * Math.PI * 2,
      swaySpeed: 0.008 + Math.random() * 0.012,
      opacity: 0.32 + Math.random() * 0.35,
      isGold: Math.random() < 0.18,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        f.swayOffset += f.swaySpeed;
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.swayOffset) * 0.3;

        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x > width + 8) f.x = -8;
        if (f.x < -8) f.x = width + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);

        if (f.isGold) {
          // Subtle Champagne Gold glint visible on both Warm Sand and Forest Green
          ctx.fillStyle = `rgba(212, 175, 55, ${f.opacity * 0.85})`;
        } else {
          // Frosty slate-silver core so flakes show clearly on cream (#FAF7F2) and green (#163826)
          ctx.fillStyle = `rgba(148, 174, 196, ${f.opacity})`;
        }
        ctx.fill();

        // Delicate bright inner pinpoint
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 0.45, 0, Math.PI * 2);
        ctx.fillStyle = f.isGold
          ? `rgba(255, 248, 225, ${Math.min(0.85, f.opacity + 0.15)})`
          : `rgba(255, 255, 255, ${Math.min(0.9, f.opacity + 0.25)})`;
        ctx.fill();
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);
    window.addEventListener("resize", setSize);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", setSize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-40"
    />
  );
}

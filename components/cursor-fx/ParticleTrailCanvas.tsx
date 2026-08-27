"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface Particle { x: number; y: number; vx: number; vy: number; life: number; maxLife: number; size: number; }

export function ParticleTrailCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reducedMotion) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    const color = getComputedStyle(document.documentElement).getPropertyValue("--cursor-trail-color").trim() || "#14532d";
    const glowColor = getComputedStyle(document.documentElement).getPropertyValue("--cursor-trail-glow-color").trim() || "#22c55e";
    const ease = gsap.parseEase("power2.out");

    let lastSpawn = 0;
    const onMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastSpawn < 16) return; // throttle spawn rate
      lastSpawn = now;
      particles.current.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - 0.5) * 0.6, vy: (Math.random() - 0.5) * 0.6, life: 0, maxLife: 40 + Math.random() * 20, size: 2 + Math.random() * 3 });
      if (particles.current.length > 80) particles.current.shift();
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    let rafId = 0;
    let isPaused = document.visibilityState === "hidden";
    const loop = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles.current = particles.current.filter((p) => p.life < p.maxLife);
      particles.current.forEach((particle) => {
        particle.x += particle.vx; particle.y += particle.vy; particle.life++;
        const alpha = Math.max(0, Math.min(1, 1 - particle.life / particle.maxLife));
        const eased = Math.max(0, ease(alpha));
        const radius = particle.size * eased;
        if (radius <= 0) return;
        ctx.beginPath(); ctx.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
        ctx.globalAlpha = eased * 0.8; ctx.fillStyle = color; ctx.shadowBlur = 12; ctx.shadowColor = glowColor; ctx.fill();
      });
      ctx.globalAlpha = 1; ctx.shadowBlur = 0;
      rafId = requestAnimationFrame(loop);
    };
    const onVisibilityChange = () => {
      isPaused = document.visibilityState === "hidden";
      if (isPaused) { cancelAnimationFrame(rafId); rafId = 0; }
      else if (!rafId) loop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    if (!isPaused) loop();

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      cancelAnimationFrame(rafId);
      particles.current = [];
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[9999]" />;
}
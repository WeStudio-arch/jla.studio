"use client";
import { useEffect, useRef } from "react";

function lerp(start: number, end: number, t: number): number {
  return start * (1 - t) + end * t;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
}

interface MouseState {
  x: number;
  y: number;
  lastX: number;
  lastY: number;
}

export default function SubtleDustTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Typage strict de l'objet MouseRef
  const mouse = useRef<MouseState>({ x: -100, y: -100, lastX: -100, lastY: -100 });

  // Typage strict du tableau de particules
  const particles = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animId: number;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.lastX = mouse.current.x;
      mouse.current.lastY = mouse.current.y;
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;

      // Speed-based spawn rate — more particles when moving fast
      const dx = mouse.current.x - mouse.current.lastX;
      const dy = mouse.current.y - mouse.current.lastY;
      const speed = Math.sqrt(dx * dx + dy * dy);
      const count = Math.min(Math.floor(speed * 0.3) + 1, 4);

      for (let i = 0; i < count; i++) {
        particles.current.push({
          x: lerp(mouse.current.lastX, mouse.current.x, i / count),
          y: lerp(mouse.current.lastY, mouse.current.y, i / count),
          vx: (Math.random() - 0.5) * 1.2,
          vy: (Math.random() - 0.5) * 1.2 - 0.4,
          alpha: 0.75 + Math.random() * 0.25,
          size: Math.random() * 1.8 + 0.4,
        });
      }
    };

    const render = () => {
      // Transparent clear — no solid fill so FluidBackdrop shows through
      ctx.clearRect(0, 0, width, height);

      // Emerald cursor glow
      const mx = mouse.current.x;
      const my = mouse.current.y;
      if (mx > -50) {
        const glowRadius = 130;
        const gradient = ctx.createRadialGradient(mx, my, 0, mx, my, glowRadius);
        gradient.addColorStop(0, "rgba(16, 185, 129, 0.07)");
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.beginPath();
        ctx.fillStyle = gradient;
        ctx.arc(mx, my, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update & draw particles
      for (let i = particles.current.length - 1; i >= 0; i--) {
        const p = particles.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.015; // subtle gravity
        p.alpha -= 0.018;

        if (p.alpha <= 0) {
          particles.current.splice(i, 1);
        } else {
          ctx.beginPath();
          ctx.fillStyle = `rgba(16, 185, 129, ${p.alpha.toFixed(3)})`;
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 10 }}
    />
  );
}

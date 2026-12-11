import { useEffect, useRef } from "react";

interface AmbientParticleFieldProps {
  theme?: "light" | "dark";
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
}

const LIGHT_PALETTE = [
  "rgba(18, 19, 23, 0.16)",
  "rgba(50, 121, 249, 0.22)",
  "rgba(0, 168, 243, 0.20)",
  "rgba(69, 71, 77, 0.14)",
];

const DARK_PALETTE = [
  "rgba(255, 255, 255, 0.26)",
  "rgba(183, 191, 217, 0.28)",
  "rgba(0, 168, 243, 0.24)",
  "rgba(50, 121, 249, 0.22)",
];

/**
 * HiDPI atmospheric particle canvas strictly reserved for the hero perimeter
 * and obsidian closing CTA card—sparse, slow, pointer-responsive, and
 * automatically static under `prefers-reduced-motion`.
 */
export function AmbientParticleField({
  theme = "light",
  className = "",
}: AmbientParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const palette = theme === "dark" ? DARK_PALETTE : LIGHT_PALETTE;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999, active: false };

    let w = 0;
    let h = 0;
    let dpr = 1;
    let rafId = 0;

    const particles: Particle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length === 0) {
        const count = w < 640 ? 34 : 56;
        for (let i = 0; i < count; i++) {
          let px = Math.random() * w;
          const py = Math.random() * h;
          // On daylight hero perimeter, gently bias particles outward from left headline zone
          if (theme === "light" && px < w * 0.44 && py > h * 0.18 && py < h * 0.82 && Math.random() < 0.55) {
            px = w * (0.45 + Math.random() * 0.52);
          }
          particles.push({
            x: px,
            y: py,
            vx: (Math.random() - 0.5) * 0.26,
            vy: (Math.random() - 0.5) * 0.24,
            r: 1.8 + Math.random() * 1.5,
            color: palette[i % palette.length]!,
          });
        }
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        if (!reduced) {
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0 && dist < 110) {
              const force = ((110 - dist) / 110) * 0.35;
              p.x += (dx / dist) * force;
              p.y += (dy / dist) * force;
            }
          }

          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -8) p.x = w + 8;
          if (p.x > w + 8) p.x = -8;
          if (p.y < -8) p.y = h + 8;
          if (p.y > h + 8) p.y = -8;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }

      if (!reduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    resize();
    drawFrame();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onPointerMove, { passive: true });
    window.addEventListener("mouseleave", onPointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}

import { useEffect, useRef } from 'react';
import { useFestival } from '../context/FestivalContext';

interface TrailDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

export function CursorTrailCanvas() {
  const { festival } = useFestival();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const colorsRef = useRef<string[]>(festival.sparkColors);
  colorsRef.current = festival.sparkColors;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let rafId = 0;
    let colorIndex = 0;
    const dots: TrailDot[] = [];

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const spawnAt = (x: number, y: number) => {
      const palette = colorsRef.current;
      for (let i = 0; i < 2; i++) {
        dots.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 0.9,
          vy: (Math.random() - 0.5) * 0.9 - 0.3,
          size: 1.6 + Math.random() * 1.8,
          alpha: 0.85,
          color: palette[colorIndex % palette.length],
        });
        colorIndex++;
      }
      if (dots.length > 75) {
        dots.splice(0, dots.length - 75);
      }
    };

    const onMouseMove = (e: MouseEvent) => spawnAt(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) spawnAt(e.touches[0].clientX, e.touches[0].clientY);
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    let hadDots = false;
    const tick = () => {
      if (dots.length === 0) {
        if (hadDots) {
          ctx.clearRect(0, 0, width, height);
          hadDots = false;
        }
        rafId = requestAnimationFrame(tick);
        return;
      }

      hadDots = true;
      ctx.clearRect(0, 0, width, height);

      for (let i = dots.length - 1; i >= 0; i--) {
        const d = dots[i];
        d.x += d.vx;
        d.y += d.vy;
        d.alpha -= 0.032;
        d.size *= 0.97;

        if (d.alpha <= 0 || d.size < 0.3) {
          dots.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
        ctx.fillStyle = d.color;
        ctx.globalAlpha = d.alpha;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2]"
    />
  );
}

import { useEffect, useRef } from 'react';
import { useFestival } from '../context/FestivalContext';

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: { x: number; y: number }[];
}

interface CrackerSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

const DEFAULT_COLORS = ['#fde047', '#fb923c', '#f43f5e', '#22d3ee', '#e879f9', '#34d399'];

export function FireworksCanvas() {
  const { festival } = useFestival();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const autoEnabled = festival.id === 'diwali' || festival.id === 'newyear' || festival.id === 'all';
  const intense = festival.id === 'diwali' || festival.id === 'newyear';

  const autoRef = useRef(autoEnabled);
  autoRef.current = autoEnabled;
  const intenseRef = useRef(intense);
  intenseRef.current = intense;
  const colorsRef = useRef<string[]>(
    festival.sparkColors.length ? festival.sparkColors : DEFAULT_COLORS
  );
  colorsRef.current = festival.sparkColors.length ? festival.sparkColors : DEFAULT_COLORS;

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

    const rockets: Rocket[] = [];
    const sparks: CrackerSpark[] = [];

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const launchRocket = (customX?: number) => {
      const palette = colorsRef.current;
      const isMobile = width < 768;
      const sideX =
        customX ??
        (isMobile
          ? width * (0.15 + Math.random() * 0.7)
          : Math.random() < 0.5
            ? width * (0.06 + Math.random() * 0.22)
            : width * (0.72 + Math.random() * 0.22));

      rockets.push({
        x: sideX,
        y: height + 10,
        vx: (Math.random() - 0.5) * 1.2,
        vy: -(7.4 + Math.random() * 3.4),
        targetY: height * (0.14 + Math.random() * 0.34),
        color: palette[Math.floor(Math.random() * palette.length)],
        trail: [],
      });
    };

    const explodeRocket = (rx: number, ry: number, baseColor: string) => {
      const palette = colorsRef.current;
      const count = intenseRef.current ? 36 : 26;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const speed = 1.8 + Math.random() * 3.8;
        const color =
          Math.random() < 0.55 ? baseColor : palette[Math.floor(Math.random() * palette.length)];
        sparks.push({
          x: rx,
          y: ry,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.013 + Math.random() * 0.012,
          color,
          size: 1.5 + Math.random() * 1.7,
        });
      }
    };

    // Celebratory 7-rocket salvo on demand or double-click!
    const launchSalvo = () => {
      for (let i = 0; i < 6; i++) {
        setTimeout(() => {
          launchRocket(width * (0.12 + (i / 5) * 0.76));
        }, i * 110);
      }
    };

    const onDblClick = (e: MouseEvent) => {
      launchRocket(e.clientX);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key.toLowerCase() === 'f') {
        launchSalvo();
      }
    };

    window.addEventListener('launch-cracker-salvo', launchSalvo);
    window.addEventListener('dblclick', onDblClick);
    window.addEventListener('keydown', onKeyDown);

    const spawnInterval = setInterval(() => {
      if (!autoRef.current) return;
      if (rockets.length < (intenseRef.current ? 4 : 2)) {
        launchRocket();
      }
    }, 1050);

    if (autoRef.current) {
      setTimeout(() => launchRocket(), 400);
    }

    let hadParticles = false;
    const tick = () => {
      if (rockets.length === 0 && sparks.length === 0) {
        if (hadParticles) {
          ctx.clearRect(0, 0, width, height);
          hadParticles = false;
        }
        rafId = requestAnimationFrame(tick);
        return;
      }

      hadParticles = true;
      ctx.clearRect(0, 0, width, height);

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 10) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy *= 0.992;

        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          const ratio = (t + 1) / r.trail.length;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, ratio * 2.1, 0, Math.PI * 2);
          ctx.fillStyle = r.color;
          ctx.globalAlpha = ratio * 0.7;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = 0.95;
        ctx.fill();

        if (r.y <= r.targetY || r.vy > -1.5) {
          explodeRocket(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.045;
        s.vx *= 0.985;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = Math.max(0, s.alpha * 0.88);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(spawnInterval);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('launch-cracker-salvo', launchSalvo);
      window.removeEventListener('dblclick', onDblClick);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
    />
  );
}

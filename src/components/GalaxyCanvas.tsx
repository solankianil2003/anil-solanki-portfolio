import { useEffect, useRef } from 'react';
import { useFestival } from '../context/FestivalContext';

interface Star {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
  depth: number;
}

interface SpiralDot {
  angle: number;
  radius: number;
  size: number;
  color: string;
  alpha: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  alpha: number;
  color: string;
}

const STAR_COLORS = ['#ffffff', '#bae6fd', '#e9d5ff', '#fde68a', '#fbcfe8'];
const GALAXY_COLORS = ['#22d3ee', '#a855f7', '#e879f9', '#38bdf8', '#facc15', '#34d399'];

export function GalaxyCanvas() {
  const { festival } = useFestival();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const boostRef = useRef(festival.id === 'galaxy');
  boostRef.current = festival.id === 'galaxy';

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
    let mouseOffsetX = 0;
    let mouseOffsetY = 0;
    let galaxyRotation = 0;

    // 1. Deep-space twinkling starfield
    const starCount = Math.min(120, Math.max(55, Math.floor((width * height) / 14000)));
    const stars: Star[] = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.6 + 0.4,
      baseAlpha: 0.25 + Math.random() * 0.65,
      twinkleSpeed: 0.015 + Math.random() * 0.03,
      phase: Math.random() * Math.PI * 2,
      color: STAR_COLORS[i % STAR_COLORS.length],
      depth: 0.3 + Math.random() * 0.9,
    }));

    // 2. Logarithmic 4-arm Spiral Galaxy particles
    const spiralDots: SpiralDot[] = [];
    const arms = 4;
    const dotsPerArm = 48;
    for (let arm = 0; arm < arms; arm++) {
      const armOffset = (arm * Math.PI * 2) / arms;
      for (let j = 0; j < dotsPerArm; j++) {
        const t = j / dotsPerArm;
        const radius = 14 + t * 230;
        const spiralTwist = t * 2.9;
        const scatter = (Math.random() - 0.5) * (0.28 + t * 0.35);
        spiralDots.push({
          angle: armOffset + spiralTwist + scatter,
          radius: radius + (Math.random() - 0.5) * 18,
          size: 0.8 + (1 - t * 0.6) * 1.6,
          color: GALAXY_COLORS[(arm + j) % GALAXY_COLORS.length],
          alpha: (1 - t * 0.65) * 0.55,
        });
      }
    }

    // 3. Shooting stars
    const meteors: ShootingStar[] = [];

    const spawnMeteor = () => {
      const startX = width * (0.15 + Math.random() * 0.75);
      const startY = height * (0.04 + Math.random() * 0.25);
      meteors.push({
        x: startX,
        y: startY,
        vx: -(7 + Math.random() * 4),
        vy: 3.5 + Math.random() * 2.5,
        length: 70 + Math.random() * 55,
        alpha: 0.95,
        color: Math.random() < 0.5 ? '#67e8f9' : '#f0abfc',
      });
    };

    const meteorInterval = setInterval(() => {
      if (meteors.length < (boostRef.current ? 3 : 2)) {
        spawnMeteor();
      }
    }, 2600);

    setTimeout(spawnMeteor, 900);

    // Cache nebula radial gradients on resize instead of allocating every frame
    let gx = width < 768 ? width * 0.5 : width * 0.74;
    let gy = width < 768 ? height * 0.25 : height * 0.34;
    let coreRadius = width < 768 ? 130 : 210;
    let coreGradNormal = ctx.createRadialGradient(gx, gy, 2, gx, gy, coreRadius);
    let coreGradBoost = ctx.createRadialGradient(gx, gy, 2, gx, gy, coreRadius);

    const buildNebulaGradients = () => {
      gx = width < 768 ? width * 0.5 : width * 0.74;
      gy = width < 768 ? height * 0.25 : height * 0.34;
      coreRadius = width < 768 ? 130 : 210;

      coreGradNormal = ctx.createRadialGradient(gx, gy, 2, gx, gy, coreRadius);
      coreGradNormal.addColorStop(0, 'rgba(168, 85, 247, 0.12)');
      coreGradNormal.addColorStop(0.4, 'rgba(34, 211, 238, 0.07)');
      coreGradNormal.addColorStop(1, 'rgba(0, 0, 0, 0)');

      coreGradBoost = ctx.createRadialGradient(gx, gy, 2, gx, gy, coreRadius);
      coreGradBoost.addColorStop(0, 'rgba(232, 121, 249, 0.22)');
      coreGradBoost.addColorStop(0.4, 'rgba(34, 211, 238, 0.14)');
      coreGradBoost.addColorStop(1, 'rgba(0, 0, 0, 0)');
    };
    buildNebulaGradients();

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      buildNebulaGradients();
      for (const s of stars) {
        s.x = Math.random() * width;
        s.y = Math.random() * height;
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseOffsetX = ((e.clientX / width) - 0.5) * 18;
      mouseOffsetY = ((e.clientY / height) - 0.5) * 18;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw twinkling starfield
      for (const s of stars) {
        s.phase += s.twinkleSpeed;
        const alpha = s.baseAlpha * (0.55 + 0.45 * Math.sin(s.phase));
        const px = (s.x - mouseOffsetX * s.depth + width) % width;
        const py = (s.y - mouseOffsetY * s.depth + height) % height;

        ctx.beginPath();
        ctx.arc(px, py, s.size, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = boostRef.current ? Math.min(1, alpha * 1.25) : alpha * 0.75;
        ctx.fill();
      }

      // Draw rotating Spiral Galaxy using cached nebula gradient
      galaxyRotation += boostRef.current ? 0.0022 : 0.0012;

      ctx.globalAlpha = 1;
      ctx.fillStyle = boostRef.current ? coreGradBoost : coreGradNormal;
      ctx.beginPath();
      ctx.arc(gx, gy, coreRadius, 0, Math.PI * 2);
      ctx.fill();

      // Tilted elliptical spiral galaxy arms
      const scaleFactor = width < 768 ? 0.58 : 1;
      for (const dot of spiralDots) {
        const a = dot.angle + galaxyRotation;
        const dx = Math.cos(a) * dot.radius * scaleFactor;
        const dy = Math.sin(a) * dot.radius * scaleFactor * 0.54; // 3D disc tilt

        // Slight diagonal cosmic tilt (-18 deg)
        const cosTilt = 0.95;
        const sinTilt = -0.31;
        const rx = dx * cosTilt - dy * sinTilt;
        const ry = dx * sinTilt + dy * cosTilt;

        ctx.beginPath();
        ctx.arc(gx + rx, gy + ry, dot.size, 0, Math.PI * 2);
        ctx.fillStyle = dot.color;
        ctx.globalAlpha = boostRef.current ? Math.min(1, dot.alpha * 1.45) : dot.alpha * 0.7;
        ctx.fill();
      }

      // Draw shooting stars
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.alpha -= 0.018;

        if (m.alpha <= 0) {
          meteors.splice(i, 1);
          continue;
        }

        const tailX = m.x - m.vx * (m.length / 8);
        const tailY = m.y - m.vy * (m.length / 8);
        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.25, m.color);
        grad.addColorStop(1, 'rgba(0,0,0,0)');

        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.globalAlpha = m.alpha;
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(meteorInterval);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}

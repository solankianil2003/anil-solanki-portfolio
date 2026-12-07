import { useEffect, useRef } from 'react';
import { useFestival } from '../context/FestivalContext';

interface WarpStar {
  x: number;
  y: number;
  z: number;
  pz: number;
  color: string;
}

interface SpiralDot {
  angle: number;
  radius: number;
  size: number;
  color: string;
  alpha: number;
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  alpha: number;
  width: number;
  color: string;
}

const STAR_COLORS = ['#ffffff', '#bae6fd', '#e9d5ff', '#fde68a', '#fbcfe8'];
const METEOR_COLORS = ['#67e8f9', '#f0abfc', '#fde047', '#34d399', '#ffffff'];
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
    let warpBurstTimer = 0; // > 0 means temporary Star Wars Hyperspace surge!

    // 1. 3D Star Wars Perspective Starfield (x, y centered around 0, z = depth)
    const starCount = Math.min(95, Math.max(48, Math.floor((width * height) / 17000)));
    const makeStar = (randomZ = true): WarpStar => {
      const z = randomZ ? Math.random() * width : width;
      return {
        x: (Math.random() - 0.5) * width * 1.8,
        y: (Math.random() - 0.5) * height * 1.8,
        z,
        pz: z,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
      };
    };
    const stars: WarpStar[] = Array.from({ length: starCount }, () => makeStar(true));

    // 2. Logarithmic 4-arm Spiral Galaxy
    const spiralDots: SpiralDot[] = [];
    const arms = 4;
    const dotsPerArm = 38;
    for (let arm = 0; arm < arms; arm++) {
      const armOffset = (arm * Math.PI * 2) / arms;
      for (let j = 0; j < dotsPerArm; j++) {
        const t = j / dotsPerArm;
        const radius = 14 + t * 220;
        const spiralTwist = t * 2.9;
        const scatter = (Math.random() - 0.5) * (0.28 + t * 0.35);
        spiralDots.push({
          angle: armOffset + spiralTwist + scatter,
          radius: radius + (Math.random() - 0.5) * 16,
          size: 0.8 + (1 - t * 0.6) * 1.5,
          color: GALAXY_COLORS[(arm + j) % GALAXY_COLORS.length],
          alpha: (1 - t * 0.65) * 0.52,
        });
      }
    }

    // 3. Meteor Shower
    const meteors: Meteor[] = [];
    const spawnMeteor = (showerBurst = false) => {
      const startX = width * (0.1 + Math.random() * 0.88);
      const startY = height * (Math.random() * 0.25);
      const speedMult = showerBurst ? 1.25 : 1;
      meteors.push({
        x: startX,
        y: startY,
        vx: -(6.5 + Math.random() * 4.5) * speedMult,
        vy: (3.2 + Math.random() * 2.6) * speedMult,
        length: 65 + Math.random() * 65,
        alpha: 0.95,
        width: 1.4 + Math.random() * 1.2,
        color: METEOR_COLORS[Math.floor(Math.random() * METEOR_COLORS.length)],
      });
    };

    const meteorInterval = setInterval(() => {
      const cap = boostRef.current ? 5 : 3;
      if (meteors.length < cap) {
        spawnMeteor(boostRef.current);
      }
    }, 1500);

    setTimeout(() => spawnMeteor(false), 600);

    // Trigger Hyperspace + Meteor Shower burst on demand or 'W' key
    const triggerHyperspace = () => {
      warpBurstTimer = 110; // ~1.8s Star Wars lightspeed streak surge
      for (let i = 0; i < 4; i++) {
        setTimeout(() => spawnMeteor(true), i * 160);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key.toLowerCase() === 'w') {
        triggerHyperspace();
      }
    };

    window.addEventListener('trigger-hyperspace', triggerHyperspace);
    window.addEventListener('keydown', onKeyDown);

    // Cached nebula gradients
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
      coreGradNormal.addColorStop(0, 'rgba(168, 85, 247, 0.13)');
      coreGradNormal.addColorStop(0.4, 'rgba(34, 211, 238, 0.08)');
      coreGradNormal.addColorStop(1, 'rgba(0, 0, 0, 0)');

      coreGradBoost = ctx.createRadialGradient(gx, gy, 2, gx, gy, coreRadius);
      coreGradBoost.addColorStop(0, 'rgba(232, 121, 249, 0.24)');
      coreGradBoost.addColorStop(0.4, 'rgba(34, 211, 238, 0.15)');
      coreGradBoost.addColorStop(1, 'rgba(0, 0, 0, 0)');
    };
    buildNebulaGradients();

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      buildNebulaGradients();
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseOffsetX = ((e.clientX / width) - 0.5) * 26;
      mouseOffsetY = ((e.clientY / height) - 0.5) * 26;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      if (warpBurstTimer > 0) warpBurstTimer -= 1;

      const cx = width * 0.5 - mouseOffsetX;
      const cy = height * 0.45 - mouseOffsetY;

      // Speed: gentle cosmic cruise normally, Star Wars lightspeed during warpBurst or Galaxy mode!
      const speed = warpBurstTimer > 0 ? 22 : boostRef.current ? 5.2 : 1.9;

      // 1. Draw 3D Star Wars Warp Stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.pz = s.z;
        s.z -= speed;

        if (s.z <= 1) {
          stars[i] = makeStar(false);
          continue;
        }

        const sx = cx + (s.x / s.z) * (width * 0.42);
        const sy = cy + (s.y / s.z) * (width * 0.42);
        const px = cx + (s.x / s.pz) * (width * 0.42);
        const py = cy + (s.y / s.pz) * (width * 0.42);

        if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) {
          stars[i] = makeStar(false);
          continue;
        }

        const depthRatio = 1 - s.z / width;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = s.color;
        ctx.lineWidth = Math.max(0.7, depthRatio * (warpBurstTimer > 0 ? 2.4 : 1.7));
        ctx.globalAlpha = Math.min(0.95, 0.25 + depthRatio * 0.75);
        ctx.stroke();
      }

      // 2. Draw Tilted 4-Arm Spiral Galaxy
      galaxyRotation += boostRef.current ? 0.0022 : 0.0012;
      ctx.globalAlpha = 1;
      ctx.fillStyle = boostRef.current ? coreGradBoost : coreGradNormal;
      ctx.beginPath();
      ctx.arc(gx, gy, coreRadius, 0, Math.PI * 2);
      ctx.fill();

      const scaleFactor = width < 768 ? 0.58 : 1;
      for (const dot of spiralDots) {
        const a = dot.angle + galaxyRotation;
        const dx = Math.cos(a) * dot.radius * scaleFactor;
        const dy = Math.sin(a) * dot.radius * scaleFactor * 0.54;
        const rx = dx * 0.95 - dy * -0.31;
        const ry = dx * -0.31 + dy * 0.95;

        ctx.beginPath();
        ctx.arc(gx + rx, gy + ry, dot.size, 0, Math.PI * 2);
        ctx.fillStyle = dot.color;
        ctx.globalAlpha = boostRef.current ? Math.min(1, dot.alpha * 1.4) : dot.alpha * 0.72;
        ctx.fill();
      }

      // 3. Draw Meteor Shower Streaks
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.alpha -= 0.014;

        if (m.alpha <= 0 || m.x < -120 || m.y > height + 120) {
          meteors.splice(i, 1);
          continue;
        }

        const tailX = m.x - m.vx * (m.length / 8);
        const tailY = m.y - m.vy * (m.length / 8);
        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.28, m.color);
        grad.addColorStop(1, 'rgba(0,0,0,0)');

        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = m.width;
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
      window.removeEventListener('trigger-hyperspace', triggerHyperspace);
      window.removeEventListener('keydown', onKeyDown);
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

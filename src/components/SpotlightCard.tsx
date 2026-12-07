import { useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  delay?: number;
  tilt?: boolean;
}

export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(34, 211, 238, 0.18)',
  delay = 0,
  tilt = true,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [3, -3]);
  const rotateY = useTransform(smoothX, [0, 1], [-3, 3]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    setCoords({ x: px, y: py });
    if (tilt) {
      mouseX.set(px / rect.width);
      mouseY.set(py / rect.height);
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      style={tilt ? { rotateX, rotateY } : undefined}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative h-full min-w-0 rounded-2xl p-[1px] bg-gradient-to-br from-cyan-400/25 via-fuchsia-400/20 to-amber-400/25 hover:from-cyan-400/80 hover:via-yellow-300/70 hover:via-pink-400/75 hover:to-violet-400/80 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
    >
      {/* Animated mouse-tracking border glow */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, rgba(34,211,238,0.55), rgba(232,121,249,0.35), transparent 55%)`,
        }}
      />

      {/* Inner glass surface (never hides outer 1px gradient border!) */}
      <div
        className={`relative h-full w-full overflow-hidden rounded-[15px] bg-[#090e1b]/95 backdrop-blur-xl ${className}`}
      >
        {/* Top specular edge sheen */}
        <div
          className="pointer-events-none absolute top-0 left-6 right-6 h-[1px] transition-opacity duration-300"
          style={{
            opacity: hovered ? 0.95 : 0.28,
            background:
              'linear-gradient(90deg, transparent, rgba(103, 232, 249, 0.75), rgba(232, 121, 249, 0.6), transparent)',
          }}
        />

        {/* HUD corner brackets on hover */}
        <span
          className={`pointer-events-none absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l rounded-tl transition-opacity duration-300 ${
            hovered ? 'opacity-90 border-cyan-400' : 'opacity-0'
          }`}
        />
        <span
          className={`pointer-events-none absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r rounded-tr transition-opacity duration-300 ${
            hovered ? 'opacity-90 border-fuchsia-400' : 'opacity-0'
          }`}
        />
        <span
          className={`pointer-events-none absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b border-l rounded-bl transition-opacity duration-300 ${
            hovered ? 'opacity-90 border-emerald-400' : 'opacity-0'
          }`}
        />
        <span
          className={`pointer-events-none absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r rounded-br transition-opacity duration-300 ${
            hovered ? 'opacity-90 border-amber-400' : 'opacity-0'
          }`}
        />

        {/* Inner surface spotlight */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(480px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 45%)`,
          }}
        />

        <div className="relative z-10 h-full">{children}</div>
      </div>
    </motion.div>
  );
}

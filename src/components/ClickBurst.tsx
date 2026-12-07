import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFestival } from '../context/FestivalContext';

interface Burst {
  id: number;
  x: number;
  y: number;
}

export function ClickBurst() {
  const { festival } = useFestival();
  const [bursts, setBursts] = useState<Burst[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handlePointerDown = (e: PointerEvent) => {
      const id = Date.now() + Math.random();
      setBursts((prev) => [...prev.slice(-5), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 700);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  const colors = festival.sparkColors;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[85] overflow-hidden">
      <AnimatePresence>
        {bursts.map((burst) => (
          <div
            key={burst.id}
            style={{ left: burst.x, top: burst.y }}
            className="fixed -translate-x-1/2 -translate-y-1/2"
          >
            <motion.span
              initial={{ scale: 0.2, opacity: 0.9 }}
              animate={{ scale: 3.1, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.58, ease: 'easeOut' }}
              className="block w-8 h-8 rounded-full border-2 border-fuchsia-400/80"
            />

            {colors.map((color, idx) => {
              const angle = ((idx * 360) / colors.length) * (Math.PI / 180);
              const dx = Math.cos(angle) * 38;
              const dy = Math.sin(angle) * 38;
              return (
                <motion.span
                  key={color + idx}
                  initial={{ x: 0, y: 0, scale: 1.1, rotate: 0, opacity: 1 }}
                  animate={{ x: dx, y: dy, scale: 0.2, rotate: 135, opacity: 0 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  style={{ backgroundColor: color }}
                  className="absolute top-1/2 left-1/2 w-2 h-2 rounded-[2px] -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_currentColor]"
                />
              );
            })}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}

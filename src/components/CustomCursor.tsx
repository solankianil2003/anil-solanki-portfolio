import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 450, damping: 32 });
  const springY = useSpring(cursorY, { stiffness: 450, damping: 32 });

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReduced) return;

    const move = (e: MouseEvent) => {
      setVisible(true);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, input, textarea, [data-cursor="hover"]');
      setHovered(Boolean(interactive));
    };

    const leave = () => setVisible(false);

    window.addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
    };
  }, [cursorX, cursorY]);

  if (!visible) return null;

  return (
    <>
      {/* Outer smooth spring ring */}
      <motion.div
        aria-hidden="true"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hovered ? 44 : 28,
          height: hovered ? 44 : 28,
          borderColor: hovered ? 'rgba(52, 211, 153, 0.75)' : 'rgba(34, 211, 238, 0.45)',
          backgroundColor: hovered ? 'rgba(34, 211, 238, 0.08)' : 'transparent',
        }}
        transition={{ duration: 0.18 }}
        className="hidden lg:block fixed top-0 left-0 rounded-full border pointer-events-none z-[90]"
      />
      {/* Inner precision dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{ scale: hovered ? 0.5 : 1 }}
        className="hidden lg:block fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-cyan-300 pointer-events-none z-[90]"
      />
    </>
  );
}

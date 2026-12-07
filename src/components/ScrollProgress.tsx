import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const SECTIONS = [
  { id: 'hero', label: 'Overview', dot: 'bg-cyan-400' },
  { id: 'competencies', label: 'Blueprint', dot: 'bg-emerald-400' },
  { id: 'skills', label: 'Stack', dot: 'bg-violet-400' },
  { id: 'work', label: 'Work', dot: 'bg-fuchsia-400' },
  { id: 'journey', label: 'Journey', dot: 'bg-amber-400' },
  { id: 'contact', label: 'Contact', dot: 'bg-rose-400' },
];

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const [showTop, setShowTop] = useState(false);
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 450);

      const offsets = SECTIONS.map((s) => {
        const el = document.getElementById(s.id);
        if (!el) return { id: s.id, dist: Infinity };
        return { id: s.id, dist: Math.abs(el.getBoundingClientRect().top - 220) };
      });
      offsets.sort((a, b) => a.dist - b.dist);
      if (offsets[0]) setActiveId(offsets[0].id);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 bg-gradient-to-r from-cyan-400 via-emerald-400 via-violet-500 via-fuchsia-500 to-amber-400 shadow-[0_0_16px_rgba(232,121,249,0.7)]"
      />

      {/* Floating Side Section Indicator Rail */}
      <nav
        aria-label="Section progress"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col gap-3 glass-panel px-2.5 py-3.5 rounded-full border border-white/10"
      >
        {SECTIONS.map((s) => {
          const active = activeId === s.id;
          return (
            <button
              key={s.id}
              onClick={() =>
                document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' })
              }
              title={s.label}
              className="group relative flex items-center justify-center p-1"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active
                    ? `w-3 h-3 ${s.dot} shadow-[0_0_12px_currentColor]`
                    : 'w-2 h-2 bg-white/25 group-hover:bg-white/60'
                }`}
              />
              <span className="pointer-events-none absolute right-8 px-2.5 py-1 rounded-lg bg-[#0c1120] border border-white/15 font-mono text-[10px] text-white opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all whitespace-nowrap">
                {s.label}
              </span>
            </button>
          );
        })}
      </nav>

      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 20, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.85 }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.94 }}
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="fixed bottom-24 md:bottom-6 right-4 md:right-6 z-40 p-3 rounded-full bg-gradient-to-tr from-cyan-400 via-violet-500 to-fuchsia-500 text-white shadow-[0_8px_32px_rgba(168,85,247,0.5)] hover:shadow-[0_8px_40px_rgba(34,211,238,0.65)] transition-shadow"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

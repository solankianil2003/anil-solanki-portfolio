import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Command, Home, Layers, Mail } from 'lucide-react';

const DOCK_ITEMS = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'skills', label: 'Stack', icon: Code2 },
  { id: 'work', label: 'Work', icon: Layers },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export function MobileDock({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      const offsets = DOCK_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, dist: Infinity };
        return { id: item.id, dist: Math.abs(el.getBoundingClientRect().top - 220) };
      });
      offsets.sort((a, b) => a.dist - b.dist);
      if (offsets[0]) setActiveId(offsets[0].id);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="md:hidden fixed bottom-3 inset-x-0 z-40 px-3 flex justify-center pointer-events-none">
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto w-full max-w-sm p-[1px] rounded-2xl bg-gradient-to-r from-cyan-400/60 via-fuchsia-500/60 to-amber-400/60 shadow-[0_14px_40px_rgba(0,0,0,0.8)]"
      >
        <div className="grid grid-cols-5 gap-1 px-1.5 py-1.5 rounded-[15px] bg-[#070b15]/95 backdrop-blur-xl">
          {DOCK_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => jump(item.id)}
                className={`relative flex flex-col items-center justify-center py-1.5 px-1 rounded-xl text-[10px] font-mono transition-colors ${
                  active ? 'text-white' : 'text-slate-400'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-dock-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400/20 via-violet-500/20 to-fuchsia-500/20 border border-cyan-400/40 -z-10"
                  />
                )}
                <Icon className={`w-4 h-4 mb-0.5 ${active ? 'text-cyan-300' : ''}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}

          <button
            onClick={onOpenPalette}
            aria-label="Open command menu"
            className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl text-[10px] font-mono text-fuchsia-300 bg-fuchsia-500/15 border border-fuchsia-400/35"
          >
            <Command className="w-4 h-4 mb-0.5" />
            <span>Menu</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}

import { motion } from 'framer-motion';
import { Rocket, Sparkles } from 'lucide-react';
import { FESTIVALS, useFestival, type FestivalId } from '../context/FestivalContext';

export function FestivalSwitcher() {
  const { festival, setFestivalId } = useFestival();

  const triggerSalvo = () => {
    window.dispatchEvent(new CustomEvent('launch-cracker-salvo'));
  };

  const handleSelect = (id: FestivalId) => {
    setFestivalId(id);
    if (id === 'diwali' || id === 'newyear' || id === 'all') {
      triggerSalvo();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.85 }}
      className="pt-2 space-y-2"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
        <span className="inline-flex items-center gap-1.5 text-slate-300">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Festival Motion Theme:</span>
          <span className="text-cyan-300 font-semibold">{festival.name}</span>
        </span>

        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          onClick={triggerSalvo}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-400/20 via-rose-500/20 to-fuchsia-500/20 border border-amber-400/40 text-amber-200 hover:border-amber-300 transition-colors"
        >
          <Rocket className="w-3 h-3 text-amber-300" />
          <span>Launch Crackers</span>
        </motion.button>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {FESTIVALS.map((item) => {
          const active = festival.id === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-[11px] transition-all border ${
                active
                  ? `bg-gradient-to-r ${item.pillGradient} text-slate-950 font-bold border-transparent shadow-lg`
                  : 'bg-white/[0.04] text-slate-300 border-white/10 hover:border-white/25 hover:text-white'
              }`}
            >
              <span>{item.name}</span>
              <span
                className={`text-[9px] px-1.5 py-0.2 rounded ${
                  active
                    ? 'bg-black/20 text-slate-950'
                    : 'bg-white/[0.06] text-slate-400'
                }`}
              >
                {item.region}
              </span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}

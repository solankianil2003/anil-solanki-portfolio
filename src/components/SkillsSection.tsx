import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2 } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/resumeData';
import { SpotlightCard } from './SpotlightCard';

const DOMAIN_THEME: Record<
  string,
  {
    badge: string;
    pillHover: string;
    spotlight: string;
    dot: string;
  }
> = {
  languages: {
    badge: 'from-cyan-400 to-sky-500 text-slate-950',
    pillHover: 'hover:border-cyan-400/50 hover:bg-cyan-400/15 hover:text-cyan-200',
    spotlight: 'rgba(34, 211, 238, 0.2)',
    dot: 'bg-cyan-400',
  },
  frontend: {
    badge: 'from-emerald-400 to-teal-500 text-slate-950',
    pillHover: 'hover:border-emerald-400/50 hover:bg-emerald-400/15 hover:text-emerald-200',
    spotlight: 'rgba(52, 211, 153, 0.2)',
    dot: 'bg-emerald-400',
  },
  backend: {
    badge: 'from-violet-400 to-indigo-500 text-white',
    pillHover: 'hover:border-violet-400/50 hover:bg-violet-400/15 hover:text-violet-200',
    spotlight: 'rgba(139, 92, 246, 0.22)',
    dot: 'bg-violet-400',
  },
  'queues-media': {
    badge: 'from-amber-400 to-orange-500 text-slate-950',
    pillHover: 'hover:border-amber-400/50 hover:bg-amber-400/15 hover:text-amber-200',
    spotlight: 'rgba(251, 191, 36, 0.2)',
    dot: 'bg-amber-400',
  },
  'cloud-payments': {
    badge: 'from-sky-400 to-cyan-500 text-slate-950',
    pillHover: 'hover:border-sky-400/50 hover:bg-sky-400/15 hover:text-sky-200',
    spotlight: 'rgba(56, 189, 248, 0.2)',
    dot: 'bg-sky-400',
  },
  'apis-ai': {
    badge: 'from-fuchsia-400 to-pink-500 text-white',
    pillHover: 'hover:border-fuchsia-400/50 hover:bg-fuchsia-400/15 hover:text-fuchsia-200',
    spotlight: 'rgba(232, 121, 249, 0.22)',
    dot: 'bg-fuchsia-400',
  },
  devops: {
    badge: 'from-rose-400 to-pink-500 text-white',
    pillHover: 'hover:border-rose-400/50 hover:bg-rose-400/15 hover:text-rose-200',
    spotlight: 'rgba(251, 113, 133, 0.2)',
    dot: 'bg-rose-400',
  },
};

export function SkillsSection() {
  const [selectedDomain, setSelectedDomain] = useState<string>('all');

  const visibleCategories =
    selectedDomain === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedDomain);

  return (
    <section id="skills" className="relative py-24 sm:py-32 px-4 sm:px-6">
      {/* Background vibrant aura */}
      <div className="pointer-events-none absolute top-24 right-0 w-[440px] h-[440px] rounded-full bg-gradient-to-tr from-violet-600/15 via-fuchsia-500/10 to-transparent blur-[130px]" />

      <div className="mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-400/15 to-cyan-400/15 border border-emerald-400/30 text-emerald-300 font-mono text-xs"
            >
              <Code2 className="w-3.5 h-3.5 text-cyan-300" />
              <span>TECHNICAL STACK MATRIX</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: 0.06 }}
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
            >
              Tools & Technologies across{' '}
              <span className="text-gradient-cyan">every layer.</span>
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="origin-left h-[2px] w-28 bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400 rounded-full"
            />
          </div>

          <p className="text-sm text-slate-400 font-mono">
            Filter by engineering domain
          </p>
        </div>

        {/* Interactive Colorful Domain Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          className="flex flex-wrap gap-2 mb-8"
        >
          <button
            onClick={() => setSelectedDomain('all')}
            className={`px-3.5 py-1.5 rounded-xl font-mono text-xs transition-all border ${
              selectedDomain === 'all'
                ? 'bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400 text-slate-950 font-bold border-transparent shadow-[0_0_24px_rgba(168,85,247,0.35)]'
                : 'bg-white/[0.03] text-slate-300 border-white/10 hover:border-white/25'
            }`}
          >
            All Domains ({SKILL_CATEGORIES.length})
          </button>
          {SKILL_CATEGORIES.map((cat) => {
            const theme = DOMAIN_THEME[cat.id] ?? DOMAIN_THEME.languages;
            const active = selectedDomain === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedDomain(cat.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-mono text-xs transition-all border ${
                  active
                    ? `bg-gradient-to-r ${theme.badge} font-bold border-transparent shadow-lg`
                    : 'bg-white/[0.03] text-slate-300 border-white/10 hover:border-white/25'
                }`}
              >
                {!active && <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />}
                <span>{cat.domain}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Bento Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => {
              const theme = DOMAIN_THEME[category.id] ?? DOMAIN_THEME.languages;
              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="min-w-0"
                >
                  <SpotlightCard
                    spotlightColor={theme.spotlight}
                    className="p-6 h-full flex flex-col justify-between"
                  >
                    <div>
                      <div
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-gradient-to-r ${theme.badge} font-mono text-xs font-bold mb-3 shadow-sm`}
                      >
                        <span>{category.domain}</span>
                      </div>
                      <p className="text-xs text-slate-400 mb-5 leading-relaxed">
                        {category.tagline}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.items.map((tech, pillIdx) => (
                        <motion.span
                          key={tech}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: pillIdx * 0.025 }}
                          whileHover={{ y: -3, scale: 1.07 }}
                          className={`px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.04] border border-white/[0.09] text-slate-200 transition-colors cursor-default ${theme.pillHover}`}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

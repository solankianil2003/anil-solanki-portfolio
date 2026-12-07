import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, FolderGit2, GraduationCap, Compass } from 'lucide-react';
import { TIMELINE } from '../data/resumeData';

export function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 75%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const getStyle = (type: 'Work' | 'Project' | 'Education') => {
    if (type === 'Work') {
      return {
        icon: Briefcase,
        ring: 'border-cyan-400 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.5)]',
        badge: 'bg-gradient-to-r from-cyan-400 to-sky-500 text-slate-950 font-bold',
        dot: 'bg-cyan-400',
      };
    }
    if (type === 'Project') {
      return {
        icon: FolderGit2,
        ring: 'border-emerald-400 text-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.5)]',
        badge: 'bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-bold',
        dot: 'bg-emerald-400',
      };
    }
    return {
      icon: GraduationCap,
      ring: 'border-fuchsia-400 text-fuchsia-300 shadow-[0_0_20px_rgba(232,121,249,0.5)]',
      badge: 'bg-gradient-to-r from-violet-400 to-fuchsia-500 text-white font-bold',
      dot: 'bg-fuchsia-400',
    };
  };

  return (
    <section id="journey" ref={sectionRef} className="relative py-24 sm:py-32 px-4 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="text-center space-y-3 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400/15 to-fuchsia-500/15 border border-amber-400/30 text-amber-200 font-mono text-xs"
          >
            <Compass className="w-3.5 h-3.5 text-fuchsia-300" />
            <span>EXPERIENCE & EDUCATION</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.06 }}
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            Engineering <span className="text-gradient-cyan">Journey.</span>
          </motion.h2>
        </div>

        <div className="relative pl-10 sm:pl-14">
          <div className="absolute left-[15px] sm:left-[19px] top-2 bottom-2 w-[2px] bg-white/10 rounded-full" />

          {/* Rainbow scroll-drawn neon beam */}
          <motion.div
            style={{ scaleY: lineScaleY }}
            className="origin-top absolute left-[15px] sm:left-[19px] top-2 bottom-2 w-[2px] sm:w-[3px] bg-gradient-to-b from-cyan-400 via-emerald-400 via-violet-500 to-fuchsia-500 rounded-full shadow-[0_0_16px_rgba(232,121,249,0.65)]"
          />

          <div className="space-y-8 sm:space-y-10">
            {TIMELINE.map((entry, idx) => {
              const style = getStyle(entry.type);
              const Icon = style.icon;
              return (
                <motion.div
                  key={entry.title}
                  initial={{ opacity: 0, x: -24, scale: 0.97 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, delay: idx * 0.09 }}
                  className="relative"
                >
                  {/* Animated Milestone Node dead-center on beam with pulsing sonar halo */}
                  <motion.div
                    whileInView={{ scale: [0.8, 1.15, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className={`absolute -left-10 sm:-left-14 top-1.5 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#090d18] border-2 flex items-center justify-center ${style.ring}`}
                  >
                    <motion.span
                      animate={{ scale: [1, 1.6, 1], opacity: [0.55, 0, 0.55] }}
                      transition={{ duration: 2.4, delay: idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                      className={`pointer-events-none absolute inset-0 rounded-full border ${style.ring}`}
                    />
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 relative z-10" />
                  </motion.div>

                  <div className="relative p-[1px] rounded-2xl bg-gradient-to-br from-white/20 via-white/[0.06] to-white/15 hover:from-cyan-400/50 hover:via-fuchsia-400/40 hover:to-amber-400/50 transition-all duration-300 shadow-lg">
                    <div className="rounded-[15px] bg-[#090e1b]/95 backdrop-blur-xl p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className={`font-mono text-xs px-2.5 py-1 rounded-md ${style.badge}`}>
                          {entry.type}
                        </span>
                        <span className="font-mono text-xs text-slate-300">{entry.period}</span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-white mt-2">
                        {entry.title}
                      </h3>
                      <p className="text-sm text-cyan-200/80 mb-4">{entry.subtitle}</p>

                      <ul className="space-y-2">
                        {entry.points.map((pt) => (
                          <li key={pt} className="text-sm text-slate-300 flex items-start gap-2.5">
                            <span className={`w-1.5 h-1.5 rounded-full ${style.dot} mt-2 shrink-0`} />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

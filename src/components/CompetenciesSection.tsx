import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { Cpu, ShieldCheck, Layers, ServerCog, Sparkles } from 'lucide-react';
import { CORE_COMPETENCIES } from '../data/resumeData';
import { SpotlightCard } from './SpotlightCard';

const BLUEPRINT_VIEWS = [
  {
    id: 'e2e-ts',
    file: 'packages/shared-contracts/schema.ts',
    icon: Layers,
    badge: 'Strict End-to-End Typing',
    accentBorder: 'border-cyan-400/35 shadow-[0_0_40px_rgba(34,211,238,0.12)]',
    accentText: 'text-cyan-300',
    accentGradient: 'from-cyan-400 to-sky-500',
    spotlight: 'rgba(34, 211, 238, 0.2)',
    lines: [
      'React 18 + Redux Toolkit + MUI v6',
      '  ↳ Formik & Yup client validation',
      '  ↳ Joi + Mongoose schema contracts',
      '  ↳ amqplib typed RabbitMQ payloads',
    ],
    metricLabel: 'Architecture Scope',
    metricValue: 'SPA → REST → Worker',
  },
  {
    id: 'media-pipelines',
    file: 'workers/media-renderer.worker.ts',
    icon: Sparkles,
    badge: 'Headless Media & Font Pipeline',
    accentBorder: 'border-emerald-400/35 shadow-[0_0_40px_rgba(52,211,153,0.12)]',
    accentText: 'text-emerald-300',
    accentGradient: 'from-emerald-400 to-teal-500',
    spotlight: 'rgba(52, 211, 153, 0.2)',
    lines: [
      '1. Sharp: Resize & optimize brand logos',
      '2. fonteditor-core + opentype.js → WOFF2',
      '3. Puppeteer: Headless Chrome Story PNG',
      '4. @aws-sdk/client-s3 → Cloudflare R2',
    ],
    metricLabel: 'Output Format',
    metricValue: 'WOFF2 + PNG / Story',
  },
  {
    id: 'timezone-oauth',
    file: 'services/scheduler-oauth.service.ts',
    icon: ShieldCheck,
    badge: 'Cross-TZ & Rate-Limit Guard',
    accentBorder: 'border-fuchsia-400/35 shadow-[0_0_40px_rgba(232,121,249,0.12)]',
    accentText: 'text-fuchsia-300',
    accentGradient: 'from-violet-400 to-fuchsia-500',
    spotlight: 'rgba(232, 121, 249, 0.2)',
    lines: [
      'Moment Timezone + Day.js UTC normalization',
      'Node Crypto AES OAuth token encryption',
      'Redis (ioredis) + node-cron dispatch locks',
      'Dead-letter & retry queues for Graph APIs',
    ],
    metricLabel: 'Target Channels',
    metricValue: 'FB · IG · LinkedIn · GBP',
  },
  {
    id: 'pm2-ops',
    file: 'ecosystem.config.cjs',
    icon: ServerCog,
    badge: 'Multi-Service Orchestration',
    accentBorder: 'border-amber-400/35 shadow-[0_0_40px_rgba(251,191,36,0.12)]',
    accentText: 'text-amber-300',
    accentGradient: 'from-amber-400 to-rose-500',
    spotlight: 'rgba(251, 191, 36, 0.2)',
    lines: [
      'pm2-api-gateway      [cluster · prod/stage]',
      'pm2-rabbitmq-media   [worker  · online]',
      'pm2-cron-scheduler   [fork    · online]',
      'Winston JSON structured logs & Stripe hooks',
    ],
    metricLabel: 'Deployment Environments',
    metricValue: 'Staging & Production',
  },
];

export function CompetenciesSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      const idx = Math.min(
        CORE_COMPETENCIES.length - 1,
        Math.max(0, Math.floor(latest * CORE_COMPETENCIES.length))
      );
      setActiveIndex(idx);
    });
  }, [scrollYProgress]);

  const activeBlueprint = BLUEPRINT_VIEWS[activeIndex];
  const BlueprintIcon = activeBlueprint.icon;

  return (
    <section
      id="competencies"
      ref={containerRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Interactive Blueprint Console */}
          <div className="lg:col-span-5 min-w-0 lg:sticky lg:top-24 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-400/15 to-violet-500/15 border border-cyan-400/30 text-cyan-200 font-mono text-xs"
            >
              <Cpu className="w-3.5 h-3.5 text-fuchsia-300" />
              <span>ARCHITECTURE BLUEPRINT</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: 0.06 }}
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight"
            >
              Built for reliability across{' '}
              <span className="text-gradient-cyan">UI, APIs & async workers.</span>
            </motion.h2>

            {/* Live Color-Morphing Blueprint Inspector */}
            <div
              className={`glass-panel rounded-2xl p-5 border transition-all duration-500 overflow-hidden ${activeBlueprint.accentBorder}`}
            >
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10">
                <span className="font-mono text-[11px] text-slate-300 truncate">
                  {activeBlueprint.file}
                </span>
                <span
                  className={`font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-gradient-to-r ${activeBlueprint.accentGradient} text-slate-950 font-bold shrink-0`}
                >
                  0{activeIndex + 1} / 0{CORE_COMPETENCIES.length}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeBlueprint.id}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4"
                >
                  <div className={`flex items-center gap-2.5 font-mono text-xs ${activeBlueprint.accentText}`}>
                    <BlueprintIcon className="w-4 h-4" />
                    <span className="font-semibold">{activeBlueprint.badge}</span>
                  </div>

                  <div className="rounded-xl bg-black/55 border border-white/[0.08] p-3.5 space-y-2 font-mono text-xs text-slate-100">
                    {activeBlueprint.lines.map((line, i) => (
                      <motion.div
                        key={line}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-center gap-2"
                      >
                        <span className={`${activeBlueprint.accentText} opacity-60 select-none`}>
                          0{i + 1}
                        </span>
                        <span className="truncate">{line}</span>
                        {i === activeBlueprint.lines.length - 1 && (
                          <motion.span
                            animate={{ opacity: [1, 0, 1] }}
                            transition={{ duration: 0.9, repeat: Infinity }}
                            className={`inline-block w-1.5 h-3.5 rounded-sm ${activeBlueprint.accentText} bg-current shrink-0`}
                          />
                        )}
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-1 font-mono text-[11px]">
                    <span className="text-slate-400">{activeBlueprint.metricLabel}</span>
                    <span className={`${activeBlueprint.accentText} font-semibold`}>
                      {activeBlueprint.metricValue}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Step progress indicator */}
              <div className="grid grid-cols-4 gap-2 mt-4 pt-3 border-t border-white/10">
                {BLUEPRINT_VIEWS.map((view, idx) => (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Select pillar ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      activeIndex === idx
                        ? `bg-gradient-to-r ${view.accentGradient}`
                        : 'bg-white/10 hover:bg-white/25'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Scrolling Right Column */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
            {CORE_COMPETENCIES.map((item, idx) => {
              const isFocused = activeIndex === idx;
              const view = BLUEPRINT_VIEWS[idx];
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <SpotlightCard
                    delay={idx * 0.06}
                    spotlightColor={view.spotlight}
                    className={`p-6 sm:p-7 group transition-all ${
                      isFocused ? view.accentBorder : ''
                    }`}
                  >
                    <div className="flex items-start gap-4 sm:gap-5">
                      <span
                        className={`font-mono text-sm font-bold px-3 py-1.5 rounded-xl shrink-0 transition-all ${
                          isFocused
                            ? `bg-gradient-to-br ${view.accentGradient} text-slate-950 shadow-lg`
                            : 'bg-white/[0.06] border border-white/10 text-slate-400'
                        }`}
                      >
                        {item.index}
                      </span>
                      <div className="space-y-3">
                        <h3 className="font-display text-xl font-semibold text-white group-hover:text-cyan-200 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed">
                          {item.description}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-1">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-slate-200"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

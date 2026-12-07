import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Box,
  CheckCircle2,
  GitBranch,
  Layers,
  Sparkles,
  Workflow,
  X,
} from 'lucide-react';
import { CASE_STUDIES, type ProjectCaseStudy } from '../data/resumeData';
import { SpotlightCard } from './SpotlightCard';
import { ScrambleText } from './ScrambleText';

function ProjectVisualPreview({ id }: { id: string }) {
  if (id === 'saas-automation') {
    return (
      <div className="relative h-48 rounded-xl bg-gradient-to-br from-[#091122] via-[#0c1020] to-[#1a0d26] border border-cyan-400/20 p-3.5 mb-6 overflow-hidden">
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-300 mb-3">
          <span className="text-cyan-300">fabric.template.canvas</span>
          <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-cyan-400/20 to-fuchsia-500/20 border border-cyan-400/30 text-cyan-200">
            Puppeteer + Gemini AI
          </span>
        </div>

        <div className="grid grid-cols-12 gap-2.5 h-32">
          {/* Mini sidebar (hidden on narrow mobile for spacious canvas) */}
          <div className="hidden sm:block sm:col-span-3 rounded-lg bg-white/[0.04] border border-white/10 p-2 space-y-2">
            <div className="h-2.5 w-10 rounded bg-gradient-to-r from-cyan-400 to-emerald-400" />
            <div className="h-1.5 w-full rounded bg-violet-400/30" />
            <div className="h-1.5 w-4/5 rounded bg-fuchsia-400/30" />
            <div className="h-1.5 w-3/4 rounded bg-amber-400/30" />
          </div>

          {/* Mini Fabric.js canvas with Graphic-Designer Bezier Handles */}
          <div className="col-span-8 sm:col-span-6 rounded-lg bg-gradient-to-br from-cyan-500/15 via-violet-500/15 to-fuchsia-500/15 border border-fuchsia-400/30 p-2.5 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] text-fuchsia-200">WOFF2 + Logo</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            </div>
            <motion.div
              animate={{ scale: [1, 1.04, 1], borderColor: ['rgba(34,211,238,0.55)', 'rgba(232,121,249,0.75)', 'rgba(34,211,238,0.55)'] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="relative rounded-lg border border-dashed p-2 bg-black/45"
            >
              {/* Designer Anchor Handles */}
              <span className="absolute -top-1 -left-1 w-2 h-2 bg-cyan-400 rounded-[2px]" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-fuchsia-400 rounded-[2px]" />
              <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-emerald-400 rounded-[2px]" />
              <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-amber-400 rounded-[2px]" />
              <div className="h-2 w-16 rounded bg-gradient-to-r from-white to-cyan-200 mb-1.5" />
              <div className="h-1.5 w-24 rounded bg-gradient-to-r from-fuchsia-400 to-amber-300" />
            </motion.div>
            <div className="flex gap-1.5">
              <span className="h-1.5 w-6 rounded bg-emerald-400/80" />
              <span className="h-1.5 w-6 rounded bg-violet-400/80" />
              <span className="h-1.5 w-6 rounded bg-amber-400/80" />
            </div>
          </div>

          {/* Mini Queue status with flying packet indicator */}
          <div className="col-span-4 sm:col-span-3 rounded-lg bg-white/[0.04] border border-amber-400/25 p-2 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between">
              <motion.div
                animate={{ rotate: [0, 8, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Workflow className="w-4 h-4 text-amber-300" />
              </motion.div>
              <motion.span
                animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]"
              />
            </div>
            <div className="space-y-1.5">
              <motion.div
                animate={{ scaleX: [0.7, 1, 0.7] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="origin-left h-1.5 w-full rounded bg-gradient-to-r from-emerald-400 to-cyan-400"
              />
              <motion.div
                animate={{ scaleX: [1, 0.65, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="origin-left h-1.5 w-3/4 rounded bg-gradient-to-r from-amber-400 to-rose-400"
              />
              <span className="block font-mono text-[8px] text-emerald-300">R2 Synced</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-48 rounded-xl bg-gradient-to-br from-[#071614] via-[#0a1220] to-[#11122a] border border-emerald-400/20 p-3.5 mb-6 overflow-hidden">
      <div className="flex items-center justify-between text-[10px] font-mono text-slate-300 mb-3">
        <span className="text-emerald-300">polyforge.marketplace</span>
        <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-emerald-400/20 to-cyan-400/20 border border-emerald-400/30 text-emerald-200">
          R2 + Stripe
        </span>
      </div>

      <div className="grid grid-cols-12 gap-2.5 h-32">
        {/* 3D Isometric Cube Mockup with Radar Ring */}
        <div className="col-span-5 rounded-lg bg-gradient-to-br from-emerald-500/20 via-cyan-500/10 to-violet-500/15 border border-emerald-400/30 flex flex-col items-center justify-center relative overflow-hidden">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute w-20 h-20 rounded-full border border-dashed border-emerald-400/40"
          />
          <motion.div
            animate={{ rotateY: [0, 360], scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="relative z-10 text-emerald-300 drop-shadow-[0_0_12px_rgba(52,211,153,0.6)]"
          >
            <Box className="w-10 h-10 stroke-[1.6]" />
          </motion.div>
          <span className="relative z-10 font-mono text-[9px] text-cyan-200 mt-2">3D / 2D Asset</span>
        </div>

        {/* Storefront Cards */}
        <div className="col-span-7 flex flex-col justify-between gap-2">
          <div className="rounded-lg bg-white/[0.05] border border-emerald-400/25 p-2.5 flex items-center justify-between">
            <div>
              <div className="h-2 w-20 rounded bg-gradient-to-r from-white to-emerald-200 mb-1.5" />
              <div className="h-1.5 w-12 rounded bg-cyan-400/60" />
            </div>
            <motion.span
              animate={{ scale: [1, 1.07, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="font-mono text-[9px] px-2 py-1 rounded bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-bold"
            >
              Stripe Pay
            </motion.span>
          </div>
          <div className="rounded-lg bg-white/[0.04] border border-violet-400/25 p-2.5 flex items-center justify-between">
            <div className="space-y-1.5">
              <div className="h-1.5 w-24 rounded bg-violet-300/60" />
              <div className="h-1.5 w-16 rounded bg-fuchsia-400/60" />
            </div>
            <span className="font-mono text-[9px] text-violet-300">S3 / R2</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WorkSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [modalTab, setModalTab] = useState<'flow' | 'deliverables'>('flow');

  const openModal = (project: ProjectCaseStudy) => {
    setModalTab('flow');
    setSelectedProject(project);
  };

  return (
    <section id="work" className="relative py-24 sm:py-32 px-4 sm:px-6">
      <div className="pointer-events-none absolute top-1/3 left-0 w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-cyan-500/15 via-fuchsia-500/10 to-transparent blur-[130px]" />

      <div className="mx-auto max-w-6xl relative z-10">
        <div className="space-y-3 max-w-2xl mb-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-fuchsia-400/15 to-cyan-400/15 border border-fuchsia-400/30 text-fuchsia-200 font-mono text-xs"
          >
            <Layers className="w-3.5 h-3.5 text-cyan-300" />
            <ScrambleText text="EXPERIENCE & FEATURED SYSTEMS" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.06 }}
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            Production platforms built{' '}
            <span className="text-gradient-cyan">end to end.</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="origin-left h-[2px] w-28 bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-amber-400 rounded-full"
          />
          <p className="text-slate-400 text-base">
            Click any project to inspect its distributed architecture flow, worker pipelines, and stack.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {CASE_STUDIES.map((project, idx) => {
            const isCyan = project.accentColor === 'cyan';
            return (
              <SpotlightCard
                key={project.id}
                delay={idx * 0.1}
                spotlightColor={
                  isCyan ? 'rgba(232, 121, 249, 0.2)' : 'rgba(52, 211, 153, 0.2)'
                }
                className="p-6 sm:p-8 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span
                      className={`font-mono text-[11px] font-bold px-3 py-1 rounded-full ${
                        isCyan
                          ? 'bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950'
                          : 'bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950'
                      }`}
                    >
                      {project.badge}
                    </span>
                    <span className="font-mono text-xs text-slate-300">{project.period}</span>
                  </div>

                  <ProjectVisualPreview id={project.id} />

                  <h3 className="font-display text-2xl font-bold text-white mb-1.5 group-hover:text-gradient-cyan transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-mono text-xs text-cyan-300/80 mb-3">{project.subtitle}</p>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5">
                    {project.summary}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {project.highlights.slice(0, 2).map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-slate-300/90">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isCyan ? 'text-fuchsia-400' : 'text-emerald-400'
                          }`}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-5 pt-4 border-t border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 7).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/[0.05] border border-white/10 text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 7 && (
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-violet-500/15 border border-violet-400/25 text-violet-200">
                        +{project.stack.length - 7} more
                      </span>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ x: 3 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => openModal(project)}
                    className={`w-full py-3 px-4 rounded-xl font-semibold text-sm flex items-center justify-between transition-all ${
                      isCyan
                        ? 'bg-gradient-to-r from-cyan-400/15 via-violet-500/15 to-fuchsia-500/15 border border-cyan-400/35 text-cyan-100 hover:border-fuchsia-400/60'
                        : 'bg-gradient-to-r from-emerald-400/15 to-cyan-400/15 border border-emerald-400/35 text-emerald-100 hover:border-emerald-300/60'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <GitBranch className="w-4 h-4" />
                      Inspect System Architecture
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      {/* Interactive Architecture Deep-Dive Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 24 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl border border-fuchsia-400/25 max-h-[88vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-white/10">
                <div>
                  <span className="font-mono text-xs text-fuchsia-300 uppercase tracking-wider">
                    {selectedProject.period} · {selectedProject.badge}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close architecture modal"
                  className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex gap-2 mb-6">
                <button
                  onClick={() => setModalTab('flow')}
                  className={`px-4 py-2 rounded-xl font-mono text-xs transition-colors border ${
                    modalTab === 'flow'
                      ? 'bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 font-bold border-transparent'
                      : 'bg-white/[0.04] text-slate-300 border-white/10 hover:border-white/25'
                  }`}
                >
                  Architecture Flow
                </button>
                <button
                  onClick={() => setModalTab('deliverables')}
                  className={`px-4 py-2 rounded-xl font-mono text-xs transition-colors border ${
                    modalTab === 'deliverables'
                      ? 'bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-bold border-transparent'
                      : 'bg-white/[0.04] text-slate-300 border-white/10 hover:border-white/25'
                  }`}
                >
                  Deliverables & Full Stack
                </button>
              </div>

              <AnimatePresence mode="wait">
                {modalTab === 'flow' ? (
                  <motion.div
                    key="flow"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
                  >
                    {selectedProject.architectureSteps.map((step, i) => (
                      <motion.div
                        key={step.stage}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="relative p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2 hover:border-cyan-400/35 transition-colors overflow-hidden"
                      >
                        <motion.span
                          animate={{ x: ['-100%', '200%'] }}
                          transition={{
                            duration: 2.8,
                            delay: i * 0.5,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] w-1/2 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                        />
                        <div
                          className={`font-mono text-xs font-bold ${
                            i === 0
                              ? 'text-cyan-300'
                              : i === 1
                                ? 'text-violet-300'
                                : i === 2
                                  ? 'text-amber-300'
                                  : 'text-fuchsia-300'
                          }`}
                        >
                          {step.stage}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {step.detail}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {step.tech.map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 rounded bg-white/[0.06] text-[10px] font-mono text-slate-200"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="deliverables"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-3">
                        Key Engineering Deliverables
                      </h4>
                      <ul className="space-y-2.5">
                        {selectedProject.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-3">
                        Complete Technology Stack
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-lg text-xs font-mono bg-gradient-to-r from-cyan-400/15 to-violet-500/15 border border-cyan-400/30 text-cyan-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

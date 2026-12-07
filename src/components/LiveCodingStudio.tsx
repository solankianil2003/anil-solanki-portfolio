import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  Box,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Play,
  RotateCcw,
  Sparkles,
  Workflow,
  Zap,
} from 'lucide-react';
import { ScrambleText } from './ScrambleText';

interface StudioTab {
  id: string;
  filename: string;
  title: string;
  badge: string;
  accent: string;
  code: string;
}

const STUDIO_TABS: StudioTab[] = [
  {
    id: 'hero-ui',
    filename: 'HeroCard.tsx',
    title: 'Coding Portfolio Hero Card',
    badge: 'Frontend UI',
    accent: 'from-cyan-400 to-emerald-400',
    code: `export function HeroCard() {
  return (
    <GlassCard border="aurora-neon" tilt={true}>
      <StatusPill pulse="emerald">Available · Surat, IN</StatusPill>
      <GradientTitle>Anil Solanki</GradientTitle>
      <Subtitle>Full Stack Developer</Subtitle>
      <StackPills items={['TypeScript', 'React 18', 'Node.js', 'RabbitMQ']} />
    </GlassCard>
  );
}`,
  },
  {
    id: 'pipeline-ui',
    filename: 'PipelineFlow.tsx',
    title: 'Coding Distributed Media Engine',
    badge: 'Queues & Render',
    accent: 'from-violet-400 to-fuchsia-400',
    code: `export function PipelineFlow() {
  return (
    <LiveStream status="ACTIVE">
      <Node icon="RabbitMQ" label="amqplib Worker Queue" />
      <Connector beam="neon-pulse" />
      <Node icon="Puppeteer" label="Story PNG + WOFF2" />
      <Connector beam="neon-pulse" />
      <Node icon="CloudflareR2" label="S3 Media + Gemini AI" />
    </LiveStream>
  );
}`,
  },
  {
    id: 'polyforge-ui',
    filename: 'PolyforgeCard.tsx',
    title: 'Coding 3D Asset Marketplace Card',
    badge: 'Full-Stack UI',
    accent: 'from-amber-400 to-rose-400',
    code: `export function PolyforgeCard() {
  return (
    <MarketplaceShowcase theme="emerald-cyber">
      <Spinning3DCube glow="emerald" label="3D / 2D Asset" />
      <CheckoutBadge provider="Stripe" storage="Cloudflare R2" />
      <StatusTag>MongoDB + Express Verified</StatusTag>
    </MarketplaceShowcase>
  );
}`,
  },
];

function LiveRenderedOutput({ tabId, ready }: { tabId: string; ready: boolean }) {
  if (!ready) {
    return (
      <div className="h-full min-h-[240px] rounded-2xl border border-dashed border-white/15 bg-black/40 flex flex-col items-center justify-center p-6 text-center space-y-3">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-10 h-10 rounded-full border-2 border-cyan-400/30 border-t-cyan-400"
        />
        <p className="font-mono text-xs text-slate-400">
          Fast-typing component... UI renders instantly when complete
        </p>
      </div>
    );
  }

  if (tabId === 'hero-ui') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="p-[1.5px] rounded-2xl bg-gradient-to-br from-cyan-400 via-emerald-400 to-violet-500 shadow-[0_0_40px_rgba(34,211,238,0.25)]"
      >
        <div className="rounded-[15px] bg-[#080e1d] p-5 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/35 font-mono text-[11px] text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Available · Surat, IN</span>
          </div>

          <div>
            <h4 className="font-display text-2xl font-bold text-gradient-cyan">
              Anil Solanki
            </h4>
            <p className="font-mono text-xs text-slate-300 mt-0.5">
              Full Stack Developer · SaaS &amp; Pipelines
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['TypeScript', 'React 18', 'Node.js', 'RabbitMQ'].map((item, i) => (
              <motion.span
                key={item}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="px-2.5 py-1 rounded-lg font-mono text-[11px] bg-white/[0.06] border border-cyan-400/30 text-cyan-200"
              >
                {item}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>
    );
  }

  if (tabId === 'pipeline-ui') {
    const nodes = [
      { icon: Workflow, label: 'RabbitMQ · amqplib Worker Queue', color: 'text-amber-300 border-amber-400/35 bg-amber-400/15' },
      { icon: Cpu, label: 'Puppeteer · Story PNG + WOFF2', color: 'text-emerald-300 border-emerald-400/35 bg-emerald-400/15' },
      { icon: Layers, label: 'Cloudflare R2 + Gemini AI', color: 'text-fuchsia-300 border-fuchsia-400/35 bg-fuchsia-400/15' },
    ];
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="p-[1.5px] rounded-2xl bg-gradient-to-br from-violet-400 via-fuchsia-500 to-cyan-400 shadow-[0_0_40px_rgba(232,121,249,0.25)]"
      >
        <div className="rounded-[15px] bg-[#080e1d] p-5 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-fuchsia-300 font-semibold">LiveStream · ACTIVE</span>
            <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
          </div>

          {nodes.map((node, i) => {
            const Icon = node.icon;
            return (
              <motion.div
                key={node.label}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.04] border border-white/10"
              >
                <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${node.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="font-mono text-xs text-slate-200">{node.label}</span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="p-[1.5px] rounded-2xl bg-gradient-to-br from-emerald-400 via-cyan-400 to-amber-400 shadow-[0_0_40px_rgba(52,211,153,0.25)]"
    >
      <div className="rounded-[15px] bg-[#080e1d] p-5 flex items-center gap-4">
        <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/15 border border-emerald-400/35 flex flex-col items-center justify-center shrink-0">
          <motion.div
            animate={{ rotateY: [0, 360] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            className="text-emerald-300"
          >
            <Box className="w-9 h-9" />
          </motion.div>
          <span className="font-mono text-[9px] text-cyan-200 mt-1">3D / 2D</span>
        </div>

        <div className="space-y-2.5 min-w-0">
          <span className="inline-flex items-center gap-1 font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300">
            <Zap className="w-3 h-3" />
            Stripe + R2 Ready
          </span>
          <h4 className="font-display text-lg font-bold text-white leading-tight">
            POLYFORGE Marketplace
          </h4>
          <p className="font-mono text-[11px] text-slate-300">
            MongoDB + Express Verified
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function LiveCodingStudio() {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-80px' });

  const [activeIdx, setActiveIdx] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [runCount, setRunCount] = useState(0);

  const tab = STUDIO_TABS[activeIdx];
  const fullCode = tab.code;
  const isTypingDone = charIndex >= fullCode.length;

  useEffect(() => {
    if (!isInView) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCharIndex(fullCode.length);
      return;
    }

    setCharIndex(0);
    let current = 0;

    // Blazing-fast real-time coding (~0.95s) so output pops up right away!
    const timer = setInterval(() => {
      current += 7;
      if (current >= fullCode.length) {
        setCharIndex(fullCode.length);
        clearInterval(timer);
      } else {
        setCharIndex(current);
      }
    }, 18);

    return () => clearInterval(timer);
  }, [activeIdx, runCount, isInView, fullCode.length]);

  const typedCode = fullCode.slice(0, charIndex);
  const lines = typedCode.split('\n');

  const selectTab = (idx: number) => {
    setActiveIdx(idx);
    setRunCount((c) => c + 1);
  };

  return (
    <section
      id="live-coding"
      ref={containerRef}
      className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[360px] rounded-full bg-gradient-to-r from-cyan-500/15 via-violet-500/15 to-fuchsia-500/15 blur-[130px]" />

      <div className="mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-400/15 to-fuchsia-500/15 border border-cyan-400/30 text-cyan-200 font-mono text-xs"
            >
              <Code2 className="w-3.5 h-3.5 text-fuchsia-300" />
              <ScrambleText text="CODE-TO-DESIGN LIVE STUDIO" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: 0.06 }}
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
            >
              Fast coding that <span className="text-gradient-cyan">renders the UI live.</span>
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="origin-left h-[2px] w-28 bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400 rounded-full"
            />
          </div>

          <button
            type="button"
            onClick={() => setRunCount((c) => c + 1)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-xs bg-white/[0.05] hover:bg-cyan-400/20 border border-white/15 hover:border-cyan-400/50 text-slate-200 hover:text-white transition-all w-fit"
          >
            <RotateCcw className="w-3.5 h-3.5 text-cyan-300" />
            <span>Re-run Coding</span>
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.6 }}
          className="relative p-[1.5px] rounded-3xl bg-gradient-to-br from-cyan-400/50 via-violet-500/45 to-fuchsia-500/50 shadow-[0_24px_80px_rgba(0,0,0,0.7)]"
        >
          <div className="rounded-[22px] bg-[#070b15]/95 backdrop-blur-xl overflow-hidden">
            {/* Top IDE Tab Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-white/[0.02]">
              <div className="flex flex-wrap items-center gap-2">
                <div className="hidden sm:flex items-center gap-1.5 mr-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>

                {STUDIO_TABS.map((item, idx) => {
                  const active = activeIdx === idx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectTab(idx)}
                      className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all border ${
                        active
                          ? `bg-gradient-to-r ${item.accent} text-slate-950 font-bold border-transparent shadow-md`
                          : 'bg-white/[0.03] text-slate-400 border-white/10 hover:text-white hover:border-white/25'
                      }`}
                    >
                      {item.filename}
                    </button>
                  );
                })}
              </div>

              <span
                className={`inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-full border ${
                  isTypingDone
                    ? 'bg-emerald-400/15 border-emerald-400/35 text-emerald-300'
                    : 'bg-amber-400/15 border-amber-400/35 text-amber-300'
                }`}
              >
                {isTypingDone ? (
                  <>
                    <CheckCircle2 className="w-3 h-3" />
                    <span>UI Rendered!</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 animate-pulse" />
                    <span>Fast Coding...</span>
                  </>
                )}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Pane: Fast TSX Coding */}
              <div className="lg:col-span-6 min-w-0 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#050811]/85">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-3">
                  <span>{tab.title}</span>
                  <span className="text-cyan-300">{tab.badge}</span>
                </div>

                <div className="overflow-x-auto">
                  <pre className="font-mono text-[11px] sm:text-xs leading-relaxed text-slate-200 min-h-[215px]">
                    {lines.map((line, i) => {
                      const isLast = i === lines.length - 1;
                      const isTag = line.includes('<') || line.includes('/>');
                      const isReturn = line.trim().startsWith('return');
                      return (
                        <div key={i} className="flex">
                          <span className="w-6 shrink-0 text-slate-600 select-none text-right pr-3">
                            {i + 1}
                          </span>
                          <code
                            className={
                              isTag
                                ? 'text-cyan-200'
                                : isReturn
                                  ? 'text-fuchsia-300'
                                  : 'text-emerald-200'
                            }
                          >
                            {line}
                            {isLast && (
                              <motion.span
                                animate={{ opacity: [1, 0, 1] }}
                                transition={{ duration: 0.65, repeat: Infinity }}
                                className="inline-block w-2 h-3.5 bg-cyan-400 ml-0.5 align-middle rounded-[1px]"
                              />
                            )}
                          </code>
                        </div>
                      );
                    })}
                  </pre>
                </div>
              </div>

              {/* Right Pane: Live Rendered UI Component Output */}
              <div className="lg:col-span-6 min-w-0 p-4 sm:p-6 flex flex-col justify-center bg-[#080d1a]/75">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-3">
                  <span className="text-fuchsia-300">Rendered Output Preview</span>
                  <span className="text-slate-500">Auto-updates on compile</span>
                </div>

                <AnimatePresence mode="wait">
                  <LiveRenderedOutput key={tab.id + String(isTypingDone)} tabId={tab.id} ready={isTypingDone} />
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  AnimatePresence,
} from 'framer-motion';
import {
  ArrowDownRight,
  Cpu,
  Database,
  Download,
  Layers,
  Mail,
  MapPin,
  Server,
  Workflow,
  TerminalSquare,
  Zap,
} from 'lucide-react';
import {
  CASE_STUDIES,
  CORE_COMPETENCIES,
  MARQUEE_TECH,
  PROFILE,
  SKILL_CATEGORIES,
} from '../data/resumeData';
import { MagneticButton } from './MagneticButton';
import { ScrambleText } from './ScrambleText';
import { DesignerStamp } from './DesignerStamp';
import { AnimatedCounter } from './AnimatedCounter';
import { HologramCube } from './HologramCube';
import { FestivalSwitcher } from './FestivalSwitcher';
import { useFestival } from '../context/FestivalContext';

const PIPELINE_NODES = [
  {
    id: 'frontend',
    label: 'Client & Admin UI',
    stack: 'React 18 · TypeScript · MUI v6 · Fabric.js',
    status: 'Canvas & Onboarding',
    log: '[ui-preview] Fabric.js template hydrated in 18ms',
    icon: Layers,
    color: 'text-cyan-300 border-cyan-400/40 bg-cyan-400/15',
    badgeClass: 'bg-cyan-400/20 text-cyan-200 border border-cyan-400/30',
  },
  {
    id: 'api',
    label: 'REST API & Auth',
    stack: 'Node.js · Express · MongoDB · JWT · Joi',
    status: 'OAuth & TZ Filters',
    log: '[api-gateway] JWT verified + OAuth token decrypted',
    icon: Server,
    color: 'text-violet-300 border-violet-400/40 bg-violet-400/15',
    badgeClass: 'bg-violet-400/20 text-violet-200 border border-violet-400/30',
  },
  {
    id: 'queue',
    label: 'Workers & Schedulers',
    stack: 'RabbitMQ (amqplib) · Redis · node-cron',
    status: 'Async Retry Queues',
    log: '[rabbitmq] Job queued -> social.publish.retry',
    icon: Workflow,
    color: 'text-amber-300 border-amber-400/40 bg-amber-400/15',
    badgeClass: 'bg-amber-400/20 text-amber-200 border border-amber-400/30',
  },
  {
    id: 'media',
    label: 'Headless Media Engine',
    stack: 'Puppeteer · Sharp · fonteditor-core',
    status: 'WOFF2 & Story PNGs',
    log: '[puppeteer] Rendered 1080x1920 PNG + WOFF2 subset',
    icon: Cpu,
    color: 'text-emerald-300 border-emerald-400/40 bg-emerald-400/15',
    badgeClass: 'bg-emerald-400/20 text-emerald-200 border border-emerald-400/30',
  },
  {
    id: 'cloud',
    label: 'Storage, Billing & AI',
    stack: 'Cloudflare R2 · Stripe · Gemini AI',
    status: 'Webhooks & Social APIs',
    log: '[r2-s3] Asset persisted & Gemini caption attached',
    icon: Database,
    color: 'text-fuchsia-300 border-fuchsia-400/40 bg-fuchsia-400/15',
    badgeClass: 'bg-fuchsia-400/20 text-fuchsia-200 border border-fuchsia-400/30',
  },
];

const STACK_PILL_COLORS = [
  'bg-cyan-500/10 border-cyan-400/35 text-cyan-200 hover:bg-cyan-500/20',
  'bg-emerald-500/10 border-emerald-400/35 text-emerald-200 hover:bg-emerald-500/20',
  'bg-violet-500/10 border-violet-400/35 text-violet-200 hover:bg-violet-500/20',
  'bg-fuchsia-500/10 border-fuchsia-400/35 text-fuchsia-200 hover:bg-fuchsia-500/20',
  'bg-amber-500/10 border-amber-400/35 text-amber-200 hover:bg-amber-500/20',
  'bg-rose-500/10 border-rose-400/35 text-rose-200 hover:bg-rose-500/20',
  'bg-sky-500/10 border-sky-400/35 text-sky-200 hover:bg-sky-500/20',
];

const MARQUEE_DOT_COLORS = [
  'bg-cyan-400',
  'bg-emerald-400',
  'bg-violet-400',
  'bg-fuchsia-400',
  'bg-amber-400',
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeNode, setActiveNode] = useState(0);
  const { festival } = useFestival();

  const { scrollY, scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 300 });
  const marqueeSkew = useTransform(smoothVelocity, [-1800, 1800], [-7, 7]);

  const leftY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const rightY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const rightRotate = useTransform(scrollYProgress, [0, 1], [0, -3.5]);
  const orbScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.9], [1, 0.15]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % PIPELINE_NODES.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  const headlineLines = [
    ['Engineering', 'Production'],
    ['SaaS', '&', 'Distributed'],
    ['Automation', 'Pipelines.'],
  ];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen pt-24 sm:pt-32 pb-12 flex flex-col justify-between overflow-hidden"
    >
      {/* Multi-color Liquid Morphing Festival Aurora Blobs */}
      <motion.div
        style={{ scale: orbScale }}
        className={`pointer-events-none absolute -top-36 left-1/4 w-[360px] sm:w-[540px] h-[340px] sm:h-[440px] bg-gradient-to-tr ${festival.glowA} blur-[110px] liquid-blob transition-colors duration-700`}
      />
      <motion.div
        style={{ scale: orbScale }}
        className={`pointer-events-none absolute -top-20 right-1/6 w-[360px] sm:w-[560px] h-[340px] sm:h-[460px] bg-gradient-to-bl ${festival.glowB} blur-[120px] liquid-blob transition-colors duration-700`}
      />
      <motion.div
        style={{ scale: orbScale }}
        className="pointer-events-none absolute top-1/3 inset-x-0 mx-auto w-[300px] sm:w-[440px] h-[260px] sm:h-[340px] bg-gradient-to-r from-amber-400/15 via-rose-400/15 to-sky-400/15 blur-[125px] liquid-blob"
      />

      {/* Graphic Designer Rotating Orbital SVG Ring */}
      <motion.svg
        viewBox="0 0 400 400"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-24 sm:top-10 sm:right-6 w-[340px] sm:w-[520px] h-[340px] sm:h-[520px] opacity-25"
      >
        <circle
          cx="200"
          cy="200"
          r="175"
          fill="none"
          stroke="url(#heroOrb1)"
          strokeWidth="1"
          strokeDasharray="8 10"
        />
        <circle
          cx="200"
          cy="200"
          r="130"
          fill="none"
          stroke="url(#heroOrb2)"
          strokeWidth="1"
          strokeDasharray="4 14"
        />
        <defs>
          <linearGradient id="heroOrb1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#e879f9" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
          <linearGradient id="heroOrb2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
        </defs>
      </motion.svg>

      <motion.div
        style={{ opacity: fadeOut }}
        className="relative z-10 mx-auto max-w-6xl w-full px-4 sm:px-6 my-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column */}
          <motion.div style={{ y: leftY }} className="lg:col-span-7 min-w-0 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel border border-cyan-400/25 text-xs font-mono text-slate-200 shadow-[0_0_24px_rgba(34,211,238,0.12)]"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span className="text-emerald-300 font-semibold">Available for Full Stack Roles</span>
              <span className="text-slate-600">•</span>
              <span className="inline-flex items-center gap-1 text-fuchsia-300">
                <MapPin className="w-3 h-3 text-pink-400" />
                {PROFILE.location}
              </span>
            </motion.div>

            <div className="flex items-start justify-between gap-4">
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.08 }}
                  className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-violet-300 to-fuchsia-300 font-semibold mb-3"
                >
                  <ScrambleText text={`${PROFILE.fullName} — ${PROFILE.role}`} />
                </motion.p>

                {/* Masked Line-by-Line Kinetic Headline */}
                <h1 className="font-display text-[1.9rem] sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.08] text-white space-y-1">
                  {headlineLines.map((line, lineIdx) => (
                    <span key={lineIdx} className="block overflow-hidden pb-1">
                      <motion.span
                        initial={{ y: '110%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        transition={{
                          duration: 0.72,
                          delay: 0.12 + lineIdx * 0.11,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="block"
                      >
                        {line.map((word) => (
                          <span
                            key={word}
                            className={`inline-block mr-2 sm:mr-3 ${
                              word === 'SaaS' ||
                              word === 'Distributed' ||
                              word === 'Automation' ||
                              word === 'Pipelines.'
                                ? 'text-gradient-cyan'
                                : ''
                            }`}
                          >
                            {word}
                          </span>
                        ))}
                      </motion.span>
                    </span>
                  ))}
                </h1>
              </div>

              <HologramCube className="hidden sm:flex shrink-0 mt-6 mr-2" />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl"
            >
              {PROFILE.summary}
            </motion.p>

            {/* Colorful Tech Pills */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.55 }}
              className="flex flex-wrap gap-2"
            >
              {PROFILE.headlineStack.map((tech, idx) => (
                <motion.span
                  key={tech}
                  whileHover={{ y: -2, scale: 1.04 }}
                  className={`px-3 py-1 rounded-lg text-xs font-mono border transition-colors ${
                    STACK_PILL_COLORS[idx % STACK_PILL_COLORS.length]
                  }`}
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>

            {/* Vibrant Magnetic CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.65 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <MagneticButton
                onClick={() => scrollToSection('work')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-400 via-emerald-400 to-violet-500 text-slate-950 shadow-[0_0_32px_rgba(34,211,238,0.38)] hover:shadow-[0_0_46px_rgba(232,121,249,0.5)] transition-shadow"
              >
                <span>Explore Production Work</span>
                <ArrowDownRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium glass-panel text-slate-100 border border-violet-400/35 hover:border-fuchsia-400/60 transition-colors"
              >
                <Mail className="w-4 h-4 text-fuchsia-400" />
                <span>Get in Touch</span>
              </MagneticButton>

              <MagneticButton
                href={PROFILE.resumePath}
                download="Anil_Solanki_Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-amber-200 bg-amber-400/10 border border-amber-400/30 hover:bg-amber-400/20 transition-colors"
              >
                <Download className="w-4 h-4 text-amber-300" />
                <span>Resume PDF</span>
              </MagneticButton>
            </motion.div>

            {/* Factual Resume Snapshot Strip with Animated Count-Up */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.78 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2"
            >
              {[
                {
                  val: SKILL_CATEGORIES.length,
                  label: 'Tech Domains',
                  color: 'text-cyan-300',
                  border: 'hover:border-cyan-400/45',
                },
                {
                  val: SKILL_CATEGORIES.reduce((sum, c) => sum + c.items.length, 0),
                  label: 'Tools & APIs',
                  color: 'text-emerald-300',
                  border: 'hover:border-emerald-400/45',
                },
                {
                  val: CORE_COMPETENCIES.length,
                  label: 'Core Pillars',
                  color: 'text-violet-300',
                  border: 'hover:border-violet-400/45',
                },
                {
                  val: CASE_STUDIES.length,
                  label: 'Key Platforms',
                  color: 'text-fuchsia-300',
                  border: 'hover:border-fuchsia-400/45',
                },
              ].map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ y: -3, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  className={`rounded-xl bg-white/[0.03] border border-white/[0.1] ${stat.border} px-3.5 py-2.5 transition-colors`}
                >
                  <div className={`font-display text-xl font-bold ${stat.color}`}>
                    <AnimatedCounter target={stat.val} delayMs={900 + idx * 120} />
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Interactive Indian & Global Festival Motion Switcher */}
            <FestivalSwitcher />
          </motion.div>

          {/* Right Column: Rainbow-Bordered Live Pipeline + Floating Badges */}
          <motion.div
            style={{ y: rightY, rotate: rightRotate }}
            initial={{ opacity: 0, x: 30, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 min-w-0 relative px-0 sm:px-1 py-2"
          >
            {/* Floating animated badges + Designer Rotating Stamp */}
            <DesignerStamp className="hidden sm:flex absolute -top-11 -right-4 z-30" />

            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex absolute -top-2 left-4 z-20 items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-mono text-[11px] font-semibold border border-white/25 shadow-[0_8px_24px_rgba(217,70,239,0.45)]"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Gemini AI + Stripe</span>
            </motion.div>

            <motion.div
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex absolute -bottom-2 left-3 z-20 items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-mono text-[11px] font-bold border border-white/30 shadow-[0_8px_24px_rgba(34,211,238,0.4)]"
            >
              <Workflow className="w-3.5 h-3.5" />
              <span>RabbitMQ · Redis</span>
            </motion.div>

            {/* Rotating conic rainbow border wrapper */}
            <div className="relative p-[2px] rounded-3xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
              <div className="pointer-events-none absolute -inset-[100%] animated-conic-glow opacity-80" />

              <div className="relative rounded-[22px] bg-[#090d18]/95 backdrop-blur-xl p-5 sm:p-6">
                <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 font-mono text-[11px] text-slate-300">
                      system.pipeline.ts
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-1 rounded-full bg-gradient-to-r from-cyan-400/20 to-fuchsia-400/20 text-cyan-200 border border-cyan-400/30">
                    <span className="inline-flex items-end gap-[2px] h-3">
                      {[0, 1, 2, 3].map((bar) => (
                        <motion.span
                          key={bar}
                          animate={{ height: ['35%', '100%', '45%'] }}
                          transition={{
                            duration: 0.9,
                            delay: bar * 0.16,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          className="w-[2px] rounded-full bg-gradient-to-t from-cyan-400 to-fuchsia-400"
                        />
                      ))}
                    </span>
                    LIVE TELEMETRY
                  </span>
                </div>

                <div className="relative space-y-2.5">
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[29px] top-6 bottom-6 w-[2px] h-[calc(100%-3rem)]"
                  >
                    <line
                      x1="1"
                      y1="0"
                      x2="1"
                      y2="100%"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="2"
                    />
                    <motion.line
                      x1="1"
                      y1="0"
                      x2="1"
                      y2="100%"
                      stroke="url(#pipeGradMulti)"
                      strokeWidth="2.5"
                      strokeDasharray="16 20"
                      animate={{ strokeDashoffset: [36, 0] }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                    />
                    <defs>
                      <linearGradient id="pipeGradMulti" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#22d3ee" />
                        <stop offset="33%" stopColor="#a855f7" />
                        <stop offset="66%" stopColor="#fbbf24" />
                        <stop offset="100%" stopColor="#ec4899" />
                      </linearGradient>
                    </defs>
                  </svg>

                  {PIPELINE_NODES.map((node, index) => {
                    const Icon = node.icon;
                    const isActive = activeNode === index;
                    return (
                      <motion.button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveNode(index)}
                        animate={{
                          scale: isActive ? 1.018 : 1,
                          borderColor: isActive
                            ? 'rgba(232, 121, 249, 0.5)'
                            : 'rgba(255, 255, 255, 0.06)',
                        }}
                        className={`w-full text-left p-2.5 rounded-2xl border transition-colors relative ${
                          isActive
                            ? 'bg-gradient-to-r from-white/[0.08] to-white/[0.03]'
                            : 'bg-white/[0.02] hover:bg-white/[0.05]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`relative z-10 w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${node.color}`}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <span className="font-display font-semibold text-sm text-white block truncate">
                                {node.label}
                              </span>
                              <p className="font-mono text-[11px] text-slate-400 truncate">
                                {node.stack}
                              </p>
                            </div>
                          </div>

                          <span
                            className={`hidden sm:inline-block shrink-0 font-mono text-[10px] px-2 py-1 rounded-md ${
                              isActive
                                ? node.badgeClass
                                : 'bg-white/[0.04] text-slate-500'
                            }`}
                          >
                            {node.status}
                          </span>
                        </div>

                        {isActive && (
                          <motion.div
                            layoutId="pipeline-active-bar"
                            className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-r-full bg-gradient-to-b from-cyan-400 via-fuchsia-400 to-amber-400"
                          />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Live worker console stream */}
                <div className="mt-4 rounded-xl bg-black/60 border border-white/10 px-3.5 py-2.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400 mb-1">
                    <TerminalSquare className="w-3.5 h-3.5 text-fuchsia-400" />
                    <span>worker.stream</span>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={PIPELINE_NODES[activeNode].id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="font-mono text-[11px] text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-emerald-300 to-amber-300 truncate"
                    >
                      {PIPELINE_NODES[activeNode].log}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Dual Opposing Velocity-Skewed Colorful Marquee */}
      <motion.div
        style={{ skewX: marqueeSkew }}
        className="relative z-10 mt-14 border-y border-white/[0.08] bg-gradient-to-r from-cyan-500/[0.04] via-violet-500/[0.05] to-fuchsia-500/[0.04] py-4 overflow-hidden space-y-2.5"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#05070e] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#05070e] to-transparent z-10" />

        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
          className="flex items-center gap-8 whitespace-nowrap w-max"
        >
          {[...MARQUEE_TECH, ...MARQUEE_TECH].map((item, idx) => (
            <div key={item + idx} className="flex items-center gap-8">
              <span className="font-mono text-xs sm:text-sm text-slate-200 tracking-wide">
                {item}
              </span>
              <span
                className={`w-2 h-2 rounded-full shadow-[0_0_10px_currentColor] ${
                  MARQUEE_DOT_COLORS[idx % MARQUEE_DOT_COLORS.length]
                }`}
              />
            </div>
          ))}
        </motion.div>

        <motion.div
          animate={{ x: ['-50%', '0%'] }}
          transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          className="flex items-center gap-8 whitespace-nowrap w-max opacity-75"
        >
          {[...MARQUEE_TECH.slice().reverse(), ...MARQUEE_TECH.slice().reverse()].map(
            (item, idx) => (
              <div key={item + idx + 'rev'} className="flex items-center gap-8">
                <span className="font-mono text-[11px] sm:text-xs text-slate-300 tracking-wider uppercase">
                  {item}
                </span>
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    MARQUEE_DOT_COLORS[(idx + 2) % MARQUEE_DOT_COLORS.length]
                  }`}
                />
              </div>
            )
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}

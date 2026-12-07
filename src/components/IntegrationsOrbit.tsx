import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cloud,
  CreditCard,
  Globe,
  MailCheck,
  Radio,
  Share2,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { ScrambleText } from './ScrambleText';

interface IntegrationNode {
  id: string;
  name: string;
  short: string;
  category: string;
  detail: string;
  tech: string[];
  icon: typeof Cloud;
  gradient: string;
  ringColor: string;
  angleDeg: number;
}

const INTEGRATIONS: IntegrationNode[] = [
  {
    id: 'stripe',
    name: 'Stripe Subscriptions & Webhooks',
    short: 'Stripe',
    category: 'Payments & Billing',
    detail:
      'Automated subscription lifecycles, webhook signature verification, and Polyforge digital asset checkout workflows.',
    tech: ['Stripe', 'Webhooks', 'Checkout'],
    icon: CreditCard,
    gradient: 'from-violet-400 to-indigo-500',
    ringColor: 'border-violet-400/45 text-violet-200',
    angleDeg: 0,
  },
  {
    id: 'gemini',
    name: 'Google Gemini AI',
    short: 'Gemini AI',
    category: 'AI Automation',
    detail:
      'Integrated @google/generative-ai for automated social media caption generation inside the SaaS publishing workflow.',
    tech: ['@google/generative-ai', 'Caption Engine'],
    icon: Sparkles,
    gradient: 'from-cyan-400 to-sky-500',
    ringColor: 'border-cyan-400/45 text-cyan-200',
    angleDeg: 60,
  },
  {
    id: 'r2',
    name: 'Cloudflare R2 Object Storage',
    short: 'Cloudflare R2',
    category: 'Cloud Media Storage',
    detail:
      'S3-compatible asset persistence via @aws-sdk/client-s3 for Puppeteer-rendered Story PNGs, fonts, and Polyforge 3D/2D assets.',
    tech: ['@aws-sdk/client-s3', 'Cloudflare R2'],
    icon: Cloud,
    gradient: 'from-amber-400 to-orange-500',
    ringColor: 'border-amber-400/45 text-amber-200',
    angleDeg: 120,
  },
  {
    id: 'meta',
    name: 'Facebook & Instagram Graph APIs',
    short: 'Meta Graph',
    category: 'Social Publishing',
    detail:
      'Encrypted OAuth token storage, timezone-aware post scheduling, and RabbitMQ retry queues for Meta publishing.',
    tech: ['Facebook Graph API', 'Instagram Graph API'],
    icon: Share2,
    gradient: 'from-pink-400 to-rose-500',
    ringColor: 'border-pink-400/45 text-pink-200',
    angleDeg: 180,
  },
  {
    id: 'linkedin-gbp',
    name: 'LinkedIn, Google Business & X APIs',
    short: 'LinkedIn · GBP · X',
    category: 'Multi-Channel APIs',
    detail:
      'Unified multi-platform publishing integrations with rate-limit edge-case handling via Redis and RabbitMQ retry queues.',
    tech: ['LinkedIn API', 'googleapis (GBP)', 'Twitter/X API'],
    icon: Globe,
    gradient: 'from-emerald-400 to-teal-500',
    ringColor: 'border-emerald-400/45 text-emerald-200',
    angleDeg: 240,
  },
  {
    id: 'email-firebase',
    name: 'Nodemailer, Handlebars & Firebase',
    short: 'Mailer · Firebase',
    category: 'Messaging & Cloud',
    detail:
      'Transactional HTML emails rendered with Handlebars templates via Nodemailer, paired with Firebase integrations.',
    tech: ['Nodemailer', 'Handlebars', 'Firebase'],
    icon: MailCheck,
    gradient: 'from-fuchsia-400 to-purple-500',
    ringColor: 'border-fuchsia-400/45 text-fuchsia-200',
    angleDeg: 300,
  },
];

export function IntegrationsOrbit() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % INTEGRATIONS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const current = INTEGRATIONS[activeIdx];
  const CurrentIcon = current.icon;

  return (
    <section
      id="integrations"
      className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="pointer-events-none absolute top-1/2 left-1/3 -translate-y-1/2 w-[480px] h-[420px] rounded-full bg-gradient-to-tr from-cyan-500/15 via-violet-500/15 to-amber-400/10 blur-[130px]" />

      <div className="mx-auto max-w-6xl relative z-10">
        <div className="space-y-3 max-w-2xl mb-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-violet-400/15 to-cyan-400/15 border border-violet-400/30 text-violet-200 font-mono text-xs"
          >
            <Radio className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
            <ScrambleText text="THIRD-PARTY APIS & CLOUD ECOSYSTEM" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.06 }}
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            Production <span className="text-gradient-cyan">Integrations Hub.</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="origin-left h-[2px] w-28 bg-gradient-to-r from-violet-400 via-cyan-400 to-amber-400 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Interactive Solar-System Orbit Diagram */}
          <div className="lg:col-span-6 min-w-0 flex items-center justify-center">
            <div className="relative w-[290px] h-[290px] sm:w-[370px] sm:h-[370px] flex items-center justify-center">
              {/* Outer rotating dashed ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-4 rounded-full border border-dashed border-cyan-400/30"
              />

              {/* Inner counter-rotating ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-14 sm:inset-16 rounded-full border border-dashed border-fuchsia-400/30"
              />

              {/* Center Core Hub */}
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full p-[2px] bg-gradient-to-tr from-cyan-400 via-fuchsia-500 to-amber-400 shadow-[0_0_40px_rgba(168,85,247,0.45)]"
              >
                <div className="w-full h-full rounded-full bg-[#080d1b] flex flex-col items-center justify-center text-center p-2">
                  <Workflow className="w-6 h-6 text-cyan-300 mb-1" />
                  <span className="font-mono text-[10px] font-bold text-white leading-tight">
                    Node.js
                  </span>
                  <span className="font-mono text-[9px] text-fuchsia-300">
                    + RabbitMQ
                  </span>
                </div>
              </motion.div>

              {/* 6 Orbiting Interactive Nodes */}
              {INTEGRATIONS.map((node, idx) => {
                const Icon = node.icon;
                const active = activeIdx === idx;
                const rad = (node.angleDeg * Math.PI) / 180;
                // Radius matches responsive container
                const radiusPct = 42;
                const leftPct = 50 + Math.cos(rad) * radiusPct;
                const topPct = 50 + Math.sin(rad) * radiusPct;

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className={`absolute z-20 flex flex-col items-center group focus:outline-none`}
                  >
                    <motion.div
                      animate={{
                        scale: active ? 1.18 : 1,
                      }}
                      whileHover={{ scale: 1.2 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl p-[1.5px] bg-gradient-to-br ${node.gradient} ${
                        active
                          ? 'shadow-[0_0_24px_rgba(34,211,238,0.55)]'
                          : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div className="w-full h-full rounded-[14px] bg-[#080e1d] flex items-center justify-center text-white">
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                    </motion.div>
                    <span
                      className={`mt-1 px-2 py-0.5 rounded-md font-mono text-[9px] sm:text-[10px] whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-white/15 text-white font-semibold'
                          : 'bg-black/60 text-slate-400 group-hover:text-white'
                      }`}
                    >
                      {node.short}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Live Selected Integration Details */}
          <div className="lg:col-span-6 min-w-0 space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {INTEGRATIONS.map((node, idx) => {
                const active = activeIdx === idx;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`px-3 py-1.5 rounded-xl font-mono text-xs transition-all border ${
                      active
                        ? `bg-gradient-to-r ${node.gradient} text-slate-950 font-bold border-transparent shadow-md`
                        : 'bg-white/[0.04] text-slate-300 border-white/10 hover:border-white/25'
                    }`}
                  >
                    {node.short}
                  </button>
                );
              })}
            </div>

            <div className="p-[1.5px] rounded-3xl bg-gradient-to-br from-cyan-400/50 via-fuchsia-500/45 to-amber-400/50 shadow-2xl">
              <div className="rounded-[22px] bg-[#080d1b]/95 backdrop-blur-xl p-6 sm:p-7 min-h-[210px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${current.gradient} text-slate-950 flex items-center justify-center shrink-0 shadow-lg`}
                        >
                          <CurrentIcon className="w-5 h-5 stroke-[2.2]" />
                        </div>
                        <div>
                          <span className="font-mono text-[11px] text-cyan-300 uppercase tracking-wider">
                            {current.category}
                          </span>
                          <h3 className="font-display text-xl font-bold text-white">
                            {current.name}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      {current.detail}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {current.tech.map((t) => (
                        <span
                          key={t}
                          className={`px-2.5 py-1 rounded-lg font-mono text-xs bg-white/[0.05] border ${current.ringColor}`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

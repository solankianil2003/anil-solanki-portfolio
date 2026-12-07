import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Cpu,
  Database,
  FileCode2,
  Globe,
  Lock,
  Rocket,
  Server,
  Sparkles,
  Workflow,
  Zap,
} from 'lucide-react';

const ROW_ONE = [
  { label: 'Fabric.js Canvas Studio', icon: Sparkles, color: 'from-cyan-400/20 to-sky-500/10 border-cyan-400/35 text-cyan-200' },
  { label: 'Puppeteer Headless Chrome', icon: Cpu, color: 'from-emerald-400/20 to-teal-500/10 border-emerald-400/35 text-emerald-200' },
  { label: 'WOFF2 Font Conversion', icon: FileCode2, color: 'from-violet-400/20 to-indigo-500/10 border-violet-400/35 text-violet-200' },
  { label: 'Sharp Media Optimizer', icon: Zap, color: 'from-amber-400/20 to-orange-500/10 border-amber-400/35 text-amber-200' },
  { label: 'Cloudflare R2 (@aws-sdk/client-s3)', icon: Database, color: 'from-sky-400/20 to-cyan-500/10 border-sky-400/35 text-sky-200' },
  { label: 'Stripe Subscriptions & Webhooks', icon: Rocket, color: 'from-fuchsia-400/20 to-pink-500/10 border-fuchsia-400/35 text-fuchsia-200' },
];

const ROW_TWO = [
  { label: 'RabbitMQ (amqplib) Workers', icon: Workflow, color: 'from-amber-400/20 to-rose-500/10 border-amber-400/35 text-amber-200' },
  { label: 'Redis (ioredis) + node-cron', icon: Server, color: 'from-rose-400/20 to-pink-500/10 border-rose-400/35 text-rose-200' },
  { label: 'Moment Timezone & Day.js', icon: Globe, color: 'from-cyan-400/20 to-emerald-500/10 border-cyan-400/35 text-cyan-200' },
  { label: 'Node Crypto OAuth Encryption', icon: Lock, color: 'from-violet-400/20 to-fuchsia-500/10 border-violet-400/35 text-violet-200' },
  { label: 'Google Gemini AI Captions', icon: Sparkles, color: 'from-fuchsia-400/20 to-violet-500/10 border-fuchsia-400/35 text-fuchsia-200' },
  { label: 'PM2 Multi-Service Clusters', icon: Cpu, color: 'from-emerald-400/20 to-cyan-500/10 border-emerald-400/35 text-emerald-200' },
];

export function ParallaxRibbon() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], ['4%', '-22%']);
  const xRight = useTransform(scrollYProgress, [0, 1], ['-22%', '4%']);

  return (
    <section
      ref={ref}
      aria-label="Production Capabilities Parallax Ribbon"
      className="relative py-14 sm:py-20 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-[#05070e] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-[#05070e] to-transparent z-10" />

      <div className="space-y-4">
        <motion.div style={{ x: xLeft }} className="flex gap-4 w-max will-change-transform">
          {[...ROW_ONE, ...ROW_ONE].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label + idx}
                className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-gradient-to-r border backdrop-blur-md shadow-lg ${item.color}`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="font-mono text-xs sm:text-sm font-medium whitespace-nowrap">
                  {item.label}
                </span>
              </div>
            );
          })}
        </motion.div>

        <motion.div style={{ x: xRight }} className="flex gap-4 w-max will-change-transform">
          {[...ROW_TWO, ...ROW_TWO].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label + idx}
                className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-gradient-to-r border backdrop-blur-md shadow-lg ${item.color}`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="font-mono text-xs sm:text-sm font-medium whitespace-nowrap">
                  {item.label}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

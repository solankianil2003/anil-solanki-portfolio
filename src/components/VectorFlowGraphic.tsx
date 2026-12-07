import { motion } from 'framer-motion';
import { Cpu, Database, Layers, Server, Workflow } from 'lucide-react';

const GRAPH_NODES = [
  {
    title: 'React + Fabric.js',
    sub: 'UI & Canvas',
    icon: Layers,
    grad: 'from-cyan-400 to-sky-500',
    glow: 'shadow-[0_0_24px_rgba(34,211,238,0.35)]',
  },
  {
    title: 'Express + JWT',
    sub: 'REST & OAuth',
    icon: Server,
    grad: 'from-violet-400 to-indigo-500',
    glow: 'shadow-[0_0_24px_rgba(139,92,246,0.35)]',
  },
  {
    title: 'RabbitMQ + Redis',
    sub: 'Async Queues',
    icon: Workflow,
    grad: 'from-amber-400 to-orange-500',
    glow: 'shadow-[0_0_24px_rgba(251,191,36,0.35)]',
  },
  {
    title: 'Puppeteer + Sharp',
    sub: 'Media & WOFF2',
    icon: Cpu,
    grad: 'from-emerald-400 to-teal-500',
    glow: 'shadow-[0_0_24px_rgba(52,211,153,0.35)]',
  },
  {
    title: 'R2 · Stripe · Gemini',
    sub: 'Cloud & AI',
    icon: Database,
    grad: 'from-fuchsia-400 to-pink-500',
    glow: 'shadow-[0_0_24px_rgba(232,121,249,0.35)]',
  },
];

export function VectorFlowGraphic() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="relative p-[1px] rounded-3xl bg-gradient-to-r from-cyan-400/40 via-fuchsia-500/40 to-amber-400/40 shadow-2xl"
      >
        <div className="rounded-[23px] bg-[#080c17]/95 backdrop-blur-xl p-6 sm:p-8 overflow-hidden relative">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
                Visual System Vector Map
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                Animated End-to-End Pipeline Motion
              </h3>
            </div>
            <span className="font-mono text-xs px-3 py-1 rounded-full bg-white/[0.05] border border-white/15 text-fuchsia-300 w-fit">
              Live Data Packet Flow
            </span>
          </div>

          <div className="relative">
            {/* Desktop Horizontal Animated Vector Path */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 40"
              preserveAspectRatio="none"
              className="hidden lg:block absolute top-8 left-12 right-12 w-[calc(100%-6rem)] h-10 pointer-events-none"
            >
              <path
                d="M 0 20 Q 125 2 250 20 T 500 20 T 750 20 T 1000 20"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="2"
              />
              <motion.path
                d="M 0 20 Q 125 2 250 20 T 500 20 T 750 20 T 1000 20"
                fill="none"
                stroke="url(#vectorBeam)"
                strokeWidth="3"
                strokeDasharray="24 24"
                animate={{ strokeDashoffset: [48, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
              />
              <defs>
                <linearGradient id="vectorBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="22%" stopColor="#34d399" />
                  <stop offset="45%" stopColor="#facc15" />
                  <stop offset="68%" stopColor="#fb923c" />
                  <stop offset="85%" stopColor="#f472b6" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
            </svg>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10">
              {GRAPH_NODES.map((node, idx) => {
                const Icon = node.icon;
                return (
                  <motion.div
                    key={node.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08 }}
                    whileHover={{ y: -5, scale: 1.03 }}
                    className="flex flex-col items-center text-center p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/45 transition-all"
                  >
                    <motion.div
                      animate={{
                        scale: [1, 1.08, 1],
                      }}
                      transition={{
                        duration: 2.6,
                        delay: idx * 0.45,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${node.grad} text-slate-950 flex items-center justify-center mb-3 ${node.glow}`}
                    >
                      <Icon className="w-5 h-5 stroke-[2.2]" />
                    </motion.div>
                    <span className="font-display text-sm font-bold text-white">
                      {node.title}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400 mt-0.5">
                      {node.sub}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

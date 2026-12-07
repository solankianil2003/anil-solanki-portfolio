import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Command,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/resumeData';
import { SpotlightCard } from './SpotlightCard';
import { MagneticButton } from './MagneticButton';

const FOOTER_LINKS = [
  { id: 'hero', label: 'Overview', dot: 'bg-cyan-400' },
  { id: 'competencies', label: 'Architecture Blueprint', dot: 'bg-emerald-400' },
  { id: 'skills', label: 'Tech Stack Matrix', dot: 'bg-violet-400' },
  { id: 'work', label: 'Featured Systems', dot: 'bg-fuchsia-400' },
  { id: 'journey', label: 'Experience & BCA', dot: 'bg-amber-400' },
  { id: 'contact', label: 'Contact & Inquiry', dot: 'bg-rose-400' },
];

export function Footer({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);

  const copyText = async (value: string, key: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-[#04060c] overflow-hidden mt-10">
      {/* Animated Rainbow Top Border + Traveling Light Pulse */}
      <div className="relative h-[2px] w-full bg-gradient-to-r from-cyan-400/30 via-fuchsia-500/40 to-amber-400/30 overflow-hidden">
        <motion.div
          animate={{ x: ['-40%', '140%'] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-y-0 w-64 bg-gradient-to-r from-transparent via-cyan-300 via-fuchsia-400 to-transparent shadow-[0_0_16px_rgba(34,211,238,0.85)]"
        />
      </div>

      {/* Ambient Aurora Glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/4 w-[520px] h-[300px] rounded-full bg-gradient-to-tr from-cyan-500/15 via-violet-500/12 to-transparent blur-[130px]" />
      <div className="pointer-events-none absolute top-0 right-1/5 w-[460px] h-[280px] rounded-full bg-gradient-to-bl from-fuchsia-500/15 via-amber-400/10 to-transparent blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Brand & Identity Card */}
          <div className="md:col-span-5 min-w-0">
            <SpotlightCard spotlightColor="rgba(34, 211, 238, 0.18)" className="p-6 sm:p-7">
              <div className="flex flex-col justify-between h-full space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-400/25 via-violet-500/25 to-fuchsia-500/25 border border-cyan-400/40 flex items-center justify-center text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.2)]">
                      <Terminal className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white leading-tight">
                        {PROFILE.fullName}
                      </h3>
                      <p className="font-mono text-xs text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-fuchsia-300 font-semibold">
                        {PROFILE.role}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300/90 leading-relaxed">
                    Designing resilient SaaS portals, multi-role dashboards, RabbitMQ worker
                    pipelines, and headless Chrome media workflows in TypeScript.
                  </p>

                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/30 font-mono text-[11px] text-emerald-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Open to Full Stack Roles · {PROFILE.location}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <MagneticButton
                    href={PROFILE.resumePath}
                    download="Anil_Solanki_Resume.pdf"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-400 via-emerald-400 to-violet-400 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Resume PDF</span>
                  </MagneticButton>

                  <MagneticButton
                    onClick={onOpenPalette}
                    className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-mono bg-white/[0.05] border border-white/15 text-slate-200 hover:border-fuchsia-400/50 transition-colors"
                  >
                    <Command className="w-3.5 h-3.5 text-fuchsia-300" />
                    <span>Command Menu</span>
                  </MagneticButton>
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Navigation Card */}
          <div className="md:col-span-3 min-w-0">
            <SpotlightCard spotlightColor="rgba(168, 85, 247, 0.2)" className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-violet-300 font-semibold">
                    Navigation
                  </span>
                  <Sparkles className="w-3.5 h-3.5 text-fuchsia-300" />
                </div>

                <ul className="space-y-1.5">
                  {FOOTER_LINKS.map((item) => (
                    <li key={item.id}>
                      <button
                        onClick={() => scrollTo(item.id)}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm text-slate-300 hover:text-white hover:bg-white/[0.06] border border-transparent hover:border-white/10 transition-all group"
                      >
                        <span className="flex items-center gap-2.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${item.dot}`} />
                          <span>{item.label}</span>
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </div>

          {/* Direct Contact & Back to Top Card */}
          <div className="md:col-span-4 min-w-0">
            <SpotlightCard spotlightColor="rgba(232, 121, 249, 0.2)" className="p-6">
              <div className="flex flex-col justify-between h-full space-y-5">
                <div className="space-y-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-fuchsia-300 font-semibold block">
                    Direct Connect
                  </span>

                  <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-cyan-400/40 transition-colors">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 hover:text-cyan-300 truncate"
                    >
                      <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span className="truncate">{PROFILE.email}</span>
                    </a>
                    <button
                      onClick={() => copyText(PROFILE.email, 'email')}
                      className="p-1.5 rounded-lg bg-white/[0.06] hover:bg-cyan-400/20 text-slate-300 shrink-0"
                      aria-label="Copy email"
                    >
                      {copied === 'email' ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:border-emerald-400/40 transition-colors">
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 hover:text-emerald-300"
                    >
                      <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{PROFILE.phone}</span>
                    </a>
                    <button
                      onClick={() => copyText(PROFILE.phone, 'phone')}
                      className="p-1.5 rounded-lg bg-white/[0.06] hover:bg-emerald-400/20 text-slate-300 shrink-0"
                      aria-label="Copy phone"
                    >
                      {copied === 'phone' ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-slate-300">
                    <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{PROFILE.location}</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={scrollToTop}
                  className="w-full py-2.5 px-4 rounded-xl font-mono text-xs font-semibold bg-gradient-to-r from-violet-500/20 via-fuchsia-500/20 to-cyan-400/20 border border-fuchsia-400/35 text-white hover:border-cyan-400/60 inline-flex items-center justify-center gap-2 transition-all"
                >
                  <ArrowUp className="w-3.5 h-3.5 text-cyan-300" />
                  <span>Back to Top</span>
                </motion.button>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>

      {/* Kinetic Signature Marquee Strip */}
      <div className="relative z-10 border-y border-white/[0.08] py-4 overflow-hidden bg-gradient-to-r from-cyan-500/[0.04] via-fuchsia-500/[0.06] to-amber-500/[0.04]">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          className="flex items-center gap-10 whitespace-nowrap w-max font-display text-lg sm:text-2xl font-bold tracking-tight"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="inline-flex items-center gap-10">
              <span className="text-gradient-cyan">ANIL SOLANKI</span>
              <span className="text-fuchsia-400">✦</span>
              <span className="text-white/35">TYPESCRIPT · REACT · NODE · RABBITMQ</span>
              <span className="text-amber-400">✦</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Dancing Rainbow Spectrum Equalizer Strip */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-5 flex items-end justify-center gap-1.5 h-10 overflow-hidden opacity-75">
        {Array.from({ length: 28 }).map((_, i) => {
          const colors = [
            'from-cyan-400 to-sky-500',
            'from-emerald-400 to-teal-500',
            'from-yellow-300 to-amber-500',
            'from-rose-400 to-pink-500',
            'from-violet-400 to-fuchsia-500',
          ];
          return (
            <motion.span
              key={i}
              animate={{
                height: ['20%', `${40 + ((i * 23) % 60)}%`, '25%'],
              }}
              transition={{
                duration: 1.1 + (i % 5) * 0.22,
                delay: i * 0.05,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`w-1.5 rounded-t-full bg-gradient-to-t ${colors[i % colors.length]}`}
            />
          );
        })}
      </div>

      {/* Bottom Legal & Shortcut Bar */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-4 pb-24 md:pb-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400 text-center sm:text-left">
        <span>
          © {new Date().getFullYear()} {PROFILE.fullName}. Crafted with React, TypeScript & Framer Motion.
        </span>
        <span className="flex items-center gap-2">
          <span>Quick Jump:</span>
          <kbd className="px-2 py-0.5 rounded-md bg-white/10 border border-white/15 text-cyan-300">
            Ctrl + K
          </kbd>
        </span>
      </div>
    </footer>
  );
}

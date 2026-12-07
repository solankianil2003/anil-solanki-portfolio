import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Command, Download, Menu, X, Terminal } from 'lucide-react';
import { PROFILE } from '../data/resumeData';

const NAV_LINKS = [
  { id: 'hero', label: 'Overview' },
  { id: 'competencies', label: 'Blueprint' },
  { id: 'skills', label: 'Stack' },
  { id: 'work', label: 'Work' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeId, setActiveId] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollPct(Math.round(latest * 100));
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        return { id: link.id, top: Math.abs(el.getBoundingClientRect().top - 160) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveId(offsets[0].id);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 pt-4 pointer-events-none">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto max-w-6xl pointer-events-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'glass-panel shadow-[0_12px_40px_rgba(0,0,0,0.55)] px-4 sm:px-5 py-2.5'
            : 'bg-transparent border border-transparent px-2 py-2.5'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={() => handleNavClick('hero')}
            className="flex items-center gap-2.5 group text-left"
          >
            <motion.div
              whileHover={{ rotate: 180, scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400/25 via-violet-400/20 to-fuchsia-400/25 border border-cyan-400/40 flex items-center justify-center text-cyan-300 group-hover:border-fuchsia-300/60 transition-colors"
            >
              <Terminal className="w-4 h-4" />
            </motion.div>
            <div>
              <span className="font-display font-semibold text-sm sm:text-base tracking-tight text-white block leading-none">
                {PROFILE.displayName}
              </span>
              <span className="font-mono text-[10px] text-slate-400 tracking-wider uppercase">
                Full Stack Dev
              </span>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1 rounded-xl bg-white/[0.03] border border-white/[0.06] p-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-white/[0.09] border border-white/10 -z-10"
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-mono bg-white/[0.03] border border-white/10 text-cyan-300 tabular-nums">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {String(scrollPct).padStart(2, '0')}%
            </span>

            <button
              onClick={onOpenPalette}
              title="Open Command Palette (Ctrl+K)"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-mono bg-white/[0.04] text-slate-300 border border-white/10 hover:border-cyan-400/40 hover:text-white transition-all"
            >
              <Command className="w-3.5 h-3.5 text-cyan-300" />
              <span>K</span>
            </button>

            <a
              href={PROFILE.resumePath}
              download="Anil_Solanki_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium bg-cyan-400/10 text-cyan-300 border border-cyan-400/30 hover:bg-cyan-400/20 hover:border-cyan-300/60 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-xl bg-white/[0.05] border border-white/10 text-slate-200"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden mt-3 pt-3 border-t border-white/10"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      activeId === item.id
                        ? 'bg-cyan-400/10 text-cyan-300 border border-cyan-400/20'
                        : 'text-slate-300 hover:bg-white/[0.05]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenPalette();
                  }}
                  className="mt-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-mono bg-white/[0.05] border border-white/10 text-slate-200"
                >
                  <Command className="w-4 h-4 text-cyan-300" />
                  Quick Command Menu
                </button>
                <a
                  href={PROFILE.resumePath}
                  download="Anil_Solanki_Resume.pdf"
                  className="mt-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-cyan-400 text-slate-950"
                >
                  <Download className="w-4 h-4" />
                  Download Resume PDF
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}

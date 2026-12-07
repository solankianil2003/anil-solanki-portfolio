import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Code2, Sparkles, Terminal } from 'lucide-react';

const BOOT_CODE = `import { Portfolio, Pipeline, AuroraTheme } from '@anil/studio';

export default function AnilSolankiSite() {
  return (
    <Portfolio owner="Anil Solanki" role="Full Stack Developer">
      <Pipeline stack={['TypeScript', 'React', 'Node.js', 'RabbitMQ', 'Redis']} />
      <AuroraTheme mode="multi-hue" animations="gpu-60fps" />
    </Portfolio>
  );
}`;

const CURTAIN_COLUMNS = [0, 1, 2, 3, 4];

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [charCount, setCharCount] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  const totalChars = BOOT_CODE.length;
  const progress = Math.min(100, Math.round((charCount / totalChars) * 100));
  const codeDone = charCount >= totalChars;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDone(true);
      onComplete();
      return;
    }

    let count = 0;
    // Ultra-fast realistic coding burst (~1.4s total)
    const interval = setInterval(() => {
      count += 6;
      if (count >= totalChars) {
        setCharCount(totalChars);
        clearInterval(interval);
        setTimeout(() => {
          setExiting(true);
          setTimeout(() => {
            setDone(true);
            onComplete();
          }, 720);
        }, 260);
      } else {
        setCharCount(count);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [onComplete, totalChars]);

  const handleSkip = () => {
    if (exiting || done) return;
    setCharCount(totalChars);
    setExiting(true);
    setTimeout(() => {
      setDone(true);
      onComplete();
    }, 620);
  };

  if (done) return null;

  const typedLines = BOOT_CODE.slice(0, charCount).split('\n');

  return (
    <div
      aria-hidden={exiting}
      className="fixed inset-0 z-[100] pointer-events-auto select-none overflow-hidden"
    >
      {/* 5-Column Staggered Architectural Shutter Curtain */}
      <div className="absolute inset-0 grid grid-cols-5 pointer-events-none">
        {CURTAIN_COLUMNS.map((col) => (
          <motion.div
            key={col}
            initial={{ y: '0%' }}
            animate={{ y: exiting ? '-105%' : '0%' }}
            transition={{
              duration: 0.62,
              delay: exiting ? col * 0.05 : 0,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="h-full w-full bg-[#04060c] border-r border-white/[0.04] last:border-r-0 relative"
          >
            <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-cyan-400/50 via-fuchsia-500/50 to-amber-400/50" />
          </motion.div>
        ))}
      </div>

      {/* Foreground Code-to-Site Boot Stage */}
      <AnimatePresence>
        {!exiting && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.22 } }}
            className="relative z-10 h-full w-full flex flex-col justify-between p-4 sm:p-10 md:p-12 bg-grid-pattern"
          >
            <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[620px] h-[320px] sm:h-[620px] rounded-full bg-gradient-to-tr from-cyan-500/20 via-violet-500/20 to-fuchsia-500/20 blur-[120px]" />

            {/* Top Bar */}
            <div className="relative z-10 flex items-center justify-between gap-3 font-mono text-[11px] sm:text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-slate-200 tracking-wider">ANIL SOLANKI // BUILDING SITE</span>
              </div>

              <button
                type="button"
                onClick={handleSkip}
                className="px-3 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 text-slate-200 transition-colors"
              >
                Skip →
              </button>
            </div>

            {/* Center IDE Window Writing Site Code Live */}
            <div className="relative z-10 mx-auto max-w-2xl w-full my-auto space-y-5">
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400/25 via-violet-500/25 to-fuchsia-500/25 border border-cyan-400/40 flex items-center justify-center shadow-[0_0_24px_rgba(34,211,238,0.35)]">
                  <Terminal className="w-5 h-5 text-cyan-200" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
                    <Sparkles className="w-3 h-3 text-fuchsia-300" />
                    <span>Compiling UI in Real Time</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-4xl font-bold text-gradient-cyan leading-tight">
                    Anil Solanki
                  </h2>
                </div>
              </div>

              <div className="p-[1.5px] rounded-2xl bg-gradient-to-r from-cyan-400/50 via-violet-500/50 to-fuchsia-500/50 shadow-2xl">
                <div className="rounded-[15px] bg-[#060a14]/95 backdrop-blur-xl overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-white/[0.02]">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
                      <Code2 className="w-3.5 h-3.5 text-cyan-300" />
                      <span>src/App.tsx</span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded-full ${
                        codeDone
                          ? 'bg-emerald-400/20 text-emerald-300'
                          : 'bg-cyan-400/15 text-cyan-300'
                      }`}
                    >
                      {codeDone ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Rendered!</span>
                        </>
                      ) : (
                        <span>Writing JSX...</span>
                      )}
                    </span>
                  </div>

                  <div className="p-4 overflow-x-auto">
                    <pre className="font-mono text-[11px] sm:text-xs leading-relaxed min-h-[170px] text-slate-200">
                      {typedLines.map((line, i) => {
                        const isLast = i === typedLines.length - 1;
                        const isTag = line.includes('<') || line.includes('/>');
                        const isImport = line.trim().startsWith('import ');
                        return (
                          <div key={i} className="flex">
                            <span className="w-6 shrink-0 text-slate-600 select-none text-right pr-3">
                              {i + 1}
                            </span>
                            <code
                              className={
                                isImport
                                  ? 'text-fuchsia-300'
                                  : isTag
                                    ? 'text-cyan-200'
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
              </div>

              {/* Luminous Progress Beam */}
              <div className="relative w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 via-emerald-400 via-violet-500 to-fuchsia-500 rounded-full relative transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                >
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-[0_0_12px_#fff]" />
                </div>
              </div>
            </div>

            {/* Bottom Telemetry Bar */}
            <div className="relative z-10 flex items-end justify-between gap-4">
              <div className="font-mono text-[10px] sm:text-xs text-slate-400">
                <p className="text-slate-300">
                  {codeDone ? '✓ Build Ready — Opening Portfolio' : '⚡ Streaming TSX Components...'}
                </p>
              </div>

              <div className="font-display text-3xl sm:text-6xl font-bold tabular-nums text-gradient-cyan leading-none">
                {String(progress).padStart(2, '0')}
                <span className="text-lg sm:text-2xl text-slate-400 ml-1">%</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

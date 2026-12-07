import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Command,
  Copy,
  Download,
  ExternalLink,
  Layers,
  Mail,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/resumeData';
import { FESTIVALS, useFestival } from '../context/FestivalContext';

interface CommandAction {
  id: string;
  label: string;
  hint: string;
  group: 'Navigation' | 'Quick Actions' | 'Festival Themes';
  icon: typeof Terminal;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const { setFestivalId } = useFestival();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
        else window.dispatchEvent(new CustomEvent('open-command-palette'));
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const jumpTo = (id: string) => {
    onClose();
    setQuery('');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast(`${label} copied!`);
      setTimeout(() => {
        setToast(null);
        onClose();
      }, 900);
    } catch {
      onClose();
    }
  };

  const actions: CommandAction[] = [
    {
      id: 'nav-hero',
      label: 'Overview & Live Pipeline',
      hint: 'Jump to Hero',
      group: 'Navigation',
      icon: Terminal,
      run: () => jumpTo('hero'),
    },
    {
      id: 'nav-live-coding',
      label: 'Live Coding & Execution Studio',
      hint: 'Watch Code Run',
      group: 'Navigation',
      icon: Command,
      run: () => jumpTo('live-coding'),
    },
    {
      id: 'nav-blueprint',
      label: 'Engineering Blueprint (Scroll Stage)',
      hint: 'Architecture Pillars',
      group: 'Navigation',
      icon: Layers,
      run: () => jumpTo('competencies'),
    },
    {
      id: 'nav-skills',
      label: 'Technical Stack Matrix',
      hint: 'Filter 7 Domains',
      group: 'Navigation',
      icon: Command,
      run: () => jumpTo('skills'),
    },
    {
      id: 'nav-work',
      label: 'Production SaaS & POLYFORGE',
      hint: 'Case Studies',
      group: 'Navigation',
      icon: ExternalLink,
      run: () => jumpTo('work'),
    },
    {
      id: 'nav-integrations',
      label: 'Production Integrations Orbit',
      hint: 'Stripe · Gemini · R2 · Meta',
      group: 'Navigation',
      icon: Layers,
      run: () => jumpTo('integrations'),
    },
    {
      id: 'nav-journey',
      label: 'Experience & BCA Education',
      hint: 'Timeline',
      group: 'Navigation',
      icon: Layers,
      run: () => jumpTo('journey'),
    },
    {
      id: 'nav-contact',
      label: 'Contact & Direct Message',
      hint: 'Hire / Connect',
      group: 'Navigation',
      icon: Mail,
      run: () => jumpTo('contact'),
    },
    {
      id: 'act-resume',
      label: 'Download Resume PDF',
      hint: 'Anil_Solanki_Resume.pdf',
      group: 'Quick Actions',
      icon: Download,
      run: () => {
        const a = document.createElement('a');
        a.href = PROFILE.resumePath;
        a.download = 'Anil_Solanki_Resume.pdf';
        a.click();
        onClose();
      },
    },
    {
      id: 'act-email',
      label: `Copy Email (${PROFILE.email})`,
      hint: 'Clipboard',
      group: 'Quick Actions',
      icon: Copy,
      run: () => copyText(PROFILE.email, 'Email'),
    },
    {
      id: 'act-phone',
      label: `Copy Phone (${PROFILE.phone})`,
      hint: 'Clipboard',
      group: 'Quick Actions',
      icon: Copy,
      run: () => copyText(PROFILE.phone, 'Phone'),
    },
    ...FESTIVALS.map((f) => ({
      id: `fest-${f.id}`,
      label: `Theme: ${f.name} (${f.region})`,
      hint: f.tagline,
      group: 'Festival Themes' as const,
      icon: Layers,
      run: () => {
        setFestivalId(f.id);
        onClose();
      },
    })),
  ];

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.hint.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-md flex items-start justify-center pt-[14vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -16 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl glass-panel rounded-2xl border border-white/15 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-4 h-4 text-cyan-400 shrink-0" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a section, skill, or action (e.g. Resume, Email, Work)..."
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="text-center py-8 text-sm text-slate-500 font-mono">
                  No matching commands found.
                </p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={item.run}
                      className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left hover:bg-white/[0.07] transition-colors group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-cyan-300 group-hover:border-cyan-400/40">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-slate-100 truncate">
                            {item.label}
                          </div>
                          <div className="font-mono text-[11px] text-slate-500">{item.group}</div>
                        </div>
                      </div>
                      <span className="font-mono text-[11px] text-slate-400 shrink-0">
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span>{toast ? <span className="text-emerald-400">{toast}</span> : 'Press ESC to close'}</span>
              <span>⌘K / Ctrl+K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

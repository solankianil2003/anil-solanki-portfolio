import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/resumeData';
import { SpotlightCard } from './SpotlightCard';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const copyValue = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Hi Anil,\n\n${message}\n\nFrom: ${name}\nReply-To: ${senderEmail}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24 px-4 sm:px-6">
      <div className="pointer-events-none absolute bottom-10 right-1/4 w-[480px] h-[360px] rounded-full bg-gradient-to-tr from-fuchsia-500/15 via-cyan-400/15 to-amber-400/10 blur-[130px]" />

      <div className="mx-auto max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 min-w-0 space-y-5">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-400/15 to-fuchsia-400/15 border border-emerald-400/30 text-emerald-200 font-mono text-xs"
              >
                <Mail className="w-3.5 h-3.5 text-fuchsia-300" />
                <span>LET&apos;S BUILD SOMETHING</span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ delay: 0.06 }}
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
              >
                Ready for your next{' '}
                <span className="text-gradient-cyan">production build.</span>
              </motion.h2>

              <p className="text-slate-300/90 text-base leading-relaxed">
                Open to Full Stack Developer roles and freelance SaaS / distributed pipeline builds.
                Reach out directly via email or phone.
              </p>
            </div>

            <div className="space-y-3">
              {/* Email copy card */}
              <SpotlightCard spotlightColor="rgba(34, 211, 238, 0.2)" className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400/20 to-sky-500/20 border border-cyan-400/35 flex items-center justify-center text-cyan-300 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] text-cyan-300">EMAIL</span>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-sm font-medium text-white hover:text-cyan-300 truncate block"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => copyValue(PROFILE.email, 'email')}
                    className="px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-cyan-400/20 border border-white/15 font-mono text-xs text-slate-200 inline-flex items-center gap-1.5 shrink-0 transition-colors"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </SpotlightCard>

              {/* Phone copy card */}
              <SpotlightCard spotlightColor="rgba(52, 211, 153, 0.2)" className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400/20 to-teal-500/20 border border-emerald-400/35 flex items-center justify-center text-emerald-300 shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] text-emerald-300">PHONE</span>
                      <a
                        href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                        className="text-sm font-medium text-white hover:text-emerald-300 block"
                      >
                        {PROFILE.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => copyValue(PROFILE.phone, 'phone')}
                    className="px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-emerald-400/20 border border-white/15 font-mono text-xs text-slate-200 inline-flex items-center gap-1.5 shrink-0 transition-colors"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </SpotlightCard>

              {/* Location + Resume card */}
              <SpotlightCard spotlightColor="rgba(232, 121, 249, 0.2)" className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-400/20 to-fuchsia-500/20 border border-fuchsia-400/35 flex items-center justify-center text-fuchsia-300 shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block font-mono text-[11px] text-fuchsia-300">LOCATION</span>
                      <span className="text-sm font-medium text-white">{PROFILE.location}</span>
                    </div>
                  </div>
                  <a
                    href={PROFILE.resumePath}
                    download="Anil_Solanki_Resume.pdf"
                    className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-400/20 to-rose-400/20 hover:from-amber-400/30 hover:to-rose-400/30 border border-amber-400/35 font-mono text-xs text-amber-200 inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>PDF</span>
                  </a>
                </div>
              </SpotlightCard>
            </div>
          </div>

          {/* Interactive Message Form */}
          <div className="lg:col-span-7 min-w-0">
            <SpotlightCard spotlightColor="rgba(168, 85, 247, 0.22)" className="p-5 sm:p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Send a direct message
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Composes a pre-filled email directly to{' '}
                      <span className="text-cyan-300">{PROFILE.email}</span>.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block font-mono text-xs text-slate-300 mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Recruiter / Founder"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/70 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-xs text-slate-300 mb-1.5">
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-fuchsia-400/70 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-slate-300 mb-1.5">
                      Project or Role Details
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the role, SaaS architecture, or pipeline you'd like to build..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400/70 transition-colors resize-none"
                    />
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  type="submit"
                  className="relative overflow-hidden w-full py-3.5 px-6 rounded-xl font-bold text-sm bg-gradient-to-r from-cyan-400 via-emerald-400 via-violet-400 to-fuchsia-400 text-slate-950 inline-flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(168,85,247,0.35)] hover:shadow-[0_0_40px_rgba(34,211,238,0.5)] transition-shadow"
                >
                  <motion.span
                    animate={{ x: ['-120%', '220%'] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent skew-x-[-20deg]"
                  />
                  <Send className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">
                    {submitted ? 'Opening Email Client...' : 'Send Message via Email'}
                  </span>
                </motion.button>
              </form>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}

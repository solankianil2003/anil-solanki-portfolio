import { motion } from 'framer-motion';

export function SectionDivider() {
  return (
    <div aria-hidden="true" className="relative mx-auto max-w-6xl px-4 sm:px-6">
      <div className="relative h-[1.5px] w-full bg-gradient-to-r from-cyan-400/15 via-fuchsia-500/20 to-amber-400/15 overflow-hidden">
        <motion.div
          animate={{ x: ['-40%', '140%'] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-y-0 w-56 bg-gradient-to-r from-transparent via-cyan-300 via-yellow-300 via-pink-400 to-transparent shadow-[0_0_14px_rgba(244,114,182,0.8)]"
        />
      </div>
    </div>
  );
}

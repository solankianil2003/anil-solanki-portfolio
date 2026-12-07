import { motion } from 'framer-motion';

export function AuroraWaveVisualizer() {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 w-full overflow-hidden h-20 sm:h-28 -mb-4 pointer-events-none"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="w-[200%] h-full"
      >
        <defs>
          <linearGradient id="waveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#a855f7" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="waveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#f472b6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#facc15" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        <motion.path
          d="M0,60 C180,10 360,110 540,60 C720,10 900,110 1080,60 C1260,10 1440,110 1440,60 L1440,120 L0,120 Z"
          fill="url(#waveGrad1)"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        />

        <motion.path
          d="M0,74 C200,115 400,20 600,74 C800,115 1000,20 1200,74 C1320,100 1440,40 1440,74 L1440,120 L0,120 Z"
          fill="url(#waveGrad2)"
          animate={{ x: ['-50%', '0%'] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        />
      </svg>
    </div>
  );
}

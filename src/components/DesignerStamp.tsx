import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export function DesignerStamp({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center select-none ${className}`}
      aria-hidden="true"
    >
      {/* Rotating circular SVG typography */}
      <motion.svg
        viewBox="0 0 120 120"
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        className="w-full h-full"
      >
        <defs>
          <path
            id="stampCirclePath"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
          <linearGradient id="stampGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#e879f9" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
        </defs>
        <text
          fill="url(#stampGrad)"
          fontSize="9.3"
          fontWeight="600"
          letterSpacing="2.35"
          className="font-mono uppercase"
        >
          <textPath href="#stampCirclePath" startOffset="0%">
            FULL STACK • MOTION • ARCHITECTURE •
          </textPath>
        </text>
      </motion.svg>

      {/* Center pulsing badge */}
      <motion.div
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-400/20 via-violet-500/25 to-fuchsia-500/25 border border-cyan-400/40 backdrop-blur-md flex items-center justify-center shadow-[0_0_24px_rgba(232,121,249,0.35)]"
      >
        <Sparkles className="w-4 h-4 text-cyan-200" />
      </motion.div>
    </div>
  );
}

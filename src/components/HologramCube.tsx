import { motion } from 'framer-motion';

const FACES = [
  { label: 'TS', transform: 'rotateY(0deg) translateZ(26px)', border: 'border-cyan-400/60 text-cyan-300 bg-cyan-400/10' },
  { label: 'UI', transform: 'rotateY(180deg) translateZ(26px)', border: 'border-emerald-400/60 text-emerald-300 bg-emerald-400/10' },
  { label: 'MQ', transform: 'rotateY(90deg) translateZ(26px)', border: 'border-amber-400/60 text-amber-300 bg-amber-400/10' },
  { label: 'R2', transform: 'rotateY(-90deg) translateZ(26px)', border: 'border-violet-400/60 text-violet-300 bg-violet-400/10' },
  { label: 'AI', transform: 'rotateX(90deg) translateZ(26px)', border: 'border-fuchsia-400/60 text-fuchsia-300 bg-fuchsia-400/10' },
  { label: 'DB', transform: 'rotateX(-90deg) translateZ(26px)', border: 'border-rose-400/60 text-rose-300 bg-rose-400/10' },
];

export function HologramCube({ className = '' }: { className?: string }) {
  return (
    <div
      style={{ perspective: 400 }}
      className={`w-[52px] h-[52px] flex items-center justify-center select-none ${className}`}
      aria-hidden="true"
    >
      <motion.div
        animate={{
          rotateX: [0, 360],
          rotateY: [0, 360],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-[52px] h-[52px]"
      >
        {FACES.map((face) => (
          <div
            key={face.label}
            style={{ transform: face.transform }}
            className={`absolute inset-0 rounded-lg border backdrop-blur-sm flex items-center justify-center font-mono text-xs font-bold shadow-[0_0_14px_rgba(34,211,238,0.2)] ${face.border}`}
          >
            {face.label}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

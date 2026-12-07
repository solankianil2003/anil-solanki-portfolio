import { motion } from 'framer-motion';

const TOKENS = [
  { text: 'async () =>', left: '2%', delay: 0, dur: 14, color: 'text-cyan-400/25' },
  { text: 'RabbitMQ', left: '4.5%', delay: 3, dur: 17, color: 'text-amber-400/25' },
  { text: 'TypeScript', left: '94%', delay: 1.5, dur: 15, color: 'text-fuchsia-400/25' },
  { text: 'Puppeteer', left: '91.5%', delay: 4.5, dur: 18, color: 'text-emerald-400/25' },
  { text: '<TSX />', left: '3%', delay: 7, dur: 16, color: 'text-violet-400/25' },
  { text: 'R2 · S3', left: '95%', delay: 6, dur: 13, color: 'text-sky-400/25' },
];

export function FloatingCodeGlyphs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none hidden xl:block fixed inset-0 z-0 overflow-hidden select-none"
    >
      {TOKENS.map((item) => (
        <motion.span
          key={item.text + item.left}
          style={{ left: item.left }}
          initial={{ y: '105vh', opacity: 0 }}
          animate={{ y: '-12vh', opacity: [0, 0.8, 0.8, 0] }}
          transition={{
            duration: item.dur,
            delay: item.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          className={`absolute font-mono text-[11px] font-semibold tracking-wider ${item.color}`}
        >
          {item.text}
        </motion.span>
      ))}
    </div>
  );
}

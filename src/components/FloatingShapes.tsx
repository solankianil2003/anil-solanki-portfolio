import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useFestival } from '../context/FestivalContext';

function KiteVector({ idSuffix, c1, c2, c3 }: { idSuffix: string; c1: string; c2: string; c3: string }) {
  return (
    <svg viewBox="0 0 120 180" className="w-full h-full">
      <defs>
        <linearGradient id={`kite${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={c1} />
          <stop offset="50%" stopColor={c2} />
          <stop offset="100%" stopColor={c3} />
        </linearGradient>
      </defs>
      <polygon
        points="60,10 104,52 60,100 16,52"
        fill={`url(#kite${idSuffix})`}
        fillOpacity="0.26"
        stroke={`url(#kite${idSuffix})`}
        strokeWidth="2.2"
      />
      <line x1="60" y1="10" x2="60" y2="100" stroke={c2} strokeWidth="1.2" opacity="0.85" />
      <path d="M 16 52 Q 60 36 104 52" fill="none" stroke={c1} strokeWidth="1.2" opacity="0.85" />
      <motion.path
        d="M 60 100 Q 44 124 62 142 T 56 176"
        fill="none"
        stroke={`url(#kite${idSuffix})`}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="10 6"
        animate={{ strokeDashoffset: [32, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
      />
    </svg>
  );
}

function RocketCrackerVector() {
  return (
    <svg viewBox="0 0 120 160" className="w-full h-full">
      <defs>
        <linearGradient id="rocketBody" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="50%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#f43f5e" />
        </linearGradient>
      </defs>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <motion.line
          key={deg}
          x1="60"
          y1="26"
          x2="60"
          y2="10"
          stroke={deg % 90 === 0 ? '#fde047' : '#f472b6'}
          strokeWidth="2"
          strokeLinecap="round"
          transform={`rotate(${deg} 60 26)`}
          animate={{ opacity: [0.25, 1, 0.25] }}
          transition={{ duration: 1.5, delay: (deg / 360) * 0.8, repeat: Infinity }}
        />
      ))}
      <motion.g
        animate={{ y: [3, -4, 3] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <polygon
          points="60,34 74,56 46,56"
          fill="#f43f5e"
          fillOpacity="0.45"
          stroke="#fde047"
          strokeWidth="1.8"
        />
        <rect
          x="50"
          y="56"
          width="20"
          height="36"
          rx="3"
          fill="url(#rocketBody)"
          fillOpacity="0.32"
          stroke="url(#rocketBody)"
          strokeWidth="2"
        />
        <line x1="56" y1="92" x2="52" y2="140" stroke="#fbbf24" strokeWidth="1.8" opacity="0.75" />
        <motion.path
          d="M54 92 Q60 118 66 92"
          fill="#fde047"
          fillOpacity="0.7"
          stroke="#fb923c"
          strokeWidth="1.8"
          animate={{ scaleY: [0.85, 1.3, 0.9] }}
          transition={{ duration: 0.45, repeat: Infinity }}
          style={{ transformOrigin: '60px 92px' }}
        />
      </motion.g>
    </svg>
  );
}

function MandalaVector() {
  return (
    <motion.svg
      viewBox="0 0 140 140"
      animate={{ rotate: 360 }}
      transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
      className="w-full h-full will-change-transform"
    >
      <circle cx="70" cy="70" r="56" fill="none" stroke="#f43f5e" strokeWidth="1.6" strokeDasharray="8 6" />
      <circle cx="70" cy="70" r="40" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="4 6" />
      <polygon points="70,18 92,70 70,122 48,70" fill="none" stroke="#34d399" strokeWidth="1.4" opacity="0.85" />
      <polygon points="18,70 70,48 122,70 70,92" fill="none" stroke="#e879f9" strokeWidth="1.4" opacity="0.85" />
      <circle cx="70" cy="70" r="10" fill="#fbbf24" fillOpacity="0.25" stroke="#fbbf24" strokeWidth="1.6" />
    </motion.svg>
  );
}

function HoliSplashVector() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full">
      <circle cx="54" cy="56" r="24" fill="#ec4899" fillOpacity="0.26" stroke="#ec4899" strokeWidth="2" />
      <circle cx="84" cy="40" r="10" fill="#facc15" fillOpacity="0.32" stroke="#facc15" strokeWidth="1.8" />
      <circle cx="34" cy="86" r="8" fill="#22d3ee" fillOpacity="0.32" stroke="#22d3ee" strokeWidth="1.8" />
      <circle cx="82" cy="84" r="6" fill="#a855f7" fillOpacity="0.35" stroke="#a855f7" strokeWidth="1.6" />
      <circle cx="24" cy="36" r="5" fill="#4ade80" fillOpacity="0.35" stroke="#4ade80" strokeWidth="1.6" />
    </svg>
  );
}

function SnowflakeVector() {
  return (
    <motion.svg
      viewBox="0 0 120 120"
      animate={{ rotate: 360 }}
      transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
      className="w-full h-full will-change-transform"
    >
      {[0, 60, 120].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 60 60)`}>
          <line x1="60" y1="12" x2="60" y2="108" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" />
          <polyline points="50,24 60,34 70,24" fill="none" stroke="#34d399" strokeWidth="1.6" />
          <polyline points="50,96 60,86 70,96" fill="none" stroke="#fb7185" strokeWidth="1.6" />
        </g>
      ))}
      <circle cx="60" cy="60" r="8" fill="#38bdf8" fillOpacity="0.25" stroke="#bae6fd" strokeWidth="1.6" />
    </motion.svg>
  );
}

function LanternVector() {
  return (
    <svg viewBox="0 0 120 150" className="w-full h-full">
      <path
        d="M36 28 Q60 16 84 28 L76 94 Q60 102 44 94 Z"
        fill="#fb923c"
        fillOpacity="0.26"
        stroke="#facc15"
        strokeWidth="2.2"
      />
      <ellipse cx="60" cy="94" rx="16" ry="5" fill="none" stroke="#facc15" strokeWidth="1.6" />
      <motion.circle
        cx="60"
        cy="78"
        r="7"
        fill="#fde047"
        animate={{ opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      />
      <line x1="60" y1="100" x2="60" y2="132" stroke="#e879f9" strokeWidth="1.6" strokeDasharray="4 4" />
    </svg>
  );
}

export function FloatingShapes() {
  const { festival } = useFestival();
  const { scrollYProgress } = useScroll();

  const ySlow = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const yFast = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const id = festival.id;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="relative w-full h-full"
        >
          {/* Slot 1: Top-Left (Outer div = scroll parallax ONLY, Inner div = sway ONLY) */}
          <motion.div
            style={{ y: ySlow }}
            className="hidden md:block absolute top-32 left-5 w-24 h-32 opacity-40 will-change-transform"
          >
            <motion.div
              animate={{ rotate: [-6, 6, -6], y: [-5, 7, -5] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-full"
            >
              {id === 'diwali' ? (
                <RocketCrackerVector />
              ) : id === 'holi' ? (
                <HoliSplashVector />
              ) : id === 'navratri' ? (
                <MandalaVector />
              ) : id === 'christmas' ? (
                <SnowflakeVector />
              ) : id === 'newyear' ? (
                <LanternVector />
              ) : (
                <KiteVector idSuffix="1" c1="#22d3ee" c2="#facc15" c3="#f472b6" />
              )}
            </motion.div>
          </motion.div>

          {/* Slot 2: Mid-Right */}
          <motion.div
            style={{ y: yFast }}
            className="hidden lg:block absolute top-[26%] right-8 w-24 h-32 opacity-40 will-change-transform"
          >
            <motion.div
              animate={{ rotate: [8, -5, 8], x: [-5, 6, -5] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-full"
            >
              {id === 'uttarayan' ? (
                <KiteVector idSuffix="2" c1="#a855f7" c2="#34d399" c3="#fb923c" />
              ) : id === 'diwali' ? (
                <RocketCrackerVector />
              ) : id === 'holi' ? (
                <HoliSplashVector />
              ) : id === 'navratri' ? (
                <MandalaVector />
              ) : id === 'christmas' ? (
                <SnowflakeVector />
              ) : id === 'newyear' ? (
                <LanternVector />
              ) : (
                <MandalaVector />
              )}
            </motion.div>
          </motion.div>

          {/* Slot 3: Mid-Left */}
          <motion.div
            style={{ y: ySlow }}
            className="hidden sm:block absolute top-[55%] left-8 w-20 h-24 opacity-35 will-change-transform"
          >
            <motion.div
              animate={{ y: [6, -6, 6] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-full"
            >
              {id === 'uttarayan' ? (
                <KiteVector idSuffix="3" c1="#fb7185" c2="#fbbf24" c3="#38bdf8" />
              ) : id === 'diwali' ? (
                <RocketCrackerVector />
              ) : id === 'navratri' ? (
                <MandalaVector />
              ) : id === 'christmas' ? (
                <SnowflakeVector />
              ) : id === 'newyear' ? (
                <LanternVector />
              ) : (
                <HoliSplashVector />
              )}
            </motion.div>
          </motion.div>

          {/* Slot 4: Bottom-Left */}
          <motion.div
            style={{ y: ySlow }}
            className="hidden md:block absolute bottom-32 left-10 w-20 h-28 opacity-35 will-change-transform"
          >
            <motion.div
              animate={{ rotate: [5, -8, 5] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-full"
            >
              {id === 'uttarayan' ? (
                <KiteVector idSuffix="4" c1="#34d399" c2="#22d3ee" c3="#e879f9" />
              ) : id === 'holi' ? (
                <HoliSplashVector />
              ) : id === 'navratri' ? (
                <MandalaVector />
              ) : id === 'christmas' ? (
                <SnowflakeVector />
              ) : id === 'newyear' ? (
                <LanternVector />
              ) : (
                <RocketCrackerVector />
              )}
            </motion.div>
          </motion.div>

          {/* Slot 5: Bottom-Right */}
          <motion.div
            style={{ y: yFast }}
            className="hidden sm:block absolute bottom-52 right-12 w-20 h-24 opacity-35 will-change-transform"
          >
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-full"
            >
              {id === 'uttarayan' ? (
                <KiteVector idSuffix="5" c1="#facc15" c2="#fb7185" c3="#a855f7" />
              ) : id === 'diwali' ? (
                <RocketCrackerVector />
              ) : id === 'holi' ? (
                <HoliSplashVector />
              ) : id === 'navratri' ? (
                <MandalaVector />
              ) : id === 'christmas' ? (
                <SnowflakeVector />
              ) : (
                <SnowflakeVector />
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

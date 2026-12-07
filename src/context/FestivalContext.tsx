import { createContext, useContext, useState, type ReactNode } from 'react';

export type FestivalId =
  | 'all'
  | 'uttarayan'
  | 'diwali'
  | 'holi'
  | 'navratri'
  | 'christmas'
  | 'newyear'
  | 'galaxy';

export interface FestivalMeta {
  id: FestivalId;
  name: string;
  region: 'Blend' | 'India' | 'Global';
  tagline: string;
  pillGradient: string;
  sparkColors: string[];
  glowA: string;
  glowB: string;
}

export const FESTIVALS: FestivalMeta[] = [
  {
    id: 'all',
    name: 'All Festivals',
    region: 'Blend',
    tagline: 'Kites · Rockets · Holi · Mandalas · Snowflakes · Lanterns',
    pillGradient: 'from-cyan-400 via-fuchsia-400 to-amber-400',
    sparkColors: ['#22d3ee', '#34d399', '#facc15', '#fb923c', '#f472b6', '#a855f7', '#38bdf8', '#fb7185'],
    glowA: 'from-cyan-500/25 via-emerald-400/20 to-transparent',
    glowB: 'from-fuchsia-500/25 via-violet-500/20 to-amber-400/15',
  },
  {
    id: 'uttarayan',
    name: 'Uttarayan Kites',
    region: 'India',
    tagline: 'Colorful Surat Kites & Flowing Tail Ribbons',
    pillGradient: 'from-cyan-400 via-yellow-300 to-pink-500',
    sparkColors: ['#22d3ee', '#facc15', '#f472b6', '#fb923c', '#38bdf8', '#34d399'],
    glowA: 'from-cyan-500/28 via-sky-400/20 to-transparent',
    glowB: 'from-amber-400/25 via-pink-500/20 to-cyan-400/15',
  },
  {
    id: 'diwali',
    name: 'Diwali Crackers',
    region: 'India',
    tagline: 'Skyrockets, Firecrackers & Golden Starbursts',
    pillGradient: 'from-amber-300 via-orange-400 to-rose-500',
    sparkColors: ['#fde047', '#facc15', '#fb923c', '#f59e0b', '#fb7185', '#fef08a'],
    glowA: 'from-amber-400/28 via-orange-500/20 to-transparent',
    glowB: 'from-rose-500/25 via-yellow-400/20 to-amber-500/15',
  },
  {
    id: 'holi',
    name: 'Holi Colors',
    region: 'India',
    tagline: 'Vibrant Gulal Splashes & Neon Chromatics',
    pillGradient: 'from-pink-500 via-yellow-400 to-cyan-400',
    sparkColors: ['#ec4899', '#facc15', '#22d3ee', '#a855f7', '#4ade80', '#fb7185'],
    glowA: 'from-pink-500/28 via-fuchsia-500/20 to-transparent',
    glowB: 'from-yellow-400/22 via-cyan-400/22 to-lime-400/15',
  },
  {
    id: 'navratri',
    name: 'Navratri Garba',
    region: 'India',
    tagline: 'Rotating Mandalas & Festive Rhythm',
    pillGradient: 'from-rose-500 via-amber-400 to-emerald-400',
    sparkColors: ['#f43f5e', '#fbbf24', '#34d399', '#a855f7', '#fb923c', '#22d3ee'],
    glowA: 'from-rose-500/28 via-amber-400/20 to-transparent',
    glowB: 'from-emerald-400/22 via-violet-500/20 to-amber-400/15',
  },
  {
    id: 'christmas',
    name: 'Christmas Snow',
    region: 'Global',
    tagline: 'Crystalline Snowflakes & Aurora Frost',
    pillGradient: 'from-emerald-400 via-sky-300 to-rose-400',
    sparkColors: ['#34d399', '#bae6fd', '#f8fafc', '#fb7185', '#38bdf8', '#fde047'],
    glowA: 'from-sky-400/25 via-emerald-400/20 to-transparent',
    glowB: 'from-rose-500/20 via-cyan-300/20 to-emerald-400/15',
  },
  {
    id: 'newyear',
    name: 'New Year & Lanterns',
    region: 'Global',
    tagline: 'Sky Lanterns, Fireworks & Midnight Gold',
    pillGradient: 'from-violet-400 via-amber-300 to-fuchsia-500',
    sparkColors: ['#facc15', '#e879f9', '#38bdf8', '#fb923c', '#a855f7', '#ffffff'],
    glowA: 'from-violet-500/28 via-indigo-500/20 to-transparent',
    glowB: 'from-amber-400/25 via-fuchsia-500/22 to-sky-400/15',
  },
  {
    id: 'galaxy',
    name: 'Galaxy Cosmos',
    region: 'Global',
    tagline: 'Spiral Galaxy Arms, Nebula & Shooting Stars',
    pillGradient: 'from-indigo-400 via-fuchsia-400 to-cyan-400',
    sparkColors: ['#22d3ee', '#a855f7', '#e879f9', '#bae6fd', '#fde68a', '#34d399'],
    glowA: 'from-indigo-500/30 via-violet-500/22 to-transparent',
    glowB: 'from-fuchsia-500/28 via-cyan-400/22 to-amber-300/12',
  },
];

interface FestivalContextValue {
  festival: FestivalMeta;
  setFestivalId: (id: FestivalId) => void;
}

const FestivalContext = createContext<FestivalContextValue>({
  festival: FESTIVALS[0],
  setFestivalId: () => {},
});

export function FestivalProvider({ children }: { children: ReactNode }) {
  const [festivalId, setFestivalId] = useState<FestivalId>('all');
  const festival = FESTIVALS.find((f) => f.id === festivalId) ?? FESTIVALS[0];

  return (
    <FestivalContext.Provider value={{ festival, setFestivalId }}>
      {children}
    </FestivalContext.Provider>
  );
}

export function useFestival() {
  return useContext(FestivalContext);
}

import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import { FestivalProvider } from './context/FestivalContext';
import { Preloader } from './components/Preloader';
import { AmbientCanvas } from './components/AmbientCanvas';
import { GalaxyCanvas } from './components/GalaxyCanvas';
import { CursorTrailCanvas } from './components/CursorTrailCanvas';
import { FireworksCanvas } from './components/FireworksCanvas';
import { FloatingShapes } from './components/FloatingShapes';
import { FloatingCodeGlyphs } from './components/FloatingCodeGlyphs';
import { AuroraWaveVisualizer } from './components/AuroraWaveVisualizer';
import { VectorFlowGraphic } from './components/VectorFlowGraphic';
import { ClickBurst } from './components/ClickBurst';
import { CustomCursor } from './components/CustomCursor';
import { CommandPalette } from './components/CommandPalette';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { MobileDock } from './components/MobileDock';
import { HeroSection } from './components/HeroSection';
import { LiveCodingStudio } from './components/LiveCodingStudio';
import { CompetenciesSection } from './components/CompetenciesSection';
import { SkillsSection } from './components/SkillsSection';
import { ParallaxRibbon } from './components/ParallaxRibbon';
import { SectionDivider } from './components/SectionDivider';
import { WorkSection } from './components/WorkSection';
import { IntegrationsOrbit } from './components/IntegrationsOrbit';
import { TimelineSection } from './components/TimelineSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [, setLoaded] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onOpenPalette = () => setPaletteOpen(true);
    window.addEventListener('open-command-palette', onOpenPalette);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.removeEventListener('open-command-palette', onOpenPalette);
    };
  }, []);

  return (
    <FestivalProvider>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen bg-[#05070e] text-slate-100 bg-grid-pattern">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-noise-overlay opacity-35 z-0" />
        <Preloader onComplete={() => setLoaded(true)} />
        <GalaxyCanvas />
        <AmbientCanvas />
        <CursorTrailCanvas />
        <FireworksCanvas />
        <FloatingShapes />
        <FloatingCodeGlyphs />
        <ClickBurst />
        <CustomCursor />
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />

        <ScrollProgress />
        <Navbar onOpenPalette={() => setPaletteOpen(true)} />
        <MobileDock onOpenPalette={() => setPaletteOpen(true)} />

        <main className="relative z-10">
          <HeroSection />
          <SectionDivider />
          <LiveCodingStudio />
          <SectionDivider />
          <CompetenciesSection />
          <VectorFlowGraphic />
          <SectionDivider />
          <SkillsSection />
          <ParallaxRibbon />
          <WorkSection />
          <SectionDivider />
          <IntegrationsOrbit />
          <SectionDivider />
          <TimelineSection />
          <SectionDivider />
          <ContactSection />
          <AuroraWaveVisualizer />
        </main>

        <Footer onOpenPalette={() => setPaletteOpen(true)} />
      </div>
    </MotionConfig>
    </FestivalProvider>
  );
}

export default App;

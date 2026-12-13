import { useEffect, useState } from 'react';
import { CircuitBackdropCanvas } from './components/CircuitBackdropCanvas';
import { FlashEmblemStage } from './components/FlashEmblemStage';
import { PortalViews } from './components/PortalViews';
import { TopNavBar } from './components/TopNavBar';
import type { NavSection } from './data/labData';
import { parseInitialViewFromQuery } from './utils/portalLogic';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  const bootstrap = parseInitialViewFromQuery(
    typeof window !== 'undefined' ? window.location.search : '',
  );

  const [activeSection, setActiveSection] = useState<NavSection>(bootstrap.initialSection);
  const [bootProgress, setBootProgress] = useState<number>(bootstrap.skipIntro ? 100 : 12);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [parallaxOffset, setParallaxOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [flashBurst, setFlashBurst] = useState<boolean>(false);

  const introComplete = bootProgress >= 100;

  // Choreographed Flash boot ramp (0 -> 100%)
  useEffect(() => {
    if (bootProgress >= 100) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setBootProgress(100);
      return;
    }

    const timer = window.setInterval(() => {
      setBootProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(timer);
          return 100;
        }
        return Math.min(100, prev + 6);
      });
    }, 85);

    return () => window.clearInterval(timer);
  }, [bootProgress]);

  // Subtle mouse parallax for Flash stage depth
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (window.innerWidth < 768) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      setParallaxOffset({ x: nx, y: ny });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  const triggerFlashTransition = (nextSection: NavSection) => {
    if (nextSection === activeSection) return;
    setFlashBurst(true);
    window.setTimeout(() => {
      setActiveSection(nextSection);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 110);
    window.setTimeout(() => {
      setFlashBurst(false);
    }, 340);
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEngine.setEnabled(next);
  };

  const handleSkipIntro = () => {
    setBootProgress(100);
  };

  const handleReplayIntro = () => {
    setBootProgress(8);
    triggerFlashTransition('home');
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#040B14] text-slate-100">
      {/* Real-time animated PCB Circuit Board Canvas */}
      <CircuitBackdropCanvas
        bootProgress={bootProgress}
        parallaxOffset={parallaxOffset}
        dimmed={activeSection !== 'home'}
      />

      {/* Brief Flash optical shutter pulse on transitions */}
      {flashBurst && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 bg-cyan-300/15 backdrop-blur-[1px] transition-opacity duration-200"
        />
      )}

      {/* Top Navigation Bar */}
      <TopNavBar
        activeSection={activeSection}
        onSelectSection={triggerFlashTransition}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        introComplete={introComplete}
        onSkipIntro={handleSkipIntro}
        onReplayIntro={handleReplayIntro}
      />

      {/* Main Content Stage */}
      <main data-active-section={activeSection} className="relative z-10">
        {activeSection === 'home' ? (
          <FlashEmblemStage
            bootProgress={bootProgress}
            parallaxOffset={parallaxOffset}
            onEnterSite={(target) => triggerFlashTransition(target || 'research')}
          />
        ) : (
          <PortalViews section={activeSection} onNavigate={triggerFlashTransition} />
        )}
      </main>
    </div>
  );
}

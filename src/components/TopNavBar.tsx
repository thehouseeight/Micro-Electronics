import { useState } from 'react';
import { Volume2, VolumeX, Menu, X, RotateCcw, FastForward, Github, Globe } from 'lucide-react';
import { NAV_ITEMS, type NavSection } from '../data/labData';
import { soundEngine } from '../utils/soundEngine';

interface TopNavBarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  introComplete: boolean;
  onSkipIntro: () => void;
  onReplayIntro: () => void;
}

export function TopNavBar({
  activeSection,
  onSelectSection,
  soundEnabled,
  onToggleSound,
  introComplete,
  onSkipIntro,
  onReplayIntro,
}: TopNavBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (section: NavSection) => {
    soundEngine.playNavClick();
    onSelectSection(section);
    setMobileMenuOpen(false);
  };

  return (
    <header className="relative z-40 w-full border-b border-cyan-400/15 bg-[#040B14]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-8">
        {/* Mobile menu button + brand wordmark */}
        <div className="flex items-center gap-2.5 min-w-0 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-cyan-400/30 bg-slate-900/80 text-cyan-200 transition-colors hover:border-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
          <span className="font-display text-xs sm:text-sm font-bold tracking-wider text-white truncate">
            MICROELECTRONICS LAB
          </span>
        </div>

        {/* Desktop horizontal Flash nav bar */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeSection === item.id;
            return (
              <div key={item.id} className="flex items-center">
                {idx > 0 && (
                  <span aria-hidden="true" className="mx-2 text-xs text-cyan-400/40 select-none">
                    •
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  onMouseEnter={() => soundEngine.playHoverTick()}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-2 py-2 font-display text-xs font-semibold tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-300/80 hover:text-cyan-200'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-1 -bottom-[13px] h-[2px] rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)]"
                    />
                  )}
                </button>
              </div>
            );
          })}
        </nav>

        {/* Right utility controls: Sound toggle, Skip/Replay Intro, External links */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className={`inline-flex h-9 items-center gap-1.5 rounded border px-2.5 sm:px-3 font-mono text-[11px] font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-cyan-400 ${
              soundEnabled
                ? 'border-cyan-400/60 bg-cyan-950/60 text-cyan-200 shadow-[0_0_14px_rgba(34,211,238,0.2)]'
                : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-cyan-400/40 hover:text-white'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            )}
            <span>{soundEnabled ? 'SOUND: ON' : 'SOUND: OFF'}</span>
          </button>

          {activeSection === 'home' && !introComplete ? (
            <button
              type="button"
              onClick={() => {
                soundEngine.playNavClick();
                onSkipIntro();
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded border border-cyan-400/40 bg-slate-900/70 px-3 font-mono text-[11px] font-medium tracking-wider text-cyan-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-cyan-300 hover:bg-cyan-950/60 focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              <FastForward className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              <span>SKIP INTRO</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                soundEngine.playNavClick();
                onReplayIntro();
              }}
              className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded border border-slate-700 bg-slate-900/70 px-3 font-mono text-[11px] font-medium tracking-wider text-slate-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-cyan-400/40 hover:text-cyan-100 focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              <RotateCcw className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              <span>REPLAY INTRO</span>
            </button>
          )}

          <div className="hidden sm:flex items-center gap-1.5 pl-1">
            <a
              href="https://micro-electronics.us"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit micro-electronics.us portal"
              className="inline-flex h-9 w-9 items-center justify-center rounded border border-transparent text-slate-400 transition-colors hover:border-cyan-400/30 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => handleNavClick('research')}
              aria-label="Open open-source silicon research repositories"
              className="inline-flex h-9 w-9 items-center justify-center rounded border border-transparent text-slate-400 transition-colors hover:border-cyan-400/30 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-cyan-400/15 bg-[#050E1B]/95 px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between rounded px-3 py-2.5 text-left font-display text-xs font-semibold tracking-[0.12em] transition-colors ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-200 border border-cyan-400/40'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="font-mono text-[10px] text-cyan-300">ACTIVE</span>}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onReplayIntro();
              }}
              className="mt-1 flex items-center gap-2 rounded border border-slate-700 px-3 py-2 font-mono text-[11px] text-slate-300 hover:border-cyan-400/40"
            >
              <RotateCcw className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              <span>REPLAY INTRO SEQUENCE</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}

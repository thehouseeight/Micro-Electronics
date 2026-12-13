import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { CORPORATE_IDENTITY, FLASH_SATELLITE_NODES, type NavSection } from '../data/labData';
import { computeBootPhase } from '../utils/portalLogic';
import { soundEngine } from '../utils/soundEngine';

interface FlashEmblemStageProps {
  bootProgress: number;
  parallaxOffset: { x: number; y: number };
  onEnterSite: (targetSection?: NavSection) => void;
}

export function FlashEmblemStage({
  bootProgress,
  parallaxOffset,
  onEnterSite,
}: FlashEmblemStageProps) {
  const [selectedSatelliteId, setSelectedSatelliteId] = useState<string | null>(null);
  const phase = computeBootPhase(bootProgress);

  const selectedSatellite = FLASH_SATELLITE_NODES.find((n) => n.id === selectedSatelliteId) || null;

  const tiltX = parallaxOffset.y * -4.5;
  const tiltY = parallaxOffset.x * 4.5;

  // Generate 72 calibrated degree ticks for the outer Flash dial ring
  const ticks = Array.from({ length: 72 }, (_, i) => {
    const angle = i * 5;
    const isMajor = i % 6 === 0;
    return { angle, isMajor };
  });

  return (
    <section
      aria-label="Microelectronics Laboratory Flash Splash Stage"
      data-boot-complete={phase.complete ? 'true' : 'false'}
      className="relative flex min-h-[calc(100vh-61px)] flex-col items-center justify-between overflow-hidden px-4 py-6 sm:px-8 sm:py-8"
    >
      {/* Top spacer / subtle satellite HUD layer for desktop */}
      <div className="relative flex w-full max-w-[1320px] flex-1 flex-col items-center justify-center">
        {/* 4 Wireframe Holographic Satellite Nodes (Desktop / Tablet) */}
        <div className="pointer-events-none absolute inset-0 hidden md:block">
          {/* Top-Left: MEMS Topology Wireframe */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playNavClick();
              setSelectedSatelliteId((prev) => (prev === 'top-left' ? null : 'top-left'));
            }}
            onMouseEnter={() => soundEngine.playHoverTick()}
            aria-label="Inspect MEMS Topology schematic"
            style={{
              opacity: phase.tracesReady ? 0.92 : 0,
              transform: phase.tracesReady ? 'translateX(0)' : 'translateX(-20px)',
            }}
            className="pointer-events-auto group absolute top-6 left-8 lg:left-24 flex flex-col items-start gap-1.5 rounded border border-cyan-400/15 bg-[#061426]/80 p-3 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-cyan-300/70 focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            <svg viewBox="0 0 110 74" className="h-14 w-22 text-cyan-300" aria-hidden="true">
              <path
                d="M14 54 L36 22 L76 18 L94 42 L68 62 L24 62 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeOpacity="0.8"
              />
              <path
                d="M22 44 Q50 14 84 36 M20 52 Q52 28 86 48"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="1"
                className="animate-circuit-dash"
              />
              <circle cx="36" cy="22" r="2.2" fill="#7DD3FC" />
              <circle cx="76" cy="18" r="2.2" fill="#7DD3FC" />
              <circle cx="68" cy="62" r="2.2" fill="#7DD3FC" />
            </svg>
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-cyan-200/90">
              <span>MEMS TOPOLOGY</span>
              <span aria-hidden="true" className="text-cyan-400/50">·</span>
              <span className="text-cyan-300">12 nm</span>
            </div>
          </button>

          {/* Top-Right: Spectral Sweep Waveform & Radar */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playNavClick();
              setSelectedSatelliteId((prev) => (prev === 'top-right' ? null : 'top-right'));
            }}
            onMouseEnter={() => soundEngine.playHoverTick()}
            aria-label="Inspect 110 GHz Spectral Sweep schematic"
            style={{
              opacity: phase.tracesReady ? 0.92 : 0,
              transform: phase.tracesReady ? 'translateX(0)' : 'translateX(20px)',
            }}
            className="pointer-events-auto group absolute top-4 right-8 lg:right-24 flex flex-col items-end gap-1.5 rounded border border-cyan-400/15 bg-[#061426]/80 p-3 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-cyan-300/70 focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            <svg viewBox="0 0 130 74" className="h-14 w-26 text-cyan-300" aria-hidden="true">
              <rect x="4" y="6" width="122" height="62" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
              <path d="M12 46 Q28 20 44 44 T76 38 T118 32" fill="none" stroke="#22D3EE" strokeWidth="1.5" />
              <circle cx="96" cy="36" r="18" fill="none" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1" />
              <circle cx="96" cy="36" r="10" fill="none" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1" />
              <line x1="74" y1="36" x2="118" y2="36" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="0.9" />
              <line x1="96" y1="14" x2="96" y2="58" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="0.9" />
            </svg>
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-cyan-200/90">
              <span className="text-cyan-300">110 GHz VNA</span>
              <span aria-hidden="true" className="text-cyan-400/50">·</span>
              <span>SPECTRAL SWEEP</span>
            </div>
          </button>

          {/* Bottom-Left: 3D Die Package Wireframe Cube */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playNavClick();
              setSelectedSatelliteId((prev) => (prev === 'bottom-left' ? null : 'bottom-left'));
            }}
            onMouseEnter={() => soundEngine.playHoverTick()}
            aria-label="Inspect 3D Die Package wireframe"
            style={{
              opacity: phase.shieldReady ? 0.92 : 0,
              transform: phase.shieldReady ? 'translateX(0)' : 'translateX(-20px)',
            }}
            className="pointer-events-auto group absolute bottom-16 left-8 lg:left-24 flex flex-col items-start gap-1.5 rounded border border-cyan-400/15 bg-[#061426]/80 p-3 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-cyan-300/70 focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            <svg viewBox="0 0 110 82" className="h-16 w-22 text-cyan-300" aria-hidden="true">
              <polygon points="55,10 92,28 55,46 18,28" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <polygon points="18,28 55,46 55,74 18,56" fill="none" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.75" />
              <polygon points="92,28 55,46 55,74 92,56" fill="none" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.75" />
              <rect x="43" y="21" width="24" height="14" transform="rotate(0 55 28)" fill="rgba(34,211,238,0.18)" stroke="#7DD3FC" strokeWidth="1" />
              <line x1="55" y1="46" x2="55" y2="74" stroke="#22D3EE" strokeWidth="1.2" />
            </svg>
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-cyan-200/90">
              <span>2.5D INTERPOSER</span>
              <span aria-hidden="true" className="text-cyan-400/50">·</span>
              <span className="text-cyan-300">TSV PACKAGE</span>
            </div>
          </button>

          {/* Bottom-Right: Telemetry Matrix */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playNavClick();
              setSelectedSatelliteId((prev) => (prev === 'bottom-right' ? null : 'bottom-right'));
            }}
            onMouseEnter={() => soundEngine.playHoverTick()}
            aria-label="Inspect Wafer Telemetry Matrix"
            style={{
              opacity: phase.shieldReady ? 0.92 : 0,
              transform: phase.shieldReady ? 'translateX(0)' : 'translateX(20px)',
            }}
            className="pointer-events-auto group absolute bottom-16 right-8 lg:right-24 flex flex-col items-end gap-1.5 rounded border border-cyan-400/15 bg-[#061426]/80 p-3 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-cyan-300/70 focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            <div className="grid grid-cols-4 gap-1 font-mono text-[9px] leading-tight text-cyan-300/80" aria-hidden="true">
              <span>22NM</span><span>FD-SOI</span><span>0.38V</span><span>99.8%</span>
              <span>4.2UW</span><span>PAM-4</span><span>110G</span><span>ISO-5</span>
              <span>ALD</span><span>DRIE</span><span>ROHS3</span><span>BCORP</span>
            </div>
            <div className="mt-1 flex items-center gap-2 font-mono text-[10px] tracking-wider text-cyan-200/90">
              <span className="text-cyan-300">99.8% YIELD</span>
              <span aria-hidden="true" className="text-cyan-400/50">·</span>
              <span>WAFER MATRIX</span>
            </div>
          </button>
        </div>

        {/* Centerpiece Kinetic Flash Emblem */}
        <div
          style={{
            transform: `perspective(1100px) scale(${phase.ringsReady ? 1 : 0.88}) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`,
          }}
          className="relative flex flex-col items-center justify-center transition-transform duration-300 ease-out"
        >
          {/* Ambient radial aura behind seal */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] rounded-full bg-cyan-400/15 blur-3xl animate-plasma"
          />

          <div className="relative h-[300px] w-[300px] sm:h-[400px] sm:w-[400px] lg:h-[440px] lg:w-[440px]">
            {/* Outer rotating calibrated degree tick SVG */}
            <svg
              viewBox="0 0 500 500"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full animate-spin-slow"
            >
              <circle
                cx="250"
                cy="250"
                r="236"
                fill="none"
                stroke="#38BDF8"
                strokeOpacity="0.28"
                strokeWidth="1"
              />
              {ticks.map(({ angle, isMajor }) => (
                <line
                  key={angle}
                  x1="250"
                  y1={isMajor ? '10' : '16'}
                  x2="250"
                  y2="24"
                  stroke="#7DD3FC"
                  strokeOpacity={isMajor ? '0.75' : '0.35'}
                  strokeWidth={isMajor ? '2' : '1'}
                  transform={`rotate(${angle} 250 250)`}
                />
              ))}
            </svg>

            {/* Counter-rotating segmented arc ring */}
            <svg
              viewBox="0 0 500 500"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full animate-spin-reverse"
            >
              <circle
                cx="250"
                cy="250"
                r="218"
                fill="none"
                stroke="#22D3EE"
                strokeWidth="2.5"
                strokeOpacity="0.45"
                strokeDasharray="65 40 20 40"
              />
            </svg>

            {/* Main Brushed Silver & Deep Navy Seal + Shield + Circuit M */}
            <svg
              viewBox="0 0 500 500"
              role="img"
              aria-label="Microelectronics Laboratory Seal — Department of Electrical, Computer and Biomedical Engineering"
              className="relative z-10 h-full w-full drop-shadow-[0_18px_45px_rgba(3,12,24,0.9)]"
            >
              <defs>
                <linearGradient id="silverRim" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F8FAFC" />
                  <stop offset="28%" stopColor="#CBD5E1" />
                  <stop offset="52%" stopColor="#64748B" />
                  <stop offset="76%" stopColor="#E2E8F0" />
                  <stop offset="100%" stopColor="#94A3B8" />
                </linearGradient>

                <radialGradient id="navySealTrack" cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#0E3B6C" />
                  <stop offset="70%" stopColor="#082444" />
                  <stop offset="100%" stopColor="#04152B" />
                </radialGradient>

                <radialGradient id="innerPlasmaCore" cx="50%" cy="48%" r="52%">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
                  <stop offset="55%" stopColor="#0C4A6E" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#04172E" stopOpacity="0.98" />
                </radialGradient>

                <linearGradient id="shieldFace" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#0B2E59" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#061933" stopOpacity="0.98" />
                </linearGradient>

                <linearGradient id="cyanTraceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#E0F2FE" />
                  <stop offset="50%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#22D3EE" />
                </linearGradient>

                {/* Circular text paths centered cleanly inside the silver track (r=150..192) */}
                <path id="topSealArc" d="M 86,250 A 164,164 0 1,1 414,250" />
                <path id="bottomSealArc" d="M 76,250 A 174,174 0 0,0 424,250" />
              </defs>

              {/* Outer brushed silver metallic bezel */}
              <circle cx="250" cy="250" r="206" fill="url(#silverRim)" />
              <circle cx="250" cy="250" r="198" fill="#061A33" />

              {/* Silver track for circular seal typography */}
              <circle cx="250" cy="250" r="192" fill="url(#silverRim)" />
              <circle cx="250" cy="250" r="150" fill="url(#navySealTrack)" />

              {/* Inner silver divider ring */}
              <circle
                cx="250"
                cy="250"
                r="146"
                fill="none"
                stroke="url(#silverRim)"
                strokeWidth="7"
              />

              {/* Circular typography: Top & Bottom */}
              <text
                fill="#072242"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="21.5"
                fontWeight="800"
                letterSpacing="1.6"
              >
                <textPath href="#topSealArc" startOffset="50%" textAnchor="middle">
                  MICROELECTRONICS LABORATORY
                </textPath>
              </text>

              <text
                fill="#072242"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontSize="10.8"
                fontWeight="700"
                letterSpacing="0.85"
              >
                <textPath href="#bottomSealArc" startOffset="50%" textAnchor="middle">
                  DEPARTMENT OF ELECTRICAL, COMPUTER AND BIOMEDICAL ENGINEERING
                </textPath>
              </text>

              {/* 4 Rivet screws + lateral bullets */}
              {[
                [250, 52],
                [250, 448],
                [52, 250],
                [448, 250],
              ].map(([rx, ry], idx) => (
                <g key={idx}>
                  <circle cx={rx} cy={ry} r="5.5" fill="#94A3B8" stroke="#0F172A" strokeWidth="1" />
                  <circle cx={rx - 1} cy={ry - 1} r="2" fill="#F8FAFC" />
                </g>
              ))}
              <circle cx="80" cy="264" r="3" fill="#072242" />
              <circle cx="420" cy="264" r="3" fill="#072242" />

              {/* Inner glowing plasma chamber */}
              <circle cx="250" cy="250" r="142" fill="url(#innerPlasmaCore)" />
              <circle
                cx="250"
                cy="250"
                r="128"
                fill="none"
                stroke="#7DD3FC"
                strokeOpacity="0.45"
                strokeWidth="2.5"
                className="animate-beam-flicker"
              />
              <circle
                cx="250"
                cy="250"
                r="116"
                fill="none"
                stroke="#38BDF8"
                strokeOpacity="0.35"
                strokeWidth="5"
                strokeDasharray="42 18 16 24"
                className="animate-beam-flicker"
              />

              {/* Central metallic-rimmed bevel shield */}
              <g
                style={{
                  opacity: phase.shieldReady ? 1 : 0.25,
                  transition: 'opacity 400ms ease',
                }}
              >
                <path
                  d="M250 132 L348 164 L348 258 C348 318 302 356 250 374 C198 356 152 318 152 258 L152 164 Z"
                  fill="url(#shieldFace)"
                  stroke="url(#silverRim)"
                  strokeWidth="8"
                  strokeLinejoin="round"
                />
                <path
                  d="M250 142 L338 171 L338 256 C338 309 297 344 250 361 C203 344 162 309 162 256 L162 171 Z"
                  fill="none"
                  stroke="#7DD3FC"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />

                {/* Circuit-Trace "M" Monogram */}
                <path
                  d="M188 304 L188 194 L214 194 L250 242 L286 194 L312 194 L312 304 L288 304 L288 234 L250 282 L212 234 L212 304 Z"
                  fill="#0A284B"
                  stroke="#7DD3FC"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />

                {/* Internal Glowing PCB Traces & Solder Pads inside "M" */}
                <g stroke="url(#cyanTraceGrad)" strokeWidth="2.2" fill="none" strokeLinecap="round">
                  <path d="M196 296 L196 212 L212 226" />
                  <path d="M204 296 L204 238" />
                  <path d="M220 210 L246 246" />
                  <path d="M250 254 L250 274" />
                  <path d="M280 210 L254 246" />
                  <path d="M304 296 L304 212 L288 226" />
                  <path d="M296 296 L296 238" />
                </g>

                {/* Animated high-speed pulse traveling over the M trace */}
                <path
                  d="M196 296 L196 206 L214 206 L250 254 L286 206 L304 206 L304 296"
                  fill="none"
                  stroke="#E0F2FE"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  className="animate-circuit-dash"
                />

                {/* PCB Via Nodes on M */}
                {[
                  [196, 212],
                  [204, 238],
                  [220, 210],
                  [250, 274],
                  [280, 210],
                  [296, 238],
                  [304, 212],
                ].map(([nx, ny], idx) => (
                  <circle key={idx} cx={nx} cy={ny} r="3" fill="#E0F2FE" />
                ))}
              </g>
            </svg>

            {/* Diagonal Flash Glass Sheen Sweep */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 overflow-hidden rounded-full"
            >
              <div className="h-24 w-[140%] -translate-x-8 bg-gradient-to-b from-transparent via-cyan-200/20 to-transparent animate-scan-sweep" />
            </div>
          </div>

          {/* Interactive Satellite Detail Drawer (when user clicks any of the 4 corner schematics) */}
          {selectedSatellite && (
            <div
              role="region"
              aria-label={selectedSatellite.label}
              className="mt-3 flex max-w-md items-start justify-between gap-4 rounded border border-cyan-400/45 bg-[#061629]/95 px-4 py-3 text-left shadow-[0_0_24px_rgba(34,211,238,0.2)] backdrop-blur-md"
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                  <span>{selectedSatellite.label}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedSatellite.metric}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-200">
                  {selectedSatellite.detail}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSatelliteId(null)}
                aria-label="Close schematic detail"
                className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Primary Flash Action: ENTER SITE + Initialization Progress Bar + Domain */}
          <div className="mt-5 flex flex-col items-center gap-3.5">
            <div className="flex flex-wrap items-center justify-center gap-5">
              {/* ENTER SITE Button with Sonic Brackets */}
              <div className="relative flex items-center">
                <span
                  aria-hidden="true"
                  className="pointer-events-none -mr-1 hidden sm:inline-block font-mono text-lg text-cyan-400/70 animate-beam-flicker"
                >
                  ((
                </span>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playEnterSiteSweep();
                    onEnterSite('research');
                  }}
                  onMouseEnter={() => soundEngine.playHoverTick()}
                  className="group relative inline-flex h-12 items-center gap-3 rounded-md border-2 border-cyan-400/80 bg-[#07203C]/90 px-7 font-display text-base font-bold tracking-[0.14em] text-white shadow-[0_0_26px_rgba(34,211,238,0.35)] transition-all duration-150 hover:scale-[1.03] hover:border-cyan-200 hover:bg-cyan-500/20 hover:shadow-[0_0_34px_rgba(34,211,238,0.6)] focus-visible:outline-2 focus-visible:outline-cyan-300"
                >
                  <span>ENTER SITE</span>
                  <ArrowRight
                    className="h-5 w-5 text-cyan-300 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
                <span
                  aria-hidden="true"
                  className="pointer-events-none -ml-1 hidden sm:inline-block font-mono text-lg text-cyan-400/70 animate-beam-flicker"
                >
                  ))
                </span>
              </div>

              {/* Initialization Bar Readout */}
              <div className="flex flex-col gap-1.5 min-w-[230px]">
                <div className="font-mono text-[11px] font-medium tracking-wider text-cyan-200/90 tabular-nums">
                  [ {phase.statusText} ]
                </div>
                <div
                  role="progressbar"
                  aria-label="Laboratory system initialization progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={phase.progress}
                  className="h-2.5 w-full overflow-hidden rounded-sm border border-cyan-400/40 bg-[#051222] p-[1px]"
                >
                  <div
                    className="h-full rounded-[1px] bg-gradient-to-r from-cyan-500 via-sky-400 to-cyan-200 transition-all duration-150"
                    style={{ width: `${phase.progress}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              micro-electronics.us
            </div>
            <div className="text-center font-sans text-xs sm:text-sm text-cyan-200/90">
              <span className="font-semibold text-white">{CORPORATE_IDENTITY.parentBrand}</span>
              <span aria-hidden="true" className="mx-2 text-cyan-400/50">·</span>
              <span>{CORPORATE_IDENTITY.tagline}</span>
              <span aria-hidden="true" className="mx-2 text-cyan-400/50 hidden sm:inline">·</span>
              <span className="block sm:inline text-slate-300">{CORPORATE_IDENTITY.labDivision}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Institutional Corners matching mockup */}
      <div className="relative z-10 mt-6 flex w-full max-w-[1380px] flex-col items-start justify-between gap-4 border-t border-cyan-400/10 pt-4 sm:flex-row sm:items-end">
        {/* Bottom-Left: Certified B Corporation */}
        <button
          type="button"
          onClick={() => {
            soundEngine.playNavClick();
            onEnterSite('sustainability');
          }}
          className="group flex items-center gap-3 text-left transition-opacity hover:opacity-100 opacity-90 focus-visible:outline-2 focus-visible:outline-cyan-400"
        >
          <div className="flex flex-col items-center">
            <span className="font-sans text-[9px] font-semibold tracking-wider text-slate-300">
              Certified
            </span>
            <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-100 font-display text-base font-extrabold text-white">
              B
            </span>
            <span className="mt-0.5 font-sans text-[8px] font-medium text-slate-400">
              Corporation
            </span>
          </div>
          <div className="text-xs leading-snug text-slate-300 group-hover:text-cyan-200 transition-colors">
            <div className="font-medium text-slate-200">Certified B Corporation —</div>
            <div>Technology for Good</div>
          </div>
        </button>

        {/* Bottom-Center: Joint Corporate Alliance */}
        <button
          type="button"
          onClick={() => {
            soundEngine.playNavClick();
            onEnterSite('network');
          }}
          className="text-left sm:text-center text-[11px] leading-snug text-slate-300/90 hover:text-cyan-200 transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400"
        >
          <div className="font-medium text-slate-200">
            {CORPORATE_IDENTITY.jointSignature}
          </div>
          <div className="text-slate-400">
            Sarajevo · Croatia · Berlin · Bruxelles · Washington DC
          </div>
        </button>

        {/* Bottom-Right: Department Stamp */}
        <button
          type="button"
          onClick={() => {
            soundEngine.playNavClick();
            onEnterSite('academics');
          }}
          className="text-left sm:text-right transition-opacity hover:opacity-100 opacity-90 focus-visible:outline-2 focus-visible:outline-cyan-400"
        >
          <div className="font-mono text-xs font-bold tracking-widest text-cyan-300">EST.</div>
          <div className="font-sans text-[11px] font-medium uppercase tracking-wider text-slate-300">
            DEPT. OF ELECTRICAL, COMPUTER
          </div>
          <div className="font-sans text-[11px] font-medium uppercase tracking-wider text-slate-300">
            &amp; BIOMEDICAL ENGINEERING
          </div>
        </button>
      </div>
    </section>
  );
}

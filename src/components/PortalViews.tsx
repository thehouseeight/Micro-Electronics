import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  Cpu,
  ExternalLink,
  FlaskConical,
  Globe2,
  GraduationCap,
  Leaf,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  ACADEMIC_PROGRAMS,
  CORPORATE_IDENTITY,
  DIRECT_PHONE_LINES,
  GLOBAL_OFFICES,
  LAB_FACILITIES,
  NETWORK_ENTITIES,
  RESEARCH_PROJECTS,
  SUSTAINABILITY_INITIATIVES,
  type NavSection,
  type NetworkCategory,
  type ResearchCategory,
  type ResearchProject,
} from '../data/labData';
import {
  filterNetworkEntities,
  filterResearchProjects,
  validateContactSubmission,
  type ContactFormInput,
} from '../utils/portalLogic';
import { soundEngine } from '../utils/soundEngine';

interface PortalViewsProps {
  section: Exclude<NavSection, 'home'>;
  onNavigate: (section: NavSection) => void;
}

const RESEARCH_FILTERS: { id: ResearchCategory; label: string }[] = [
  { id: 'all', label: 'All Thrusts' },
  { id: 'vlsi', label: 'VLSI & Neuromorphic' },
  { id: 'biomed', label: 'Biomedical Micro-Systems' },
  { id: 'photonics', label: 'RF & Photonics' },
  { id: 'sustainability', label: 'Green Silicon' },
];

const NETWORK_FILTERS: { id: NetworkCategory; label: string }[] = [
  { id: 'all', label: 'All Entities' },
  { id: 'labs', label: 'Laboratories & X-Lab' },
  { id: 'ventures', label: 'Ventures & Advisory' },
  { id: 'begeta-room401', label: 'Begeta & Room 401' },
  { id: 'leadership', label: 'Leadership' },
];

function LiveSignalOscilloscope({ project }: { project: ResearchProject }) {
  const pathRef = useRef<SVGPathElement | null>(null);
  const width = 440;
  const height = 132;
  const midY = height / 2;

  const buildPath = (phaseOffset: number) => {
    const points: string[] = [];
    for (let x = 0; x <= width; x += 6) {
      const norm = x / width;
      const envelope = Math.sin(norm * Math.PI);
      const y =
        midY -
        Math.sin(norm * Math.PI * 2 * project.waveformFrequencyHz + phaseOffset) *
          (44 * project.waveformAmplitude) *
          (0.45 + 0.55 * envelope);
      points.push(`${x === 0 ? 'M' : 'L'}${x},${y.toFixed(1)}`);
    }
    return points.join(' ');
  };

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (pathRef.current) {
      pathRef.current.setAttribute('d', buildPath(0));
    }
    if (prefersReducedMotion) return;

    let rafId = 0;
    const start = performance.now();
    let lastTick = 0;
    const tick = (now: number) => {
      if (lastTick !== 0 && now - lastTick < 32) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      lastTick = now;
      const t = (now - start) / 1000;
      const phaseOffset = t * project.waveformFrequencyHz * 2.2;
      if (pathRef.current) {
        pathRef.current.setAttribute('d', buildPath(phaseOffset));
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [project.waveformFrequencyHz, project.waveformAmplitude]);

  return (
    <div className="rounded-lg border border-cyan-400/25 bg-[#051121]/90 p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="font-display text-sm font-semibold text-white">
            Active Signal Characterization Trace
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">
            {project.title} · {project.nodeSpec}
          </p>
        </div>
        <div className="font-mono text-xs text-cyan-300 tabular-nums">
          {project.waveformFrequencyHz.toFixed(1)} GHz Harmonic · {(project.waveformAmplitude * 1.2).toFixed(2)} Vpp
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        aria-label={`Live signal trace for ${project.title}`}
        className="mt-4 h-32 w-full rounded border border-cyan-400/15 bg-[#030A14]"
      >
        <line x1="0" y1={midY} x2={width} y2={midY} stroke="#1E3A5F" strokeWidth="1" strokeDasharray="4 4" />
        <line x1={width / 2} y1="0" x2={width / 2} y2={height} stroke="#1E3A5F" strokeWidth="1" strokeDasharray="4 4" />
        <path
          ref={pathRef}
          data-trace="signal"
          d={buildPath(0)}
          fill="none"
          stroke="#22D3EE"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function PortalViews({ section, onNavigate }: PortalViewsProps) {
  const [researchFilter, setResearchFilter] = useState<ResearchCategory>('all');
  const [networkFilter, setNetworkFilter] = useState<NetworkCategory>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string>(RESEARCH_PROJECTS[0].id);
  const [expandedProgramId, setExpandedProgramId] = useState<string>(ACADEMIC_PROGRAMS[0].id);
  const [plateImageFailed, setPlateImageFailed] = useState(false);

  const [contactForm, setContactForm] = useState<ContactFormInput>({
    name: '',
    email: '',
    affiliation: '',
    topic: 'Cleanroom & Wafer Access',
    message: '',
  });
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const filteredProjects = filterResearchProjects(RESEARCH_PROJECTS, researchFilter);
  const filteredNetwork = filterNetworkEntities(NETWORK_ENTITIES, networkFilter);
  const activeProject =
    filteredProjects.find((p) => p.id === selectedProjectId) ||
    filteredProjects[0] ||
    RESEARCH_PROJECTS[0];

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateContactSubmission(contactForm);
    setFormErrors(validation.errors);
    if (!validation.valid) {
      return;
    }
    soundEngine.playEnterSiteSweep();
    setSubmittedNotice(
      `Inquiry logged for ${contactForm.name.trim()} (${contactForm.affiliation.trim()}) regarding ${contactForm.topic}. Our lab coordinator responds within two business days.`,
    );
    setContactForm({
      name: '',
      email: '',
      affiliation: '',
      topic: 'Cleanroom & Wafer Access',
      message: '',
    });
  };

  return (
    <div
      key={section}
      className="animate-view-enter relative z-10 mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12"
    >
      {/* Back to Animated Splash Stage bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-cyan-400/15 pb-4">
        <button
          type="button"
          onClick={() => {
            soundEngine.playNavClick();
            onNavigate('home');
          }}
          className="inline-flex items-center gap-2 rounded border border-cyan-400/30 bg-[#07192E]/80 px-3.5 py-2 font-mono text-xs text-cyan-200 transition-colors hover:border-cyan-300 hover:bg-cyan-950/60 focus-visible:outline-2 focus-visible:outline-cyan-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Return to Splash Stage</span>
        </button>

        <div className="font-mono text-xs text-slate-400">
          micro-electronics.us · Dept. of Electrical, Computer &amp; Biomedical Engineering
        </div>
      </div>

      {/* SECTION 1: RESEARCH */}
      {section === 'research' && (
        <div className="space-y-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-medium text-cyan-300">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                <span>Applied Silicon &amp; Bio-Electronic Research</span>
              </div>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Ultra-Low-Power Silicon &amp; Biomedical Microsystems
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Select any active research thrust below to inspect sub-threshold circuit metrics and real-time harmonic characterization traces.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="group"
              aria-label="Filter research projects by thrust"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-cyan-400/20 bg-[#061426]/85 p-1"
            >
              {RESEARCH_FILTERS.map((filterItem) => {
                const active = researchFilter === filterItem.id;
                return (
                  <button
                    key={filterItem.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playNavClick();
                      setResearchFilter(filterItem.id);
                    }}
                    aria-pressed={active}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-cyan-400 text-[#041222] font-semibold'
                        : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                    }`}
                  >
                    {filterItem.label}
                  </button>
                );
              })}
            </div>
          </div>

          <LiveSignalOscilloscope project={activeProject} />

          <div className="grid gap-5 md:grid-cols-2">
            {filteredProjects.map((project) => {
              const isSelected = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playNavClick();
                    setSelectedProjectId(project.id);
                  }}
                  className={`flex flex-col justify-between rounded-lg border p-6 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                    isSelected
                      ? 'border-cyan-400/70 bg-[#09213D]/90'
                      : 'border-cyan-400/20 bg-[#061426]/75 hover:border-cyan-400/45'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span className="text-cyan-300 font-medium">{project.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{project.nodeSpec}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </div>
                    <h2 className="mt-2 font-display text-lg font-semibold text-white">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-cyan-400/15 pt-3 text-xs">
                    <span className="text-slate-300">{project.leadInvestigator}</span>
                    <span className="font-mono text-cyan-300 tabular-nums">{project.metrics}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION 2: LABORATORIES */}
      {section === 'laboratories' && (
        <div className="space-y-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-medium text-cyan-300">
              <FlaskConical className="h-4 w-4" aria-hidden="true" />
              <span>
                {CORPORATE_IDENTITY.parentBrand} · {CORPORATE_IDENTITY.labDivision}
              </span>
            </div>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              {CORPORATE_IDENTITY.tagline}: Cleanroom Bays &amp; Microelectronic Fabrication
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {CORPORATE_IDENTITY.missionStatement} {CORPORATE_IDENTITY.operationsScope}
            </p>
          </div>

          {/* 2-Column Split: Embedded Lab Concept Seal Plate + Facility Summary */}
          <div className="grid items-stretch gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5 overflow-hidden rounded-lg border border-cyan-400/25 bg-[#061426]/85">
              {!plateImageFailed ? (
                <img
                  src="/assets/aistudio/Gemini_Generated_Image_7i1jdd7i1jdd7i1j__1__9e2e38d7.jpeg"
                  alt="Art Electronics Labs Inc. — Microelectronics Laboratory seal and circuit architecture"
                  referrerPolicy="no-referrer"
                  onError={() => setPlateImageFailed(true)}
                  className="h-64 w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-64 w-full flex-col items-center justify-center bg-[#07182E] p-6 text-center lg:h-full">
                  <Cpu className="h-10 w-10 text-cyan-300" aria-hidden="true" />
                  <p className="mt-3 font-display text-sm font-semibold text-white">
                    {CORPORATE_IDENTITY.parentBrand}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {CORPORATE_IDENTITY.labDivision}
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between rounded-lg border border-cyan-400/20 bg-[#061426]/80 p-6 sm:p-8">
              <div>
                <div className="text-xs font-medium text-cyan-300">
                  {CORPORATE_IDENTITY.subTagline}
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-white">
                  From Advanced Fabrication &amp; Materials Science to Equipment Distribution
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {CORPORATE_IDENTITY.jointSignature} coordinate shared wafer prototyping, cleanroom instrumentation distribution, and joint R&amp;D programmes across North America and Europe.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-cyan-400/15 pt-5 sm:grid-cols-3">
                <div>
                  <div className="font-mono text-2xl font-bold text-white tabular-nums">12 nm</div>
                  <div className="mt-0.5 text-xs text-slate-400">E-Beam Pitch</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-bold text-white tabular-nums">110 GHz</div>
                  <div className="mt-0.5 text-xs text-slate-400">Wafer Probe Limit</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-bold text-cyan-300 tabular-nums">89%</div>
                  <div className="mt-0.5 text-xs text-slate-400">DI Water Reclaim</div>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Facility Bays */}
          <div className="grid gap-5 md:grid-cols-2">
            {LAB_FACILITIES.map((bay) => (
              <div
                key={bay.id}
                className="flex flex-col justify-between rounded-lg border border-cyan-400/20 bg-[#061426]/80 p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-cyan-300">{bay.bayCode}</span>
                    <span className="text-slate-400">{bay.classification}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">
                    {bay.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{bay.summary}</p>
                  <ul className="mt-4 space-y-1.5 border-t border-cyan-400/15 pt-3 text-xs text-slate-300">
                    {bay.keyInstruments.map((inst) => (
                      <li key={inst} className="flex items-baseline gap-2">
                        <span aria-hidden="true" className="text-cyan-400">–</span>
                        <span>{inst}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-4 font-mono text-xs text-cyan-200">{bay.capacitySpec}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 3: B CORP SUSTAINABILITY */}
      {section === 'sustainability' && (
        <div className="space-y-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-medium text-cyan-300">
              <Leaf className="h-4 w-4" aria-hidden="true" />
              <span>Certified B Corporation — Technology for Good</span>
            </div>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Verified Green Semiconductor Engineering
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Semiconductor fabrication traditionally demands intensive water and fluorochemical inputs. Our laboratory operates under verifiable B Corporation environmental benchmarks.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {SUSTAINABILITY_INITIATIVES.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-lg border border-cyan-400/20 bg-[#061426]/80 p-6"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="font-display text-lg font-semibold text-white">
                      <span className="mr-2 font-mono text-cyan-300">{item.index}</span>
                      {item.title}
                    </h2>
                  </div>
                  <div className="mt-2 font-mono text-sm font-semibold text-cyan-300 tabular-nums">
                    {item.impactMetric}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-cyan-400/15 pt-3 text-xs text-slate-400">
                  {item.verificationStandard}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 4: ACADEMICS */}
      {section === 'academics' && (
        <div className="space-y-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-medium text-cyan-300">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Department of Electrical, Computer &amp; Biomedical Engineering</span>
            </div>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Microelectronics Curricula &amp; Lab Fellowships
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Every degree pathway pairs rigorous circuit and device theory with direct cleanroom tape-out experience inside Bay-01 through Bay-04.
            </p>
          </div>

          <div className="space-y-4">
            {ACADEMIC_PROGRAMS.map((program) => {
              const isOpen = expandedProgramId === program.id;
              return (
                <div
                  key={program.id}
                  className="rounded-lg border border-cyan-400/20 bg-[#061426]/80 p-6"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="font-mono text-cyan-300">{program.code}</span>
                        <span aria-hidden="true">·</span>
                        <span>{program.degreeLevel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{program.credits}</span>
                      </div>
                      <h2 className="mt-1.5 font-display text-xl font-semibold text-white">
                        {program.title}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playNavClick();
                        setExpandedProgramId(isOpen ? '' : program.id);
                      }}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-2 self-start rounded border border-cyan-400/35 bg-[#081F3A] px-4 py-2 text-xs font-medium text-cyan-200 whitespace-nowrap shrink-0 transition-colors hover:border-cyan-300 hover:text-white"
                    >
                      <span>{isOpen ? 'Hide Track Details' : 'Inspect Track'}</span>
                    </button>
                  </div>

                  {isOpen && (
                    <div className="mt-5 border-t border-cyan-400/15 pt-4">
                      <p className="text-sm leading-relaxed text-slate-300">
                        {program.description}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-cyan-200">
                        {program.focusAreas.map((area, idx) => (
                          <span key={area} className="flex items-center gap-3">
                            {idx > 0 && <span aria-hidden="true" className="text-cyan-500/50">·</span>}
                            <span>{area}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION 5: GLOBAL NETWORK & AFFILIATED ENTITIES */}
      {section === 'network' && (
        <div className="space-y-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-xs font-medium text-cyan-300">
                <Globe2 className="h-4 w-4" aria-hidden="true" />
                <span>{CORPORATE_IDENTITY.parentBrand} — {CORPORATE_IDENTITY.tagline}</span>
              </div>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                International Laboratories, Partner Portals &amp; Regional Offices
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {CORPORATE_IDENTITY.jointSignature}. Explore our microelectronics R&amp;D centres, equipment distribution hubs, executive leadership portals, and global addresses.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter affiliated network entities"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-cyan-400/20 bg-[#061426]/85 p-1"
            >
              {NETWORK_FILTERS.map((filterItem) => {
                const active = networkFilter === filterItem.id;
                return (
                  <button
                    key={filterItem.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playNavClick();
                      setNetworkFilter(filterItem.id);
                    }}
                    aria-pressed={active}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-cyan-400 text-[#041222] font-semibold'
                        : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                    }`}
                  >
                    {filterItem.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Affiliated Companies & Portals Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredNetwork.map((entity) => (
              <a
                key={entity.id}
                href={entity.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-lg border border-cyan-400/20 bg-[#061426]/80 p-5 transition-colors duration-150 hover:border-cyan-300/70 focus-visible:outline-2 focus-visible:outline-cyan-400"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="text-cyan-300 font-medium">{entity.categoryLabel}</span>
                    <ExternalLink
                      className="h-3.5 w-3.5 text-slate-400 transition-colors group-hover:text-cyan-300"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="mt-2 font-display text-base font-semibold text-white group-hover:text-cyan-200 transition-colors">
                    {entity.name}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{entity.role}</p>
                </div>
                <div className="mt-4 border-t border-cyan-400/15 pt-2.5 font-mono text-xs text-cyan-300">
                  {entity.domainLabel}
                </div>
              </a>
            ))}
          </div>

          {/* Global Offices & Direct Telephone Lines */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-lg border border-cyan-400/20 bg-[#061426]/80 p-6">
              <div className="flex items-center gap-2 text-xs font-medium text-cyan-300">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>International Office Locations</span>
              </div>
              <div className="mt-4 divide-y divide-cyan-400/10">
                {GLOBAL_OFFICES.map((office) => (
                  <div key={office.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-white">
                        {office.city}
                      </span>
                      <span className="font-mono text-xs text-cyan-300">{office.region}</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-300">{office.address}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-lg border border-cyan-400/20 bg-[#061426]/80 p-6">
              <div className="flex items-center gap-2 text-xs font-medium text-cyan-300">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Direct Telephone &amp; Lab Coordination</span>
              </div>
              <div className="mt-4 divide-y divide-cyan-400/10">
                {DIRECT_PHONE_LINES.map((line) => (
                  <div
                    key={line.id}
                    className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <span className="text-xs text-slate-300">{line.regionLabel}</span>
                    <a
                      href={line.telHref}
                      className="font-mono text-xs font-semibold text-cyan-300 tabular-nums hover:underline"
                    >
                      {line.displayNumber}
                    </a>
                  </div>
                ))}
              </div>
              <div className="mt-5 border-t border-cyan-400/15 pt-4 text-xs text-slate-400">
                {CORPORATE_IDENTITY.jointSignature}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 6: CONTACT */}
      {section === 'contact' && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2 text-xs font-medium text-cyan-300">
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{CORPORATE_IDENTITY.parentBrand} · {CORPORATE_IDENTITY.tagline}</span>
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Collaborate With the Microelectronics Laboratory
            </h1>
            <p className="text-sm leading-relaxed text-slate-300">
              {CORPORATE_IDENTITY.operationsScope} Contact our U.S. or European offices to schedule cleanroom access, equipment distribution, or research partnerships.
            </p>

            <div className="space-y-4 rounded-lg border border-cyan-400/20 bg-[#061426]/80 p-5 text-sm">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Building2 className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                  <span>Parent &amp; Joint Entities</span>
                </div>
                <div className="mt-1 text-xs font-medium text-white">
                  {CORPORATE_IDENTITY.jointSignature}
                </div>
                <div className="mt-2 flex flex-wrap gap-3 font-mono text-xs">
                  <a
                    href="https://micro-electronics.us/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-cyan-300 hover:underline"
                  >
                    <span>Micro-Electronics.us</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href="https://electronicslab.eu/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-cyan-300 hover:underline"
                  >
                    <span>ElectronicsLab.eu</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href="https://electronicslaboratory.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-cyan-300 hover:underline"
                  >
                    <span>ElectronicsLaboratory.com</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="border-t border-cyan-400/10 pt-3">
                <div className="text-xs text-slate-400">Global Offices</div>
                <ul className="mt-2 space-y-2 text-xs text-slate-300">
                  {GLOBAL_OFFICES.map((office) => (
                    <li key={office.id}>
                      <span className="font-semibold text-white">{office.city}:</span>{' '}
                      <span>{office.address}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-cyan-400/10 pt-3">
                <div className="text-xs text-slate-400">Direct Cell / Phone Lines</div>
                <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                  {DIRECT_PHONE_LINES.map((line) => (
                    <a
                      key={line.id}
                      href={line.telHref}
                      className="font-mono text-xs text-cyan-300 tabular-nums hover:underline"
                    >
                      {line.displayNumber}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleContactSubmit}
              noValidate
              className="space-y-5 rounded-lg border border-cyan-400/25 bg-[#061426]/85 p-6 sm:p-8"
            >
              {submittedNotice && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-md border border-emerald-400/40 bg-emerald-950/50 p-4 text-sm text-emerald-100"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" aria-hidden="true" />
                  <span>{submittedNotice}</span>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-200">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    aria-invalid={Boolean(formErrors.name)}
                    placeholder="Dr. Jordan Patel"
                    className="mt-1.5 w-full rounded border border-cyan-400/25 bg-[#040D1A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none"
                  />
                  {formErrors.name && (
                    <p role="alert" className="mt-1 text-xs text-rose-300">
                      {formErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-200">
                    Institutional Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    aria-invalid={Boolean(formErrors.email)}
                    placeholder="j.patel@university.edu"
                    className="mt-1.5 w-full rounded border border-cyan-400/25 bg-[#040D1A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none"
                  />
                  {formErrors.email && (
                    <p role="alert" className="mt-1 text-xs text-rose-300">
                      {formErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-affiliation" className="block text-xs font-medium text-slate-200">
                    University / Organization
                  </label>
                  <input
                    id="contact-affiliation"
                    type="text"
                    value={contactForm.affiliation}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, affiliation: e.target.value })
                    }
                    aria-invalid={Boolean(formErrors.affiliation)}
                    placeholder="Biomedical Engineering Dept."
                    className="mt-1.5 w-full rounded border border-cyan-400/25 bg-[#040D1A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none"
                  />
                  {formErrors.affiliation && (
                    <p role="alert" className="mt-1 text-xs text-rose-300">
                      {formErrors.affiliation}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-medium text-slate-200">
                    Inquiry Area
                  </label>
                  <select
                    id="contact-topic"
                    value={contactForm.topic}
                    onChange={(e) => setContactForm({ ...contactForm, topic: e.target.value })}
                    className="mt-1.5 w-full rounded border border-cyan-400/25 bg-[#040D1A] px-3.5 py-2.5 text-sm text-white focus:border-cyan-300 focus:outline-none"
                  >
                    <option value="Cleanroom & Wafer Access">Cleanroom &amp; Wafer Access</option>
                    <option value="Laboratory Equipment Distribution">Laboratory Equipment Distribution</option>
                    <option value="Sponsored Research">Sponsored Research</option>
                    <option value="B Corp Humanitarian Shuttle">B Corp Humanitarian Shuttle</option>
                    <option value="Graduate Fellowships">Graduate Fellowships</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-200">
                  Project or Equipment Scope
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  aria-invalid={Boolean(formErrors.message)}
                  placeholder="Describe wafer dimensions, laboratory equipment inquiry, or research timeline..."
                  className="mt-1.5 w-full rounded border border-cyan-400/25 bg-[#040D1A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none"
                />
                {formErrors.message && (
                  <p role="alert" className="mt-1 text-xs text-rose-300">
                    {formErrors.message}
                  </p>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center rounded-md border border-cyan-300 bg-cyan-400 px-6 font-display text-sm font-bold text-[#041222] transition-colors hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-cyan-300"
                >
                  Submit Laboratory Inquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

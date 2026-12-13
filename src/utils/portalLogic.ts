import type {
  NavSection,
  NetworkCategory,
  NetworkEntity,
  ResearchCategory,
  ResearchProject,
} from '../data/labData';

export interface QueryBootstrapState {
  skipIntro: boolean;
  initialSection: NavSection;
}

export interface BootPhaseInfo {
  progress: number;
  statusText: string;
  ringsReady: boolean;
  tracesReady: boolean;
  shieldReady: boolean;
  complete: boolean;
}

export interface ContactFormInput {
  name: string;
  email: string;
  affiliation: string;
  topic: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export interface PcbPoint {
  x: number;
  y: number;
}

export interface PcbTrace {
  id: number;
  points: PcbPoint[];
  pulseSpeed: number;
  pulseOffset: number;
  hasChipNode: boolean;
  glowIntensity: number;
}

const VALID_SECTIONS: ReadonlySet<string> = new Set([
  'home',
  'research',
  'laboratories',
  'sustainability',
  'academics',
  'network',
  'contact',
]);

export function parseInitialViewFromQuery(search: string): QueryBootstrapState {
  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
  const autostart = params.get('autostart') === '1';
  const rawSection = (params.get('section') || '').toLowerCase();
  const initialSection: NavSection = VALID_SECTIONS.has(rawSection)
    ? (rawSection as NavSection)
    : autostart
      ? 'research'
      : 'home';

  return {
    skipIntro: autostart || initialSection !== 'home',
    initialSection,
  };
}

export function computeBootPhase(rawProgress: number): BootPhaseInfo {
  const progress = Math.max(0, Math.min(100, Math.round(rawProgress)));
  const ringsReady = progress >= 25;
  const tracesReady = progress >= 50;
  const shieldReady = progress >= 75;
  const complete = progress >= 100;

  let statusText = 'CALIBRATING PHOTOLITHOGRAPHY MATRIX';
  if (progress >= 30 && progress < 65) {
    statusText = 'ENERGIZING MICROELECTRONIC BUSES';
  } else if (progress >= 65 && progress < 100) {
    statusText = 'SYNCHRONIZING LAB TELEMETRY';
  } else if (complete) {
    statusText = 'SYSTEM: INITIALIZED // 100% ONLINE';
  }

  return {
    progress,
    statusText,
    ringsReady,
    tracesReady,
    shieldReady,
    complete,
  };
}

export function filterResearchProjects(
  projects: ResearchProject[],
  category: ResearchCategory,
): ResearchProject[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function filterNetworkEntities(
  entities: NetworkEntity[],
  category: NetworkCategory,
): NetworkEntity[] {
  if (category === 'all') {
    return entities;
  }
  return entities.filter((entity) => entity.category === category);
}

export function validateContactSubmission(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailTrimmed = input.email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(emailTrimmed)) {
    errors.email = 'Please provide a valid institutional or work email address.';
  }

  if (input.affiliation.trim().length < 2) {
    errors.affiliation = 'Please specify your university, lab, or organization.';
  }

  if (input.message.trim().length < 10) {
    errors.message = 'Please include at least 10 characters describing your inquiry.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Generates deterministic 45-degree Manhattan PCB trace paths radiating
 * from the central emblem perimeter outward toward the viewport edges.
 */
export function generatePcbTraceGeometry(width: number, height: number): PcbTrace[] {
  const cx = width / 2;
  const cy = height / 2;
  const minDim = Math.min(width, height);
  const innerRadius = Math.max(120, minDim * 0.22);
  const traces: PcbTrace[] = [];

  // 24 symmetric radiating traces around the central hub (heavier concentration left/right like classic Flash PCB hero)
  const anglesDeg = [
    -172, -162, -150, -138, -125, -42, -28, -18, -8,
    8, 18, 28, 42, 125, 138, 150, 162, 172,
    -156, -14, 14, 156, -98, 82,
  ];

  anglesDeg.forEach((deg, idx) => {
    const rad = (deg * Math.PI) / 180;
    const startX = cx + Math.cos(rad) * innerRadius;
    const startY = cy + Math.sin(rad) * innerRadius;

    const seg1Len = minDim * (0.09 + ((idx * 17) % 7) * 0.018);
    const mid1X = startX + Math.cos(rad) * seg1Len;
    const mid1Y = startY + Math.sin(rad) * seg1Len;

    // Snap final run horizontally or diagonally for authentic PCB bus lines
    const goHorizontal = Math.abs(Math.cos(rad)) >= 0.45;
    const dirX = Math.cos(rad) >= 0 ? 1 : -1;
    const dirY = Math.sin(rad) >= 0 ? 1 : -1;

    const mid2X = goHorizontal
      ? mid1X + dirX * (width * 0.14 + ((idx * 23) % 5) * 28)
      : mid1X + dirX * 45;
    const mid2Y = goHorizontal ? mid1Y : mid1Y + dirY * (height * 0.16);

    const endX = goHorizontal
      ? mid2X + dirX * (width * 0.25)
      : mid2X + dirX * (width * 0.12);
    const endY = goHorizontal
      ? mid2Y + dirY * (24 + ((idx * 13) % 4) * 14)
      : mid2Y + dirY * (height * 0.15);

    traces.push({
      id: idx,
      points: [
        { x: Math.round(startX), y: Math.round(startY) },
        { x: Math.round(mid1X), y: Math.round(mid1Y) },
        { x: Math.round(mid2X), y: Math.round(mid2Y) },
        { x: Math.round(endX), y: Math.round(endY) },
      ],
      pulseSpeed: 0.22 + ((idx * 7) % 5) * 0.055,
      pulseOffset: ((idx * 0.37) % 1),
      hasChipNode: idx % 4 === 1,
      glowIntensity: idx % 3 === 0 ? 1 : 0.65,
    });
  });

  return traces;
}

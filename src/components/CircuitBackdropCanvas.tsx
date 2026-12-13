import { useEffect, useRef } from 'react';
import { generatePcbTraceGeometry } from '../utils/portalLogic';

interface CircuitBackdropCanvasProps {
  bootProgress: number;
  parallaxOffset?: { x: number; y: number };
  dimmed?: boolean;
}

export function CircuitBackdropCanvas({
  bootProgress,
  parallaxOffset = { x: 0, y: 0 },
  dimmed = false,
}: CircuitBackdropCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(bootProgress);
  const parallaxRef = useRef(parallaxOffset);
  const dimmedRef = useRef(dimmed);

  progressRef.current = bootProgress;
  parallaxRef.current = parallaxOffset;
  dimmedRef.current = dimmed;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let traces = generatePcbTraceGeometry(width, height);

    const particles = Array.from({ length: 42 }, (_, i) => ({
      x: ((i * 197) % 1000) / 1000,
      y: ((i * 313) % 1000) / 1000,
      size: 1 + (i % 3) * 0.65,
      speedX: ((i % 2 === 0 ? 1 : -1) * (0.008 + (i % 5) * 0.004)),
      speedY: ((i % 3 === 0 ? -1 : 1) * (0.004 + (i % 4) * 0.003)),
      alpha: 0.25 + (i % 4) * 0.14,
    }));

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      traces = generatePcbTraceGeometry(width, height);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    const startTime = performance.now();
    let lastDraw = 0;

    const drawFrame = (now: number) => {
      if (!prefersReducedMotion && lastDraw !== 0 && now - lastDraw < 32) {
        rafId = requestAnimationFrame(drawFrame);
        return;
      }
      lastDraw = now;
      const elapsedSec = prefersReducedMotion ? 2.5 : (now - startTime) / 1000;
      const traceReveal = Math.min(1, Math.max(0.12, progressRef.current / 75));
      const dimFactor = dimmedRef.current ? 0.36 : 1;
      const px = parallaxRef.current.x * 14;
      const py = parallaxRef.current.y * 10;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Deep radial space/PCB background gradient
      const cx = width / 2 + px * 0.3;
      const cy = height / 2 + py * 0.3;
      const bgGrad = ctx.createRadialGradient(
        cx,
        cy,
        40,
        cx,
        cy,
        Math.max(width, height) * 0.72,
      );
      bgGrad.addColorStop(0, '#0E2E4E');
      bgGrad.addColorStop(0.36, '#081B31');
      bgGrad.addColorStop(0.75, '#05101F');
      bgGrad.addColorStop(1, '#030811');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural blueprint grid
      ctx.strokeStyle = `rgba(56, 189, 248, ${0.045 * dimFactor})`;
      ctx.lineWidth = 1;
      const gridStep = 72;
      for (let gx = (width / 2) % gridStep; gx < width; gx += gridStep) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = (height / 2) % gridStep; gy < height; gy += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      // Horizontal lateral optical flares emerging from behind the emblem
      const flareGrad = ctx.createLinearGradient(0, cy, width, cy);
      flareGrad.addColorStop(0, 'rgba(34, 211, 238, 0)');
      flareGrad.addColorStop(0.32, `rgba(56, 189, 248, ${0.12 * dimFactor * traceReveal})`);
      flareGrad.addColorStop(0.5, `rgba(125, 211, 252, ${0.26 * dimFactor * traceReveal})`);
      flareGrad.addColorStop(0.68, `rgba(56, 189, 248, ${0.12 * dimFactor * traceReveal})`);
      flareGrad.addColorStop(1, 'rgba(34, 211, 238, 0)');
      ctx.fillStyle = flareGrad;
      ctx.fillRect(0, cy - 36, width, 72);

      // Outer concentric radar calibration rings
      const baseRadius = Math.min(width, height) * 0.255;
      [1.18, 1.42, 1.72].forEach((mult, ringIdx) => {
        ctx.beginPath();
        ctx.arc(cx, cy, baseRadius * mult, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(56, 189, 248, ${(0.08 - ringIdx * 0.02) * dimFactor * traceReveal})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Draw PCB traces & animated data pulses
      ctx.save();
      ctx.translate(px * 0.55, py * 0.55);

      for (const trace of traces) {
        const pts = trace.points;
        // Total path length for interpolation
        let totalLen = 0;
        const segLengths: number[] = [];
        for (let i = 0; i < pts.length - 1; i++) {
          const dx = pts[i + 1].x - pts[i].x;
          const dy = pts[i + 1].y - pts[i].y;
          const len = Math.hypot(dx, dy);
          segLengths.push(len);
          totalLen += len;
        }

        const drawLen = totalLen * traceReveal;
        let remaining = drawLen;

        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 0; i < segLengths.length; i++) {
          if (remaining <= 0) break;
          const seg = segLengths[i];
          if (remaining >= seg) {
            ctx.lineTo(pts[i + 1].x, pts[i + 1].y);
            remaining -= seg;
          } else {
            const ratio = remaining / seg;
            ctx.lineTo(
              pts[i].x + (pts[i + 1].x - pts[i].x) * ratio,
              pts[i].y + (pts[i + 1].y - pts[i].y) * ratio,
            );
            remaining = 0;
          }
        }

        ctx.strokeStyle = `rgba(56, 189, 248, ${0.28 * trace.glowIntensity * dimFactor})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        // Solder pads & IC footprints along selected traces
        if (traceReveal > 0.72) {
          const padPt = pts[1];
          ctx.fillStyle = `rgba(125, 211, 252, ${0.55 * dimFactor})`;
          ctx.beginPath();
          ctx.arc(padPt.x, padPt.y, 2.3, 0, Math.PI * 2);
          ctx.fill();

          if (trace.hasChipNode) {
            const chipPt = pts[2];
            const chipSize = 18;
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.32 * dimFactor})`;
            ctx.fillStyle = `rgba(8, 27, 49, ${0.85 * dimFactor})`;
            ctx.lineWidth = 1;
            ctx.fillRect(chipPt.x - chipSize / 2, chipPt.y - chipSize / 2, chipSize, chipSize);
            ctx.strokeRect(chipPt.x - chipSize / 2, chipPt.y - chipSize / 2, chipSize, chipSize);
            // Tiny IC pins
            for (let p = -6; p <= 6; p += 4) {
              ctx.beginPath();
              ctx.moveTo(chipPt.x + p, chipPt.y - chipSize / 2 - 3);
              ctx.lineTo(chipPt.x + p, chipPt.y - chipSize / 2);
              ctx.moveTo(chipPt.x + p, chipPt.y + chipSize / 2);
              ctx.lineTo(chipPt.x + p, chipPt.y + chipSize / 2 + 3);
              ctx.stroke();
            }
          }
        }

        // Traveling signal packet along the trace
        if (traceReveal > 0.6) {
          const t = ((elapsedSec * trace.pulseSpeed + trace.pulseOffset) % 1) * drawLen;
          let acc = 0;
          for (let i = 0; i < segLengths.length; i++) {
            const seg = segLengths[i];
            if (acc + seg >= t) {
              const localRatio = (t - acc) / (seg || 1);
              const pxPos = pts[i].x + (pts[i + 1].x - pts[i].x) * localRatio;
              const pyPos = pts[i].y + (pts[i + 1].y - pts[i].y) * localRatio;

              const pulseGrad = ctx.createRadialGradient(pxPos, pyPos, 0, pxPos, pyPos, 9);
              pulseGrad.addColorStop(0, `rgba(224, 242, 254, ${0.95 * dimFactor})`);
              pulseGrad.addColorStop(0.4, `rgba(34, 211, 238, ${0.75 * dimFactor})`);
              pulseGrad.addColorStop(1, 'rgba(34, 211, 238, 0)');
              ctx.fillStyle = pulseGrad;
              ctx.beginPath();
              ctx.arc(pxPos, pyPos, 9, 0, Math.PI * 2);
              ctx.fill();
              break;
            }
            acc += seg;
          }
        }
      }

      // Drifting ionized silicon particles
      for (const p of particles) {
        const pxNorm = (p.x + elapsedSec * p.speedX + 10) % 1;
        const pyNorm = (p.y + elapsedSec * p.speedY + 10) % 1;
        ctx.fillStyle = `rgba(125, 211, 252, ${p.alpha * dimFactor * traceReveal})`;
        ctx.beginPath();
        ctx.arc(pxNorm * width, pyNorm * height, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      ctx.restore();

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="pcb-circuit-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full"
    />
  );
}

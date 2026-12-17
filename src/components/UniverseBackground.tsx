import { useEffect, useRef } from 'react';
import {
  UNIVERSE_CYCLE_DURATION_MS,
  createUniverseParticles,
  evaluateUniverseFrame,
  normalizeCycleProgress,
  projectUniverseParticle,
} from '../utils/universeLifecycle';

interface DeepStar {
  xNorm: number;
  yNorm: number;
  size: number;
  baseAlpha: number;
  phase: number;
}

function createDeepStars(count = 110): DeepStar[] {
  const stars: DeepStar[] = [];
  let s = 91827364;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = 0; i < count; i += 1) {
    stars.push({
      xNorm: rand(),
      yNorm: rand(),
      size: 1 + rand() * 1.3,
      baseAlpha: 0.18 + rand() * 0.45,
      phase: rand() * Math.PI * 2,
    });
  }
  return stars;
}

function createGlowSprite(innerColor: string, midColor: string): HTMLCanvasElement {
  const offscreen = document.createElement('canvas');
  offscreen.width = 160;
  offscreen.height = 160;
  const gCtx = offscreen.getContext('2d');
  if (gCtx) {
    const grad = gCtx.createRadialGradient(80, 80, 2, 80, 80, 80);
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.3, midColor);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    gCtx.fillStyle = grad;
    gCtx.fillRect(0, 0, 160, 160);
  }
  return offscreen;
}

const PARTICLES = createUniverseParticles(210, 20261217);
const DEEP_STARS = createDeepStars(110);

/**
 * Full-viewport dark-mode background cosmos animation depicting a complete
 * universe lifecycle from Big Bang creation to expansion, supernova, and
 * gravitational Big Crunch collapse before rebirth.
 */
export function UniverseBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const warmSprite = createGlowSprite(
      'rgba(255, 250, 240, 0.95)',
      'rgba(245, 224, 182, 0.34)'
    );
    const nebulaSprite = createGlowSprite(
      'rgba(226, 232, 240, 0.28)',
      'rgba(148, 163, 184, 0.08)'
    );

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;
    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
    };
    motionQuery.addEventListener('change', handleMotionChange);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const updateSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateSize();
    window.addEventListener('resize', updateSize, { passive: true });

    let rafId = 0;
    const startTime = performance.now();
    let lastDrawTime = 0;
    let lastPhase = '';

    const drawFrame = (now: number) => {
      // Cap frame rate gracefully around ~30fps on heavy viewports to keep UI silky-smooth
      if (!prefersReducedMotion && lastDrawTime !== 0 && now - lastDrawTime < 30) {
        rafId = window.requestAnimationFrame(drawFrame);
        return;
      }
      lastDrawTime = now;

      const elapsed = prefersReducedMotion
        ? UNIVERSE_CYCLE_DURATION_MS * 0.36
        : now - startTime;
      const progress = normalizeCycleProgress(elapsed, UNIVERSE_CYCLE_DURATION_MS);
      const frame = evaluateUniverseFrame(progress);

      if (frame.phase !== lastPhase) {
        canvas.dataset.phase = frame.phase;
        lastPhase = frame.phase;
      }

      const cx = width * 0.56;
      const cy = height * 0.46;
      const maxRadius = Math.hypot(width, height) * 0.58;

      // Clear deep space obsidian base
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      // 1. Distant deep-space starfield (fast fillRect stars pulled inward during Big Crunch)
      if (frame.ambientStarAlpha > 0.01) {
        for (let i = 0; i < DEEP_STARS.length; i += 1) {
          const star = DEEP_STARS[i];
          const sx = star.xNorm * width;
          const sy = star.yNorm * height;
          const pulledX = sx + (cx - sx) * frame.collapsePull * 0.92;
          const pulledY = sy + (cy - sy) * frame.collapsePull * 0.92;
          const twinkle = 0.65 + 0.35 * Math.sin(progress * Math.PI * 10 + star.phase);
          const alpha = star.baseAlpha * frame.ambientStarAlpha * twinkle;
          if (alpha <= 0.02) continue;
          ctx.fillStyle = `rgba(226, 232, 240, ${alpha.toFixed(2)})`;
          ctx.fillRect(pulledX, pulledY, star.size, star.size);
        }
      }

      // 2. Additive cosmic nebula clouds & central Big Bang / Supernova core glow
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      if (frame.expansionFactor > 0.08 && frame.phase !== 'void') {
        const cloudOpacity = Math.min(0.16, 0.14 * (1 - frame.collapsePull * 0.85));
        ctx.globalAlpha = cloudOpacity;
        for (let arm = 0; arm < 3; arm += 1) {
          for (let step = 1; step <= 2; step += 1) {
            const normR = step * 0.32;
            const angle =
              (arm / 3) * Math.PI * 2 +
              normR * 2.5 +
              frame.rotationOffset * (0.7 + (1 - normR) * 0.4);
            const r = normR * maxRadius * frame.expansionFactor;
            const cloudX = cx + Math.cos(angle) * r;
            const cloudY = cy + Math.sin(angle) * r;
            const cloudSize = (110 + step * 44) * (0.55 + frame.expansionFactor * 0.45);
            ctx.drawImage(
              nebulaSprite,
              cloudX - cloudSize,
              cloudY - cloudSize,
              cloudSize * 2,
              cloudSize * 2
            );
          }
        }
      }

      if (frame.coreIntensity > 0.01) {
        const coreSize = Math.max(22, frame.coreRadiusNorm * maxRadius * 1.8);
        ctx.globalAlpha = Math.min(0.7, frame.coreIntensity * 0.72);
        ctx.drawImage(
          warmSprite,
          cx - coreSize,
          cy - coreSize,
          coreSize * 2,
          coreSize * 2
        );
      }

      // 3. Spiral galaxy stars & creation/collapse velocity streaks
      ctx.globalAlpha = 1;
      for (let i = 0; i < PARTICLES.length; i += 1) {
        const pt = projectUniverseParticle(PARTICLES[i], frame, cx, cy, maxRadius);
        if (pt.alpha <= 0.02) continue;

        const gCol = Math.round(238 + (1 - pt.hueWarmth) * 14);
        const bCol = Math.round(212 + (1 - pt.hueWarmth) * 40);

        if (frame.streakIntensity > 0.08) {
          ctx.strokeStyle = `rgba(255, ${gCol}, ${bCol}, ${(pt.alpha * 0.52).toFixed(2)})`;
          ctx.lineWidth = Math.max(0.8, pt.size * 0.72);
          ctx.beginPath();
          ctx.moveTo(pt.prevX, pt.prevY);
          ctx.lineTo(pt.x, pt.y);
          ctx.stroke();
        }

        ctx.fillStyle = `rgba(255, ${gCol}, ${bCol}, ${(pt.alpha * 0.9).toFixed(2)})`;
        const dotSize = pt.size * 1.55;
        ctx.fillRect(pt.x - dotSize * 0.5, pt.y - dotSize * 0.5, dotSize, dotSize);
      }

      // 4. Expanding Big Bang & Supernova blast rings
      if (frame.shockwaveAlpha > 0.02) {
        const waveR = frame.shockwaveRadiusNorm * maxRadius;
        ctx.strokeStyle = `rgba(255, 250, 240, ${(frame.shockwaveAlpha * 0.48).toFixed(2)})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(cx, cy, waveR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(203, 213, 225, ${(frame.shockwaveAlpha * 0.16).toFixed(2)})`;
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(cx, cy, waveR, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (frame.secondaryWaveAlpha > 0.02) {
        const waveR = frame.secondaryWaveRadiusNorm * maxRadius;
        ctx.strokeStyle = `rgba(253, 230, 178, ${(frame.secondaryWaveAlpha * 0.5).toFixed(2)})`;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(cx, cy, waveR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(226, 232, 240, ${(frame.secondaryWaveAlpha * 0.14).toFixed(2)})`;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, waveR, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.restore();

      // 5. Gravitational Collapse Singularity / Black Hole Event Horizon
      if (frame.blackHoleAlpha > 0.02) {
        const horizonRadius = Math.max(4, 34 * (1 - frame.collapsePull * 0.85));
        ctx.strokeStyle = `rgba(255, 244, 214, ${(frame.blackHoleAlpha * 0.7).toFixed(2)})`;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(cx, cy, horizonRadius + 2, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = `rgba(0, 0, 0, ${Math.min(0.98, frame.blackHoleAlpha + 0.15).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(cx, cy, horizonRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateSize);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      <canvas
        ref={canvasRef}
        data-testid="universe-background"
        className="block h-full w-full opacity-85"
      />
      {/* Static CSS contrast scrim so white typography remains sharp without per-frame canvas gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_35%_45%,rgba(0,0,0,0.42)_0%,rgba(0,0,0,0.32)_55%,rgba(0,0,0,0.62)_100%)]" />
    </div>
  );
}

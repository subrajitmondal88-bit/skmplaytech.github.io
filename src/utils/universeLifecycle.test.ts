import test from 'node:test';
import assert from 'node:assert/strict';
import {
  UNIVERSE_CYCLE_DURATION_MS,
  createUniverseParticles,
  evaluateUniverseFrame,
  normalizeCycleProgress,
  projectUniverseParticle,
} from './universeLifecycle';

test('normalizeCycleProgress wraps continuously across multiple full universe cycles', () => {
  assert.equal(normalizeCycleProgress(0), 0);
  assert.ok(Math.abs(normalizeCycleProgress(UNIVERSE_CYCLE_DURATION_MS * 0.5) - 0.5) < 1e-9);
  assert.equal(normalizeCycleProgress(UNIVERSE_CYCLE_DURATION_MS), 0);
  assert.ok(Math.abs(normalizeCycleProgress(UNIVERSE_CYCLE_DURATION_MS * 2.25) - 0.25) < 1e-9);
});

test('evaluateUniverseFrame transitions through creation, expansion, destruction, and void phases', () => {
  assert.equal(evaluateUniverseFrame(0.04).phase, 'creation');
  assert.equal(evaluateUniverseFrame(0.35).phase, 'expansion');
  assert.equal(evaluateUniverseFrame(0.62).phase, 'destruction');
  assert.equal(evaluateUniverseFrame(0.84).phase, 'destruction');
  assert.equal(evaluateUniverseFrame(0.96).phase, 'void');
});

test('particles expand radially after Big Bang and collapse inward back to singularity at destruction', () => {
  const particles = createUniverseParticles(120);
  assert.equal(particles.length, 120);

  const centerX = 720;
  const centerY = 450;
  const maxRadius = 800;

  const singularityFrame = evaluateUniverseFrame(0.005);
  const peakCosmosFrame = evaluateUniverseFrame(0.5);
  const crunchFrame = evaluateUniverseFrame(0.88);
  const voidFrame = evaluateUniverseFrame(0.96);

  const sample = particles[40];
  const pStart = projectUniverseParticle(sample, singularityFrame, centerX, centerY, maxRadius);
  const pPeak = projectUniverseParticle(sample, peakCosmosFrame, centerX, centerY, maxRadius);
  const pCrunch = projectUniverseParticle(sample, crunchFrame, centerX, centerY, maxRadius);
  const pVoid = projectUniverseParticle(sample, voidFrame, centerX, centerY, maxRadius);

  const dist = (p: { x: number; y: number }) => Math.hypot(p.x - centerX, p.y - centerY);

  assert.ok(dist(pPeak) > dist(pStart) * 5, 'Universe must expand significantly from singularity');
  assert.ok(dist(pCrunch) < dist(pPeak) * 0.35, 'Big Crunch destruction must pull stars inward');
  assert.equal(pVoid.alpha, 0, 'Void phase clears stars cleanly before next rebirth');
});

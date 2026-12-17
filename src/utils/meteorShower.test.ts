import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_ACTIVE_METEORS,
  METEOR_DEFAULT_DURATION_MS,
  createClickMeteor,
  evaluateClickMeteor,
  pruneExpiredMeteors,
} from './meteorShower';

test('createClickMeteor anchors exactly at click coordinates and falls downward', () => {
  const meteor = createClickMeteor(420, 210, 1000, 1);

  const atOrigin = evaluateClickMeteor(meteor, 1000);
  assert.equal(atOrigin.isAlive, true);
  assert.equal(atOrigin.headX, 420);
  assert.equal(atOrigin.headY, 210);
  assert.ok(atOrigin.burstAlpha > 0.7, 'Origin burst flash triggers right on click');

  const midFlight = evaluateClickMeteor(meteor, 1450);
  assert.equal(midFlight.isAlive, true);
  assert.ok(midFlight.headY > atOrigin.headY + 120, 'Meteor falls downward from click point');
  assert.ok(
    Math.hypot(midFlight.headX - midFlight.tailX, midFlight.headY - midFlight.tailY) > 60,
    'Falling comet develops luminous tail behind head'
  );
  assert.ok(midFlight.sparks.length > 0, 'Comet sheds trailing sparks during flight');

  const expired = evaluateClickMeteor(meteor, 1000 + meteor.durationMs + 50);
  assert.equal(expired.isAlive, false);
  assert.equal(expired.headAlpha, 0);
});

test('pruneExpiredMeteors removes finished comets and caps concurrent count', () => {
  const now = 5000;
  const freshList = Array.from({ length: MAX_ACTIVE_METEORS + 4 }, (_, idx) =>
    createClickMeteor(100 + idx * 10, 150, now - 100, idx)
  );
  const expiredMeteor = createClickMeteor(50, 50, now - METEOR_DEFAULT_DURATION_MS - 400, 999);

  const pruned = pruneExpiredMeteors([expiredMeteor, ...freshList], now);
  assert.equal(pruned.length, MAX_ACTIVE_METEORS);
  assert.ok(!pruned.some((m) => m.id === 999), 'Expired meteors must be cleaned up');
});

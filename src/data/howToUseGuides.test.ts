import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import {
  APP_HOW_TO_USE_GUIDES,
  getAdjacentHowToUseGuides,
  getHowToUseGuideBySlug,
} from './howToUseGuides';

test('every app in PORTFOLIO_CONFIG has a localized How to Use guide in en, bn, and hi', () => {
  assert.equal(APP_HOW_TO_USE_GUIDES.length, PORTFOLIO_CONFIG.projects.length);

  for (const project of PORTFOLIO_CONFIG.projects) {
    const guide = getHowToUseGuideBySlug(project.id);
    assert.ok(guide, `Missing How to Use guide for project: ${project.id}`);
    assert.equal(guide?.path, `/how-to-use/${project.id}`);

    for (const lang of ['en', 'bn', 'hi'] as const) {
      const loc = guide!.locales[lang];
      assert.ok(loc.title.length > 0, `Missing ${lang} title for ${project.id}`);
      assert.ok(loc.steps.length >= 4, `Expected >= 4 ${lang} steps for ${project.id}`);
      assert.ok(loc.beforeYouStart.length >= 2, `Missing ${lang} prerequisites for ${project.id}`);
      assert.ok(loc.faqs.length >= 1, `Missing ${lang} FAQ for ${project.id}`);
      assert.ok(loc.supportNote.includes('skmplaytech@gmail.com'));
    }
  }
});

test('How to Use guides avoid old email, fake epaisataskapp links, and removed technologies', () => {
  const serialized = JSON.stringify(APP_HOW_TO_USE_GUIDES).toLowerCase();
  assert.ok(!serialized.includes('smplaytechsoftware@gmail.com'));
  assert.ok(!serialized.includes('epaisataskapp'));
  for (const removed of ['python', 'c++', 'ms office', 'ms word', 'ms excel']) {
    assert.ok(!serialized.includes(removed), `How to Use guide contains removed tech: ${removed}`);
  }
});

test('getAdjacentHowToUseGuides chains all five app guides cleanly', () => {
  const first = getAdjacentHowToUseGuides('epaisa');
  assert.equal(first.previous, null);
  assert.equal(first.next?.slug, 'mevvi');

  const last = getAdjacentHowToUseGuides('parentstat');
  assert.equal(last.previous?.slug, 'qrstudio');
  assert.equal(last.next, null);
});

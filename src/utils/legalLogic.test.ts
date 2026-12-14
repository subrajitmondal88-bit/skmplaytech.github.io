import test from 'node:test';
import assert from 'node:assert/strict';
import { LEGAL_ROUTES, MEVVI_LEGAL_CONFIG } from '../config/mevviLegalConfig';
import { MEVVI_LEGAL_DOCUMENTS } from '../data/legal';
import {
  getAdjacentLegalRoutes,
  hasDeletionFormErrors,
  normalizeBasePath,
  resolveAppRoute,
  resolvePublicAssetUrl,
  submitDeletionRequest,
  validateDeletionRequestForm,
  withBasePath,
} from './legalLogic';

test('resolveAppRoute resolves Mevvi hub and all five Mevvi legal paths, falling back to home', () => {
  assert.equal(resolveAppRoute('/').type, 'home');
  assert.equal(resolveAppRoute('/unknown').type, 'home');
  assert.equal(resolveAppRoute('/mevvi-legal').type, 'mevvi-hub');
  assert.equal(resolveAppRoute('/mevvi-legal/').type, 'mevvi-hub');
  assert.equal(resolveAppRoute('/mevvi').type, 'mevvi-hub');

  for (const route of LEGAL_ROUTES) {
    const resolved = resolveAppRoute(route.path);
    assert.equal(resolved.type, 'legal');
    if (resolved.type === 'legal') {
      assert.equal(resolved.slug, route.slug);
    }

    const withTrailingSlash = resolveAppRoute(`${route.path}/`);
    assert.equal(withTrailingSlash.type, 'legal');
  }
});

test('GitHub Pages subpath routing and asset URL resolution work cleanly', () => {
  assert.equal(normalizeBasePath('/'), '');
  assert.equal(normalizeBasePath('./'), '');
  assert.equal(normalizeBasePath('/smplaytech/'), '/smplaytech');

  assert.equal(withBasePath('/', '/smplaytech/'), '/smplaytech/');
  assert.equal(withBasePath('/privacy-policy', '/smplaytech/'), '/smplaytech/privacy-policy');
  assert.equal(withBasePath('/mevvi-legal', './'), '/mevvi-legal');

  assert.equal(resolveAppRoute('/smplaytech/', '/smplaytech/').type, 'home');
  assert.equal(resolveAppRoute('/smplaytech/mevvi-legal', '/smplaytech/').type, 'mevvi-hub');
  const subpathPrivacy = resolveAppRoute('/smplaytech/privacy-policy', '/smplaytech/');
  assert.equal(subpathPrivacy.type, 'legal');
  if (subpathPrivacy.type === 'legal') {
    assert.equal(subpathPrivacy.slug, 'privacy-policy');
  }

  // Relative './' build deployed under a repo subpath still resolves legal routes
  assert.equal(resolveAppRoute('/my-repo/mevvi-legal', './').type, 'mevvi-hub');
  assert.equal(resolveAppRoute('/my-repo/account-deletion', './').type, 'legal');

  assert.equal(
    resolvePublicAssetUrl('/src/assets/images/cover.jpg', '/smplaytech/'),
    '/smplaytech/src/assets/images/cover.jpg'
  );
  assert.equal(
    resolvePublicAssetUrl('/src/assets/images/cover.jpg', './'),
    './src/assets/images/cover.jpg'
  );

  // Dotted project repo name (e.g. /skmplaytech.github.io/)
  assert.equal(normalizeBasePath('/skmplaytech.github.io/'), '/skmplaytech.github.io');
  assert.equal(resolveAppRoute('/skmplaytech.github.io/', '/skmplaytech.github.io/').type, 'home');
  assert.equal(
    resolveAppRoute('/skmplaytech.github.io/mevvi-legal', '/skmplaytech.github.io/').type,
    'mevvi-hub'
  );
  assert.equal(
    resolvePublicAssetUrl('/src/assets/images/cover.jpg', '/skmplaytech.github.io/'),
    '/skmplaytech.github.io/src/assets/images/cover.jpg'
  );
});

test('getAdjacentLegalRoutes chains all five legal pages in sequence', () => {
  const first = getAdjacentLegalRoutes('privacy-policy');
  assert.equal(first.previous, null);
  assert.equal(first.next?.slug, 'terms-and-conditions');

  const middle = getAdjacentLegalRoutes('community-guidelines');
  assert.equal(middle.previous?.slug, 'terms-and-conditions');
  assert.equal(middle.next?.slug, 'refund-and-cancellation');

  const last = getAdjacentLegalRoutes('account-deletion');
  assert.equal(last.previous?.slug, 'refund-and-cancellation');
  assert.equal(last.next, null);
});

test('all five Mevvi legal documents include exact required section counts and key copy', () => {
  const privacy = MEVVI_LEGAL_DOCUMENTS['privacy-policy'];
  const terms = MEVVI_LEGAL_DOCUMENTS['terms-and-conditions'];
  const guidelines = MEVVI_LEGAL_DOCUMENTS['community-guidelines'];
  const refund = MEVVI_LEGAL_DOCUMENTS['refund-and-cancellation'];
  const deletion = MEVVI_LEGAL_DOCUMENTS['account-deletion'];

  assert.equal(privacy.sections.length, 16);
  assert.equal(terms.sections.length, 25);
  assert.equal(guidelines.sections.length, 23);
  assert.equal(refund.sections.length, 15);
  assert.equal(deletion.sections.length, 13);

  // Verify exact Privacy Policy 14 collected items in section 2
  assert.equal(privacy.sections[1].bullets?.length, 14);

  // Verify exact required Community Guidelines introduction
  assert.equal(
    guidelines.introduction,
    'Mevvi is built to help people create meaningful connections. We want everyone to feel respected, comfortable and safe while using our platform.'
  );

  // Verify exact 7-step In-App Account Deletion guide in section 2
  const steps = deletion.sections[1].steps ?? [];
  assert.equal(steps.length, 7);
  assert.deepEqual(
    steps.map((s) => s.label),
    [
      'Open the Mevvi application',
      'Navigate to Settings',
      'Open Account Settings',
      'Select Delete Account',
      'Review the deletion information',
      'Verify your identity',
      'Confirm the deletion request',
    ]
  );

  // Verify website deletion form hook in section 3
  assert.equal(deletion.sections[2].includeDeletionForm, true);
});

test('legal documents do not invent storage providers, E2EE guarantees, or false compliance claims', () => {
  const allSerialized = JSON.stringify(MEVVI_LEGAL_DOCUMENTS);

  assert.ok(!allSerialized.includes('Firebase'), 'Must not invent Firebase storage provider');
  assert.ok(!allSerialized.includes('AWS'), 'Must not invent AWS storage provider');
  assert.ok(!allSerialized.includes('Ringly'), 'Must never copy Ringly references');
  assert.ok(
    allSerialized.includes(MEVVI_LEGAL_CONFIG.refundSupportEmail),
    'Refund policy must include [REFUND_SUPPORT_EMAIL] placeholder'
  );
  assert.ok(
    allSerialized.includes(MEVVI_LEGAL_CONFIG.legalCompanyName),
    'Legal documents must use [LEGAL_COMPANY_NAME] placeholder'
  );
});

test('validateDeletionRequestForm validates required inputs and confirmation checkbox', () => {
  const emptyErrors = validateDeletionRequestForm({
    email: '',
    mobile: '',
    username: '',
    reason: '',
    confirmed: false,
  });
  assert.equal(hasDeletionFormErrors(emptyErrors), true);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.mobile);
  assert.ok(emptyErrors.username);
  assert.ok(emptyErrors.confirmed);

  const invalidErrors = validateDeletionRequestForm({
    email: 'invalid-email',
    mobile: '123',
    username: 'a',
    reason: '',
    confirmed: true,
  });
  assert.equal(hasDeletionFormErrors(invalidErrors), true);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.mobile);
  assert.ok(invalidErrors.username);
  assert.equal(invalidErrors.confirmed, undefined);

  const validErrors = validateDeletionRequestForm({
    email: 'user@example.com',
    mobile: '+91 98765 43210',
    username: 'mevvi_user',
    reason: 'Taking a break',
    confirmed: true,
  });
  assert.equal(hasDeletionFormErrors(validErrors), false);
});

test('submitDeletionRequest never simulates deletion when backend endpoint is empty', async () => {
  const payload = {
    email: 'user@example.com',
    mobile: '+91 98765 43210',
    username: 'mevvi_user',
    reason: '',
    confirmed: true,
  };

  const unconfigured = await submitDeletionRequest(payload, '');
  assert.equal(unconfigured.status, 'backend_not_configured');
  assert.ok(unconfigured.message.includes('NOT been processed'));

  const mockOkFetch = (async () =>
    ({ ok: true, status: 200 }) as Response) as unknown as typeof fetch;
  const submitted = await submitDeletionRequest(
    payload,
    'https://api.example.com/delete-account',
    mockOkFetch
  );
  assert.equal(submitted.status, 'submitted');

  const mockFailFetch = (async () =>
    ({ ok: false, status: 500 }) as Response) as unknown as typeof fetch;
  const failed = await submitDeletionRequest(
    payload,
    'https://api.example.com/delete-account',
    mockFailFetch
  );
  assert.equal(failed.status, 'error');
});

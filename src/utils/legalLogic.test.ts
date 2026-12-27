import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APP_LEGAL_HUB_LIST,
  COMPANY_LEGAL_ROUTES,
  LEGAL_POLICY_SLUGS,
} from '../config/legalSuiteConfig';
import { MEVVI_LEGAL_CONFIG } from '../config/mevviLegalConfig';
import { MEVVI_LEGAL_DOCUMENTS } from '../data/legal';
import { APP_LEGAL_DOCUMENTS, APP_OVERVIEW_DATA } from '../data/legal/appLegalSuites';
import { COMPANY_LEGAL_DOCUMENTS } from '../data/legal/companyLegal';
import { MEVVI_PRODUCT_OVERVIEW } from '../data/legal/mevviOverview';
import {
  buildDeletionGmailHref,
  buildDeletionMailtoHref,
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
  assert.equal(resolveAppRoute('/blog').type, 'blog-index');
  assert.equal(resolveAppRoute('/blog/').type, 'blog-index');
  assert.equal(resolveAppRoute('/blog/skmplaytech-android-apps-india').type, 'blog-post');
  assert.equal(resolveAppRoute('/how-to-use').type, 'how-to-use-index');
  assert.equal(resolveAppRoute('/how-to-use/').type, 'how-to-use-index');
  assert.equal(resolveAppRoute('/how-to-use/unknown').type, 'how-to-use-index');
  const parentStatGuide = resolveAppRoute('/how-to-use/parentstat');
  assert.equal(parentStatGuide.type, 'how-to-use');
  if (parentStatGuide.type === 'how-to-use') {
    assert.equal(parentStatGuide.slug, 'parentstat');
  }
  const mevviHub = resolveAppRoute('/mevvi-legal');
  assert.equal(mevviHub.type, 'app-legal-hub');
  if (mevviHub.type === 'app-legal-hub') assert.equal(mevviHub.appId, 'mevvi');
  assert.equal(resolveAppRoute('/mevvi-legal/').type, 'app-legal-hub');
  assert.equal(resolveAppRoute('/mevvi').type, 'app-legal-hub');

  // All 5 apps resolve hub + all 5 scoped legal pages
  for (const hub of APP_LEGAL_HUB_LIST) {
    const resolvedHub = resolveAppRoute(hub.hubPath);
    assert.equal(resolvedHub.type, 'app-legal-hub');
    if (resolvedHub.type === 'app-legal-hub') {
      assert.equal(resolvedHub.appId, hub.appId);
    }
    for (const appRoute of hub.routes) {
      const resolvedDoc = resolveAppRoute(appRoute.routePath);
      assert.equal(resolvedDoc.type, 'app-legal-doc');
      if (resolvedDoc.type === 'app-legal-doc') {
        assert.equal(resolvedDoc.appId, hub.appId);
        assert.equal(resolvedDoc.slug, appRoute.slug);
      }
      assert.equal(resolveAppRoute(`${appRoute.routePath}/`).type, 'app-legal-doc');
    }
  }

  // Root 5 legal routes resolve strictly to SKM PLAY TECH company-only legal pages
  for (const route of COMPANY_LEGAL_ROUTES) {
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
  assert.equal(resolveAppRoute('/smplaytech/mevvi-legal', '/smplaytech/').type, 'app-legal-hub');
  assert.equal(resolveAppRoute('/smplaytech/parentstat-legal/privacy-policy', '/smplaytech/').type, 'app-legal-doc');
  const subpathPrivacy = resolveAppRoute('/smplaytech/privacy-policy', '/smplaytech/');
  assert.equal(subpathPrivacy.type, 'legal');
  if (subpathPrivacy.type === 'legal') {
    assert.equal(subpathPrivacy.slug, 'privacy-policy');
  }

  // Relative './' build deployed under a repo subpath still resolves legal routes
  assert.equal(resolveAppRoute('/my-repo/mevvi-legal', './').type, 'app-legal-hub');
  assert.equal(resolveAppRoute('/my-repo/epaisa-legal/terms-and-conditions', './').type, 'app-legal-doc');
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
    'app-legal-hub'
  );
  assert.equal(
    resolvePublicAssetUrl('/src/assets/images/cover.jpg', '/skmplaytech.github.io/'),
    '/skmplaytech.github.io/src/assets/images/cover.jpg'
  );
});

test('company-only footer legal pages contain zero individual app names and all 5 apps have complete 5-policy suites', () => {
  const companyText = JSON.stringify(COMPANY_LEGAL_DOCUMENTS).toLowerCase();
  for (const forbidden of [
    'epaisa',
    'mevvi',
    'stitchbook',
    'qrstudio',
    'parentstat',
    'make friend online',
    'smplaytechsoftware@gmail.com',
  ]) {
    assert.ok(!companyText.includes(forbidden), `Company legal docs must not mention "${forbidden}"`);
  }
  assert.ok(companyText.includes('skmplaytech@gmail.com'));
  assert.ok(companyText.includes('skm play tech'));

  for (const hub of APP_LEGAL_HUB_LIST) {
    assert.equal(hub.routes.length, 5);
    assert.equal(APP_OVERVIEW_DATA[hub.appId].legalDirectory.length, 5);
    for (const slug of LEGAL_POLICY_SLUGS) {
      const doc = APP_LEGAL_DOCUMENTS[hub.appId][slug];
      assert.ok(doc.sections.length >= 2, `${hub.appId}/${slug} must have sections`);
      const serialized = JSON.stringify(doc);
      assert.ok(!serialized.includes('smplaytechsoftware@gmail.com'));
      assert.ok(!serialized.includes('epaisataskapp'));
    }
    const refundDoc = APP_LEGAL_DOCUMENTS[hub.appId]['refund-and-cancellation'];
    const refundText = JSON.stringify(refundDoc).toLowerCase();
    assert.ok(
      refundText.includes('will not be refunded') && refundText.includes('non-refundable'),
      `${hub.appId} refund policy must clearly state no refunds after payment`
    );
    assert.ok(
      refundDoc.sections.some((section) => Boolean(section.callout)),
      `${hub.appId} refund policy must include a final-payment callout`
    );
  }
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

  assert.equal(privacy.sections.length, 15);
  assert.equal(terms.sections.length, 25);
  assert.equal(guidelines.sections.length, 23);
  assert.equal(refund.sections.length, 15);
  assert.equal(deletion.sections.length, 13);

  // Verify Section 16 (Contact and Grievance Redressal) was removed from Privacy Policy
  assert.ok(!privacy.sections.some((s) => s.id === 'contact-and-grievance-redressal'));

  // Verify exact Privacy Policy 14 collected items in section 2
  assert.equal(privacy.sections[1].bullets?.length, 14);

  // Verify exact required Community Guidelines introduction
  assert.equal(
    guidelines.introduction,
    'Mevvi is built to help people create meaningful connections. We want everyone to feel respected, comfortable and safe while using our platform.'
  );

  // Verify Refund Policy clearly states no cancellation and no refunds after payment
  assert.ok(refund.sections[5].paragraphs.join(' ').includes('cannot be cancelled'));
  assert.ok(refund.sections[6].paragraphs.join(' ').includes('strictly non-refundable'));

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

test('legal documents use verified SKM PLAY TECH details, Firebase storage, skmplaytech@gmail.com, and December 14, 2026', () => {
  const allSerialized = JSON.stringify(MEVVI_LEGAL_DOCUMENTS);

  assert.equal(MEVVI_LEGAL_CONFIG.legalCompanyName, 'SKM PLAY TECH');
  assert.equal(MEVVI_LEGAL_CONFIG.platforms, 'Android');
  assert.equal(MEVVI_LEGAL_CONFIG.primaryMarket, 'World');
  assert.equal(
    MEVVI_LEGAL_CONFIG.registeredBusinessAddress,
    'Nadia, West Bengal, India - 741257'
  );
  assert.equal(MEVVI_LEGAL_CONFIG.effectiveDate, 'December 14, 2026');
  assert.equal(MEVVI_LEGAL_CONFIG.lastUpdatedDate, 'December 14, 2026');
  assert.equal(MEVVI_LEGAL_CONFIG.supportEmail, 'skmplaytech@gmail.com');
  assert.equal(MEVVI_LEGAL_CONFIG.privacyContactEmail, 'skmplaytech@gmail.com');
  assert.equal(MEVVI_LEGAL_CONFIG.refundSupportEmail, 'skmplaytech@gmail.com');
  assert.equal(MEVVI_LEGAL_CONFIG.cloudStorageDetails, 'Firebase');
  assert.equal(MEVVI_LEGAL_CONFIG.deletionProcessingTimeline, 'around 30 days');
  assert.equal(
    MEVVI_LEGAL_CONFIG.deletionRequestEndpoint,
    'https://formsubmit.co/ajax/skmplaytech@gmail.com'
  );

  const platformFact = MEVVI_PRODUCT_OVERVIEW.quickFacts.find((f) => f.label === 'Platforms');
  const marketFact = MEVVI_PRODUCT_OVERVIEW.quickFacts.find((f) => f.label === 'Target Market');
  assert.equal(platformFact?.value, 'Android');
  assert.equal(marketFact?.value, 'World');

  assert.ok(!allSerialized.includes('Ringly'), 'Must never copy Ringly references');
  assert.ok(!allSerialized.includes('[LEGAL_COMPANY_NAME]'));
  assert.ok(!allSerialized.includes('[SUPPORT_EMAIL]'));
  assert.ok(!allSerialized.includes('[REFUND_SUPPORT_EMAIL]'));
  assert.ok(!allSerialized.includes('[PRIVACY_CONTACT_EMAIL]'));
  assert.ok(!allSerialized.includes('[DATA_STORAGE_PROVIDER_AND_REGION]'));
  assert.ok(!allSerialized.includes('[DELETION_PROCESSING_TIMELINE]'));
  assert.ok(allSerialized.includes('SKM PLAY TECH'));
  assert.ok(!allSerialized.includes('SM PLAY TECH'));
  assert.ok(!allSerialized.includes('smplaytechsoftware@gmail.com'));
  assert.ok(allSerialized.includes('skmplaytech@gmail.com'));
  assert.ok(allSerialized.includes('Firebase'));
  assert.ok(allSerialized.includes('around 30 days'));
  assert.ok(allSerialized.includes('Nadia, West Bengal, India - 741257'));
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

  let capturedInit: RequestInit | undefined;
  const mockOkFetch = (async (_url: string | URL | Request, init?: RequestInit) => {
    capturedInit = init;
    return {
      ok: true,
      status: 200,
      json: async () => ({ success: 'true', message: 'The form was submitted successfully.' }),
    } as Response;
  }) as unknown as typeof fetch;
  const submitted = await submitDeletionRequest(
    payload,
    'https://formsubmit.co/ajax/skmplaytech@gmail.com',
    mockOkFetch
  );
  assert.equal(submitted.status, 'submitted');
  assert.ok(capturedInit?.body instanceof FormData);

  // HTTP 200 with FormSubmit activation-required response MUST NOT report false success
  const mockActivationFetch = (async () =>
    ({
      ok: true,
      status: 200,
      json: async () => ({
        success: 'false',
        message: "This form needs Activation. We've sent you an email containing an 'Activate Form' link.",
      }),
    }) as Response) as unknown as typeof fetch;
  const activationNeeded = await submitDeletionRequest(
    payload,
    'https://formsubmit.co/ajax/skmplaytech@gmail.com',
    mockActivationFetch
  );
  assert.equal(activationNeeded.status, 'activation_required');
  assert.ok(activationNeeded.message.includes('Activate Form'));

  const mockFailFetch = (async () =>
    ({
      ok: false,
      status: 500,
      json: async () => ({ success: 'false', message: '' }),
    }) as Response) as unknown as typeof fetch;
  const failed = await submitDeletionRequest(
    payload,
    'https://api.example.com/delete-account',
    mockFailFetch
  );
  assert.equal(failed.status, 'error');

  const gmailHref = buildDeletionGmailHref(payload, 'skmplaytech@gmail.com');
  const mailtoHref = buildDeletionMailtoHref(payload, 'skmplaytech@gmail.com');
  assert.ok(gmailHref.startsWith('https://mail.google.com/mail/?view=cm'));
  assert.ok(gmailHref.includes('skmplaytech%40gmail.com'));
  assert.ok(mailtoHref.startsWith('mailto:skmplaytech@gmail.com?subject='));

  // Hanging FormSubmit SMTP response must stop spinning and confirm submission after timeout
  const hangingFetch = (() => new Promise<Response>(() => {})) as unknown as typeof fetch;
  const timedOutResult = await submitDeletionRequest(
    payload,
    'https://formsubmit.co/ajax/skmplaytech@gmail.com',
    hangingFetch,
    40
  );
  assert.equal(timedOutResult.status, 'submitted');
});

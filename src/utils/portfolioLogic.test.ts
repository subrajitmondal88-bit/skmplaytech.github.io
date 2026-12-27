import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateContactForm,
  hasValidationErrors,
  filterProjects,
  resolveInitialTheme,
  resolveInitialLanguage,
} from './portfolioLogic';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { LEGAL_ROUTES, MEVVI_LEGAL_CONFIG } from '../config/mevviLegalConfig';
import { MEVVI_LEGAL_DOCUMENTS } from '../data/legal';
import { TRANSLATIONS } from '../i18n/translations';
import {
  stepTypewriterState,
  getTypewriterDelay,
  splitTypedBrand,
  type TypewriterState,
} from './typewriterLogic';

test('validateContactForm rejects empty fields with specific keys', () => {
  const errors = validateContactForm({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.equal(hasValidationErrors(errors), true);
  assert.equal(errors.name, 'nameRequired');
  assert.equal(errors.email, 'emailRequired');
  assert.equal(errors.subject, 'subjectRequired');
  assert.equal(errors.message, 'messageRequired');
});

test('validateContactForm rejects short inputs and invalid emails', () => {
  const errors = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.equal(hasValidationErrors(errors), true);
  assert.equal(errors.name, 'nameShort');
  assert.equal(errors.email, 'emailInvalid');
  assert.equal(errors.subject, 'subjectShort');
  assert.equal(errors.message, 'messageShort');
});

test('validateContactForm accepts valid contact payload', () => {
  const errors = validateContactForm({
    name: 'Alex Sharma',
    email: 'visitor@example.com',
    subject: 'App Collaboration',
    message: 'Hello SKM PLAY TECH team, I would like to discuss a Flutter project.',
  });
  assert.equal(hasValidationErrors(errors), false);
});

test('projects order places Mevvi beside Epaisa, includes ParentStat, keeps Epaisa Coming Soon with no external link, and excludes SM Media', () => {
  assert.equal(PORTFOLIO_CONFIG.projects.length, 5);
  const epaisa = PORTFOLIO_CONFIG.projects[0];
  assert.equal(epaisa.id, 'epaisa');
  assert.equal(epaisa.liveUrl, undefined);
  assert.equal(epaisa.liveUrlConfirmed, undefined);
  assert.equal(PORTFOLIO_CONFIG.projects[1].id, 'mevvi');
  const parentstat = PORTFOLIO_CONFIG.projects.find((p) => p.id === 'parentstat');
  assert.ok(parentstat, 'Missing ParentStat project');
  assert.equal(parentstat?.filterGroup, 'mobile');
  assert.ok(parentstat?.technologies.includes('Kotlin'));
  assert.ok(parentstat?.technologies.includes('Jetpack Compose'));
  assert.equal(filterProjects(PORTFOLIO_CONFIG.projects, 'all').length, 5);
  assert.equal(filterProjects(PORTFOLIO_CONFIG.projects, 'mobile').length, 4);
  assert.equal(filterProjects(PORTFOLIO_CONFIG.projects, 'web-digital').length, 0);
  assert.equal(filterProjects(PORTFOLIO_CONFIG.projects, 'concept').length, 1);
  const qr = PORTFOLIO_CONFIG.projects.find((p) => p.id === 'qrstudio');
  assert.equal(qr?.filterGroup, 'mobile');
  assert.ok(qr?.technologies.includes('Flutter'));
  assert.equal(TRANSLATIONS.en.projects.items.epaisa.status, 'Coming Soon');
  assert.equal(TRANSLATIONS.bn.projects.items.epaisa.status, 'শীঘ্রই আসছে');
  assert.equal(TRANSLATIONS.hi.projects.items.epaisa.status, 'जल्द आ रहा है');
  assert.ok(!JSON.stringify(TRANSLATIONS).toLowerCase().includes('epaisataskapp'));
});

test('skills include Dart, Kotlin, Flutter, Android Studio, VS Code and exclude Python, C++, MS Office', () => {
  const allSkills = PORTFOLIO_CONFIG.skills.flatMap((c) => c.items);
  for (const required of ['Flutter', 'Dart', 'Kotlin', 'Firebase', 'Android Studio', 'VS Code']) {
    assert.ok(allSkills.includes(required), `Missing required skill: ${required}`);
  }
  for (const removed of ['Python', 'C++', 'MS Word', 'MS Excel', 'MS Office']) {
    assert.ok(!allSkills.includes(removed), `Removed skill still present: ${removed}`);
  }
  const serializedConfig = JSON.stringify(PORTFOLIO_CONFIG).toLowerCase();
  const serializedTranslations = JSON.stringify(TRANSLATIONS).toLowerCase();
  for (const forbidden of ['python', 'c++', 'ms office', 'ms word', 'ms excel']) {
    assert.ok(!serializedConfig.includes(forbidden), `Config still includes ${forbidden}`);
    assert.ok(!serializedTranslations.includes(forbidden), `Translations still include ${forbidden}`);
  }
});

test('site config uses SKM PLAY TECH company branding, location, real email/WhatsApp, and 5 legal policies', () => {
  assert.equal(PORTFOLIO_CONFIG.site.brandName, 'SKM PLAY TECH');
  assert.equal(PORTFOLIO_CONFIG.site.monogram, 'SKM');
  assert.equal(PORTFOLIO_CONFIG.site.domain, 'skmplaytech.bond');
  assert.equal(PORTFOLIO_CONFIG.site.websiteUrl, 'https://skmplaytech.bond');
  assert.equal(MEVVI_LEGAL_CONFIG.websiteDomain, 'skmplaytech.bond');
  assert.equal(MEVVI_LEGAL_CONFIG.websiteUrl, 'https://skmplaytech.bond');
  assert.equal(PORTFOLIO_CONFIG.company.name, 'SKM PLAY TECH');
  assert.ok(!JSON.stringify(PORTFOLIO_CONFIG).includes('photo_6303148022426177136'));
  assert.equal(PORTFOLIO_CONFIG.site.location, 'Nadia, West Bengal, India - 741257');
  assert.equal(PORTFOLIO_CONFIG.contact.email, 'skmplaytech@gmail.com');
  assert.equal(PORTFOLIO_CONFIG.contact.whatsappUrl, 'https://wa.me/919609566782');
  assert.deepEqual(PORTFOLIO_CONFIG.legalPolicyIds, [
    'privacy',
    'terms',
    'guidelines',
    'refund',
    'accountDeletion',
  ]);
  assert.equal(LEGAL_ROUTES.length, 5);
  for (const route of LEGAL_ROUTES) {
    const doc = MEVVI_LEGAL_DOCUMENTS[route.slug];
    assert.ok(doc.title.length > 0, `Missing title for policy ${route.slug}`);
    assert.ok(doc.sections.length >= 13, `Policy ${route.slug} should have comprehensive sections`);
  }
  const emailLink = PORTFOLIO_CONFIG.socialLinks.find((s) => s.id === 'email');
  const waLink = PORTFOLIO_CONFIG.socialLinks.find((s) => s.id === 'whatsapp');
  const others = PORTFOLIO_CONFIG.socialLinks.filter((s) => s.id !== 'email' && s.id !== 'whatsapp');
  assert.equal(emailLink?.configured, true);
  assert.equal(waLink?.configured, true);
  assert.ok(others.every((s) => s.configured === false));
});

test('resolveInitialTheme and resolveInitialLanguage handle defaults and invalid values safely', () => {
  assert.equal(resolveInitialTheme(null), 'dark');
  assert.equal(resolveInitialTheme('invalid'), 'dark');
  assert.equal(resolveInitialTheme('light'), 'light');
  assert.equal(resolveInitialTheme('dark'), 'dark');

  assert.equal(resolveInitialLanguage(null), 'en');
  assert.equal(resolveInitialLanguage('fr'), 'en');
  assert.equal(resolveInitialLanguage('bn'), 'bn');
  assert.equal(resolveInitialLanguage('hi'), 'hi');
});

test('translations use SKM PLAY TECH everywhere with zero personal names, zero Instagram/Facebook on Epaisa, and all 5 legal labels', () => {
  const langs = ['en', 'bn', 'hi'] as const;
  for (const lang of langs) {
    const t = TRANSLATIONS[lang];
    const serialized = JSON.stringify(t);
    assert.ok(!serialized.includes('Subrojit'), `${lang} still contains Subrojit`);
    assert.ok(!serialized.includes('Mondal'), `${lang} still contains Mondal`);
    assert.ok(!serialized.includes('সুব্রজিৎ'), `${lang} still contains সুব্রজিৎ`);
    assert.ok(!serialized.includes('सुब्रजीत'), `${lang} still contains सुब्रजीत`);
    assert.ok(!serialized.includes('smplaytech.com'), `${lang} still contains smplaytech.com`);
    assert.ok(!serialized.includes('smplaytechsoftware@gmail.com'), `${lang} still contains old email`);
    assert.ok(!serialized.includes('Instagram'), `${lang} still mentions Instagram`);
    assert.ok(!serialized.includes('Facebook'), `${lang} still mentions Facebook`);
    assert.ok(!serialized.includes('ইনস্টাগ্রাম'), `${lang} still mentions ইনস্টাগ্রাম`);
    assert.ok(!serialized.includes('ফেসবুক'), `${lang} still mentions ফেসবুক`);
    assert.ok(!serialized.includes('इंस्टाग्राम'), `${lang} still mentions इंस्टाग्राम`);
    assert.ok(!serialized.includes('फेसबुक'), `${lang} still mentions फेसबुक`);
    assert.ok(serialized.includes('SKM PLAY TECH'), `${lang} missing SKM PLAY TECH branding`);
    assert.ok(!serialized.includes('SM PLAY TECH'), `${lang} still contains old SM PLAY TECH branding`);
    assert.ok(t.nav.blog.length > 0, `${lang} missing blog nav label`);
    assert.ok(t.blog.heading.length > 0, `${lang} missing blog heading`);
    assert.ok(t.footer.locationValue.length > 0, `${lang} missing footer location`);
    for (const id of PORTFOLIO_CONFIG.legalPolicyIds) {
      assert.ok(t.footer.legal[id].length > 0, `${lang} missing legal label ${id}`);
    }
    assert.equal(t.about.paragraphs.length, 4);
    assert.equal(t.focusAreas.items.length, 4);
    assert.equal(t.journey.entries.length, 5);

    const aboutText = JSON.stringify(t.about).toLowerCase();
    for (const appName of ['epaisa', 'mevvi', 'stitchbook', 'qrstudio', 'parentstat', 'make friend online']) {
      assert.ok(!aboutText.includes(appName), `${lang} About must not mention app name: ${appName}`);
    }
    const aboutParagraphWords = t.about.paragraphs
      .join(' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
    assert.ok(
      aboutParagraphWords >= 500,
      `Expected >= 500 words in ${lang} About paragraphs, got ${aboutParagraphWords}`
    );
  }
});

test('typewriter state machine completes typing, pausing, deleting, and looping for SKM PLAY TECH', () => {
  const target = 'SKM PLAY TECH';
  let state: TypewriterState = { visibleLength: 0, phase: 'typing' };

  for (let i = 1; i < target.length; i += 1) {
    state = stepTypewriterState(state, target.length);
    assert.equal(state.visibleLength, i);
    assert.equal(state.phase, 'typing');
  }

  state = stepTypewriterState(state, target.length);
  assert.equal(state.visibleLength, target.length);
  assert.equal(state.phase, 'pausingFull');

  state = stepTypewriterState(state, target.length);
  assert.equal(state.phase, 'deleting');

  for (let i = target.length - 1; i > 0; i -= 1) {
    state = stepTypewriterState(state, target.length);
    assert.equal(state.visibleLength, i);
    assert.equal(state.phase, 'deleting');
  }

  state = stepTypewriterState(state, target.length);
  assert.equal(state.visibleLength, 0);
  assert.equal(state.phase, 'pausingEmpty');

  state = stepTypewriterState(state, target.length);
  assert.equal(state.visibleLength, 1);
  assert.equal(state.phase, 'typing');

  assert.ok(getTypewriterDelay('pausingFull') > getTypewriterDelay('typing'));
});

test('splitTypedBrand separates SKM lead and PLAY TECH monochrome accent cleanly', () => {
  assert.deepEqual(splitTypedBrand('SKM PLAY TECH', 0, 4), { lead: '', accent: '' });
  assert.deepEqual(splitTypedBrand('SKM PLAY TECH', 4, 4), { lead: 'SKM ', accent: '' });
  assert.deepEqual(splitTypedBrand('SKM PLAY TECH', 8, 4), { lead: 'SKM ', accent: 'PLAY' });
  assert.deepEqual(splitTypedBrand('SKM PLAY TECH', 13, 4), { lead: 'SKM ', accent: 'PLAY TECH' });
});

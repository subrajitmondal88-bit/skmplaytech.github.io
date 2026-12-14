import { LEGAL_ROUTES, MEVVI_LEGAL_CONFIG } from '../../config/mevviLegalConfig';

const C = MEVVI_LEGAL_CONFIG;

export const MEVVI_PRODUCT_OVERVIEW = {
  title: 'Mevvi — Make Friend Online',
  eyebrow: 'Product Overview & Legal Center',
  tagline:
    'A social discovery, friendship, and dating platform designed by SM PLAY TECH to help adults meet new people, make genuine friends, and build meaningful relationships.',
  summaryParagraphs: [
    `${C.appName} is built with a straightforward purpose: giving adults (18+) a calm, respectful, and thoughtfully designed space to discover new people, start real conversations, and form lasting friendships or meaningful relationships.`,
    `Designed for ${C.platforms}, ${C.appName} focuses initially on users in ${C.primaryMarket} with the flexibility to expand internationally. From authentic profiles and interest-based discovery to built-in reporting, blocking, and transparent account deletion tools, every core flow prioritizes clarity and user comfort.`,
  ],
  quickFacts: [
    { label: 'Application Name', value: 'Mevvi (Make Friend Online)' },
    { label: 'Category', value: C.appCategory },
    { label: 'Developer / Brand', value: C.brandName },
    { label: 'Platforms', value: C.platforms },
    { label: 'Target Market', value: 'India (with potential international expansion)' },
    { label: 'Eligibility', value: 'Strictly Adults Aged 18+ Years' },
  ],
  coreFeatures: [
    {
      index: '01',
      title: 'Authentic 18+ Profiles',
      description:
        'Clean personal profiles showcasing real photos, bios, interests, and connection preferences so every conversation starts with genuine context.',
    },
    {
      index: '02',
      title: 'Interest & Preference Discovery',
      description:
        'Browse and discover new people who share your hobbies, communication style, and friendship or relationship goals without noisy clutter.',
    },
    {
      index: '03',
      title: 'Respectful Messaging & Connections',
      description:
        'Connect and exchange messages directly inside Mevvi with simple controls to mute, unmatch, block, or report unwanted interactions anytime.',
    },
    {
      index: '04',
      title: 'Privacy Controls & Clear Data Boundaries',
      description:
        'Clear separation between public profile details and private contact credentials (email, mobile number, and logs), plus straightforward account deletion.',
    },
    {
      index: '05',
      title: 'Community Safety & Moderation',
      description:
        'Zero tolerance for harassment, scams, impersonation, or minor safety violations, supported by clear reporting, investigation, and appeal paths.',
    },
    {
      index: '06',
      title: 'Android App & Web Presence',
      description:
        'Built with modern cross-platform engineering for fast, responsive access across Android smartphones alongside web-accessible legal and account resources.',
    },
  ],
  howItWorks: [
    {
      step: '01',
      title: 'Create an Authentic Account',
      detail:
        'Register using valid adult details (18+), choose your username, and add real profile photos, a short bio, and your interests.',
    },
    {
      step: '02',
      title: 'Set Discovery & Privacy Preferences',
      detail:
        'Choose what interests you want to share on your profile and manage optional device permissions such as location or notifications.',
    },
    {
      step: '03',
      title: 'Discover, Connect & Chat Respectfully',
      detail:
        'Explore profiles, connect with people who share your vibe, and enjoy meaningful conversations inside Mevvi.',
    },
    {
      step: '04',
      title: 'Stay in Full Control',
      detail:
        'Block or report abusive behaviour in seconds, review our policies transparently, or request permanent account deletion anytime.',
    },
  ],
  safetyCommitments: [
    'Adults only (18+): Mevvi is strictly restricted to users aged 18 and older.',
    'Honest privacy boundaries: Your email address, mobile number, and private account logs are never displayed on your public profile.',
    'No exaggerated technical claims: We clearly disclose how messaging, permissions, and moderation work without claiming unverified certifications or encryption.',
    'Independent subscription & account control: Clear guidance for Google Play Billing vs. website purchases, plus both in-app and website account deletion instructions.',
  ],
  legalDirectory: [
    {
      route: LEGAL_ROUTES[0],
      sectionsCount: '16 Sections',
      summary:
        'Explains what personal data Mevvi collects, public vs. private visibility, messaging privacy, permissions, retention, and Indian privacy rights.',
    },
    {
      route: LEGAL_ROUTES[1],
      sectionsCount: '25 Sections',
      summary:
        'Covers eligibility (18+), account registration, acceptable use, offline meeting caution, IP rights, moderation, liability, and India governing law.',
    },
    {
      route: LEGAL_ROUTES[2],
      sectionsCount: '23 Sections',
      summary:
        'Sets clear community rules against harassment, scams, impersonation, and minor-safety violations, plus reporting, blocking, and appeal steps.',
    },
    {
      route: LEGAL_ROUTES[3],
      sectionsCount: '15 Sections',
      summary:
        'Details free vs. paid features, subscription cancellation vs. refund requests, and separate Google Play Billing vs. website billing rules.',
    },
    {
      route: LEGAL_ROUTES[4],
      sectionsCount: '13 Sections',
      summary:
        'Provides the 7-step in-app deletion guide, website deletion request form, data deletion vs. legal retention rules, and subscription reminders.',
    },
  ],
} as const;

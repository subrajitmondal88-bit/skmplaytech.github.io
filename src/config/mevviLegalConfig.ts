export type LegalPageSlug =
  | 'privacy-policy'
  | 'terms-and-conditions'
  | 'community-guidelines'
  | 'refund-and-cancellation'
  | 'account-deletion';

export interface LegalRouteMeta {
  slug: LegalPageSlug;
  path: `/${LegalPageSlug}`;
  navLabel: string;
  shortLabel: string;
  seoTitle: string;
  seoDescription: string;
}

/**
 * EDITABLE LEGAL & BUSINESS CONFIGURATION FOR MEVVI
 * -------------------------------------------------------------------------
 * Replace every bracketed placeholder below with your verified company,
 * contact, grievance, and backend details before publishing publicly.
 * Have a qualified legal professional review all five pages before launch.
 */
export const MEVVI_LEGAL_CONFIG = {
  appName: 'Mevvi',
  appCategory: 'Friendship & Dating',
  brandName: 'SKM PLAY TECH',
  websiteDomain: 'skmplaytech.bond',
  websiteUrl: 'https://skmplaytech.bond',
  platforms: 'Android',
  primaryMarket: 'World',

  // --- BUSINESS & CONTACT DETAILS ---
  legalCompanyName: 'SKM PLAY TECH',
  registeredBusinessAddress: 'Nadia, West Bengal, India - 741257',
  supportEmail: 'smplaytechsoftware@gmail.com',
  privacyContactEmail: 'smplaytechsoftware@gmail.com',
  refundSupportEmail: 'smplaytechsoftware@gmail.com',
  grievanceOfficerName: 'SKM PLAY TECH Support Team',
  grievanceOfficerEmail: 'smplaytechsoftware@gmail.com',
  grievanceOfficerAddress: 'Nadia, West Bengal, India - 741257',
  effectiveDate: 'December 14, 2026',
  lastUpdatedDate: 'December 14, 2026',
  jurisdictionCityState: 'Nadia, West Bengal, India',

  // --- OPERATIONAL DETAILS ---
  dataRetentionPeriod: 'around 30 days after verified deletion request (subject to legal requirements)',
  deletionProcessingTimeline: 'around 30 days',
  moderationResponseTime: 'as soon as reasonably possible',
  grievanceAcknowledgementTime: 'within applicable timelines',
  grievanceResolutionTime: 'within applicable timelines',
  refundReviewTimeline: 'not applicable (completed payments are final and non-refundable)',
  paymentGatewayName: 'Google Play Billing / Authorized Payment Gateway',
  cloudStorageDetails: 'Firebase',
  thirdPartyProcessors: 'Firebase',

  /**
   * Direct email delivery endpoint via FormSubmit AJAX (matches Contact form).
   */
  deletionRequestEndpoint: 'https://formsubmit.co/ajax/smplaytechsoftware@gmail.com',
} as const;

export const MEVVI_HUB_META = {
  path: '/mevvi-legal',
  aliasPaths: ['/mevvi-legal', '/mevvi'] as readonly string[],
  navLabel: 'Mevvi Legal',
  seoTitle: 'Mevvi — Product Overview & Legal Center | SKM PLAY TECH',
  seoDescription:
    'Learn about Mevvi (Make Friend Online) — our friendship and dating platform by SKM PLAY TECH — along with its Privacy Policy, Terms & Conditions, Community Guidelines, Refund Policy, and Account Deletion FAQ.',
} as const;

export const LEGAL_ROUTES: readonly LegalRouteMeta[] = [
  {
    slug: 'privacy-policy',
    path: '/privacy-policy',
    navLabel: 'Privacy Policy',
    shortLabel: 'Privacy',
    seoTitle: 'Privacy Policy — Mevvi Legal',
    seoDescription:
      'Read how Mevvi collects, uses, stores, shares, and protects personal information on our Android application and website.',
  },
  {
    slug: 'terms-and-conditions',
    path: '/terms-and-conditions',
    navLabel: 'Terms & Conditions',
    shortLabel: 'Terms',
    seoTitle: 'Terms & Conditions — Mevvi Legal',
    seoDescription:
      'Review the Terms & Conditions governing your use of the Mevvi friendship and dating application and website.',
  },
  {
    slug: 'community-guidelines',
    path: '/community-guidelines',
    navLabel: 'Content & Community Guidelines',
    shortLabel: 'Guidelines',
    seoTitle: 'Content & Community Guidelines — Mevvi Legal',
    seoDescription:
      'Learn the community safety rules, prohibited behaviours, reporting tools, and moderation process for Mevvi.',
  },
  {
    slug: 'refund-and-cancellation',
    path: '/refund-and-cancellation',
    navLabel: 'Refund & Cancellations',
    shortLabel: 'Refunds',
    seoTitle: 'Refund & Cancellation Policy — Mevvi Legal',
    seoDescription:
      'Understand subscription cancellation, Google Play vs website billing, and refund eligibility rules for Mevvi.',
  },
  {
    slug: 'account-deletion',
    path: '/account-deletion',
    navLabel: 'Account Deletion',
    shortLabel: 'Account Deletion',
    seoTitle: 'Account Deletion FAQ — Mevvi Legal',
    seoDescription:
      'Step-by-step guide and website request interface to permanently delete your Mevvi account and manage your personal data.',
  },
] as const;

export interface LegalSectionBlock {
  id: string;
  number: number;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    title: string;
    body: string;
  };
  steps?: Array<{
    stepNumber: number;
    label: string;
    detail: string;
  }>;
  includeDeletionForm?: boolean;
}

export interface LegalPageDocument {
  meta: LegalRouteMeta;
  title: string;
  introduction: string;
  sections: LegalSectionBlock[];
}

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
  brandName: 'SM PLAY TECH',
  platforms: 'Android Application and Website',
  primaryMarket: 'India',

  // --- EDITABLE BUSINESS & CONTACT PLACEHOLDERS ---
  legalCompanyName: '[LEGAL_COMPANY_NAME]',
  registeredBusinessAddress: '[REGISTERED_BUSINESS_ADDRESS]',
  supportEmail: '[SUPPORT_EMAIL]',
  privacyContactEmail: '[PRIVACY_CONTACT_EMAIL]',
  refundSupportEmail: '[REFUND_SUPPORT_EMAIL]',
  grievanceOfficerName: '[GRIEVANCE_OFFICER_NAME]',
  grievanceOfficerEmail: '[GRIEVANCE_OFFICER_EMAIL]',
  grievanceOfficerAddress: '[GRIEVANCE_OFFICER_ADDRESS]',
  effectiveDate: '[EFFECTIVE_DATE]',
  lastUpdatedDate: '[LAST_UPDATED_DATE]',
  jurisdictionCityState: '[JURISDICTION_CITY_AND_STATE], India',

  // --- EDITABLE OPERATIONAL PLACEHOLDERS (DO NOT INVENT) ---
  dataRetentionPeriod: '[DATA_RETENTION_PERIOD]',
  deletionProcessingTimeline: '[DELETION_PROCESSING_TIMELINE]',
  moderationResponseTime: '[MODERATION_RESPONSE_TIME]',
  grievanceAcknowledgementTime: '[GRIEVANCE_ACKNOWLEDGEMENT_TIME]',
  grievanceResolutionTime: '[GRIEVANCE_RESOLUTION_TIME]',
  refundReviewTimeline: '[REFUND_REVIEW_TIMELINE]',
  paymentGatewayName: '[WEBSITE_PAYMENT_PARTNER_NAME]',
  cloudStorageDetails: '[DATA_STORAGE_PROVIDER_AND_REGION]',

  /**
   * REAL BACKEND ENDPOINT FOR WEBSITE-BASED ACCOUNT DELETION REQUESTS
   * Leave empty ('') until your real backend API endpoint is deployed and verified.
   * When empty, the website form will NEVER simulate or claim a successful deletion.
   */
  deletionRequestEndpoint: '',
} as const;

export const MEVVI_HUB_META = {
  path: '/mevvi-legal',
  aliasPaths: ['/mevvi-legal', '/mevvi'] as readonly string[],
  navLabel: 'Mevvi Legal',
  seoTitle: 'Mevvi — Product Overview & Legal Center | SM PLAY TECH',
  seoDescription:
    'Learn about Mevvi (Make Friend Online) — our friendship and dating platform by SM PLAY TECH — along with its Privacy Policy, Terms & Conditions, Community Guidelines, Refund Policy, and Account Deletion FAQ.',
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

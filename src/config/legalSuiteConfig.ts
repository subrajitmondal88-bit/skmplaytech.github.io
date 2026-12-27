import type { LegalPageSlug, LegalRouteMeta } from './mevviLegalConfig';
import type { ProjectConfig } from './portfolioConfig';

export type AppLegalId = ProjectConfig['id'];

export const LEGAL_POLICY_SLUGS: readonly LegalPageSlug[] = [
  'privacy-policy',
  'terms-and-conditions',
  'community-guidelines',
  'refund-and-cancellation',
  'account-deletion',
] as const;

export const LEGAL_POLICY_LABELS: Record<
  LegalPageSlug,
  { navLabel: string; shortLabel: string; summaryPrefix: string }
> = {
  'privacy-policy': {
    navLabel: 'Privacy Policy',
    shortLabel: 'Privacy',
    summaryPrefix: 'How data is collected, used, stored, and protected for',
  },
  'terms-and-conditions': {
    navLabel: 'Terms & Conditions',
    shortLabel: 'Terms',
    summaryPrefix: 'Terms governing your access to and use of',
  },
  'community-guidelines': {
    navLabel: 'Content & Community Guidelines',
    shortLabel: 'Guidelines',
    summaryPrefix: 'Acceptable use, safety rules, and reporting standards for',
  },
  'refund-and-cancellation': {
    navLabel: 'Refund & Cancellations',
    shortLabel: 'Refunds',
    summaryPrefix: 'Billing, subscription cancellation, and refund rules for',
  },
  'account-deletion': {
    navLabel: 'Account Deletion',
    shortLabel: 'Account Deletion',
    summaryPrefix: 'Steps and web request form to delete your account or data for',
  },
};

export interface ScopedLegalRouteMeta extends LegalRouteMeta {
  /** Overrides LegalRouteMeta.path for app-scoped routes like /epaisa-legal/privacy-policy */
  routePath: string;
}

export const COMPANY_LEGAL_CONFIG = {
  entityName: 'SKM PLAY TECH',
  category: 'Android Software & Digital Products',
  websiteDomain: 'skmplaytech.bond',
  websiteUrl: 'https://skmplaytech.bond',
  platforms: 'Official Website & Company Services',
  registeredBusinessAddress: 'Nadia, West Bengal, India - 741257',
  supportEmail: 'skmplaytech@gmail.com',
  privacyContactEmail: 'skmplaytech@gmail.com',
  refundSupportEmail: 'skmplaytech@gmail.com',
  grievanceOfficerName: 'SKM PLAY TECH Support Team',
  grievanceOfficerEmail: 'skmplaytech@gmail.com',
  effectiveDate: 'December 14, 2026',
  lastUpdatedDate: 'December 14, 2026',
  jurisdictionCityState: 'Nadia, West Bengal, India',
  dataRetentionPeriod: 'around 30 days after verified deletion request (subject to legal requirements)',
  deletionProcessingTimeline: 'around 30 days',
  deletionRequestEndpoint: 'https://formsubmit.co/ajax/skmplaytech@gmail.com',
} as const;

export const COMPANY_LEGAL_ROUTES: readonly LegalRouteMeta[] = [
  {
    slug: 'privacy-policy',
    path: '/privacy-policy',
    navLabel: 'Privacy Policy',
    shortLabel: 'Privacy',
    seoTitle: 'Privacy Policy — SKM PLAY TECH',
    seoDescription:
      'Company-level Privacy Policy explaining how SKM PLAY TECH handles website visitor information, contact inquiries, and general business communications.',
  },
  {
    slug: 'terms-and-conditions',
    path: '/terms-and-conditions',
    navLabel: 'Terms & Conditions',
    shortLabel: 'Terms',
    seoTitle: 'Terms & Conditions — SKM PLAY TECH',
    seoDescription:
      'Company-level Terms & Conditions governing your visit to the official SKM PLAY TECH website and communications with our studio.',
  },
  {
    slug: 'community-guidelines',
    path: '/community-guidelines',
    navLabel: 'Content & Community Guidelines',
    shortLabel: 'Guidelines',
    seoTitle: 'Content & Community Guidelines — SKM PLAY TECH',
    seoDescription:
      'Official conduct, safety, and acceptable communication standards across SKM PLAY TECH websites, support channels, and digital spaces.',
  },
  {
    slug: 'refund-and-cancellation',
    path: '/refund-and-cancellation',
    navLabel: 'Refund & Cancellations',
    shortLabel: 'Refunds',
    seoTitle: 'Refund & Cancellation Policy — SKM PLAY TECH',
    seoDescription:
      'General company-level billing, cancellation, and refund rules for SKM PLAY TECH direct inquiries and studio services.',
  },
  {
    slug: 'account-deletion',
    path: '/account-deletion',
    navLabel: 'Account Deletion',
    shortLabel: 'Account Deletion',
    seoTitle: 'Account & Data Deletion — SKM PLAY TECH',
    seoDescription:
      'How to request permanent deletion of your SKM PLAY TECH website inquiry records or general company communication data.',
  },
] as const;

export interface AppLegalHubConfig {
  appId: AppLegalId;
  appName: string;
  displayTitle: string;
  category: string;
  status: string;
  index: string;
  platforms: string;
  coverImage: string;
  coverAlt: string;
  coverNote: string;
  hubPath: `/${AppLegalId}-legal`;
  aliasPaths: readonly string[];
  howToUsePath: `/how-to-use/${AppLegalId}`;
  relatedBlogPath: string;
  seoTitle: string;
  seoDescription: string;
  usernameLabel: string;
  usernamePlaceholder: string;
  routes: readonly ScopedLegalRouteMeta[];
}

function buildAppRoutes(
  appId: AppLegalId,
  appName: string,
  hubPath: string
): readonly ScopedLegalRouteMeta[] {
  return LEGAL_POLICY_SLUGS.map((slug) => {
    const label = LEGAL_POLICY_LABELS[slug];
    return {
      slug,
      path: `/${slug}` as `/${LegalPageSlug}`,
      routePath: `${hubPath}/${slug}`,
      navLabel: label.navLabel,
      shortLabel: label.shortLabel,
      seoTitle: `${label.navLabel} — ${appName} Legal | SKM PLAY TECH`,
      seoDescription: `${label.summaryPrefix} ${appName} by SKM PLAY TECH. Updated December 14, 2026.`,
    };
  });
}

export const APP_LEGAL_HUBS: Record<AppLegalId, AppLegalHubConfig> = {
  epaisa: {
    appId: 'epaisa',
    appName: 'Epaisa Task App',
    displayTitle: 'Epaisa Task App',
    category: 'Mobile Application',
    status: 'Coming Soon',
    index: '01',
    platforms: 'Android',
    coverImage: '/src/assets/images/project_epaisa_cover_1797103847090.jpg',
    coverAlt: 'Epaisa Task App preview artwork',
    coverNote: 'Preview artwork — live Epaisa Task App screenshots will be updated on launch.',
    hubPath: '/epaisa-legal',
    aliasPaths: ['/epaisa-legal', '/epaisa'],
    howToUsePath: '/how-to-use/epaisa',
    relatedBlogPath: '/blog/epaisa-task-app-guide',
    seoTitle: 'Epaisa Task App — Product Overview & Legal Center | SKM PLAY TECH',
    seoDescription:
      'Product overview and all five official policies for Epaisa Task App: Privacy Policy, Terms & Conditions, Community Guidelines, Refund Policy, and Account Deletion.',
    usernameLabel: 'Username or account ID',
    usernamePlaceholder: 'Your Epaisa Task App username',
    routes: buildAppRoutes('epaisa', 'Epaisa Task App', '/epaisa-legal'),
  },
  mevvi: {
    appId: 'mevvi',
    appName: 'Mevvi',
    displayTitle: 'Mevvi — Make Friend Online',
    category: 'Friendship & Dating',
    status: 'Upcoming',
    index: '02',
    platforms: 'Android',
    coverImage: '/src/assets/images/project_mevvi_cover_1797103848100.jpg',
    coverAlt: 'Mevvi — Make Friend Online product preview artwork',
    coverNote: 'Preview artwork — live Mevvi Android screenshots will be updated on launch.',
    hubPath: '/mevvi-legal',
    aliasPaths: ['/mevvi-legal', '/mevvi'],
    howToUsePath: '/how-to-use/mevvi',
    relatedBlogPath: '/blog/mevvi-make-friend-online-guide',
    seoTitle: 'Mevvi — Product Overview & Legal Center | SKM PLAY TECH',
    seoDescription:
      'Learn about Mevvi (Make Friend Online) — our friendship and dating platform by SKM PLAY TECH — along with its Privacy Policy, Terms & Conditions, Community Guidelines, Refund Policy, and Account Deletion FAQ.',
    usernameLabel: 'Username',
    usernamePlaceholder: 'Your Mevvi username',
    routes: buildAppRoutes('mevvi', 'Mevvi', '/mevvi-legal'),
  },
  stitchbook: {
    appId: 'stitchbook',
    appName: 'StitchBook',
    displayTitle: 'StitchBook',
    category: 'Mobile App Concept',
    status: 'In Development',
    index: '03',
    platforms: 'Android',
    coverImage: '/src/assets/images/project_stitchbook_cover_1797103846738.jpg',
    coverAlt: 'StitchBook preview artwork',
    coverNote: 'Preview artwork — live StitchBook screenshots will be updated on launch.',
    hubPath: '/stitchbook-legal',
    aliasPaths: ['/stitchbook-legal', '/stitchbook'],
    howToUsePath: '/how-to-use/stitchbook',
    relatedBlogPath: '/blog/stitchbook-tailoring-shop-app',
    seoTitle: 'StitchBook — Product Overview & Legal Center | SKM PLAY TECH',
    seoDescription:
      'Product overview and all five official policies for StitchBook: Privacy Policy, Terms & Conditions, Community Guidelines, Refund Policy, and Account Deletion.',
    usernameLabel: 'Shop or account name',
    usernamePlaceholder: 'Your StitchBook shop name',
    routes: buildAppRoutes('stitchbook', 'StitchBook', '/stitchbook-legal'),
  },
  qrstudio: {
    appId: 'qrstudio',
    appName: 'QRStudio',
    displayTitle: 'QRStudio',
    category: 'Mobile App',
    status: 'In Development',
    index: '04',
    platforms: 'Android',
    coverImage: '/src/assets/images/project_qrstudio_cover_1797103849038.jpg',
    coverAlt: 'QRStudio preview artwork',
    coverNote: 'Preview artwork — live QRStudio screenshots will be updated on launch.',
    hubPath: '/qrstudio-legal',
    aliasPaths: ['/qrstudio-legal', '/qrstudio'],
    howToUsePath: '/how-to-use/qrstudio',
    relatedBlogPath: '/blog/qrstudio-android-qr-code-app',
    seoTitle: 'QRStudio — Product Overview & Legal Center | SKM PLAY TECH',
    seoDescription:
      'Product overview and all five official policies for QRStudio: Privacy Policy, Terms & Conditions, Community Guidelines, Refund Policy, and Account Deletion.',
    usernameLabel: 'Name or account ID',
    usernamePlaceholder: 'Your QRStudio name or device label',
    routes: buildAppRoutes('qrstudio', 'QRStudio', '/qrstudio-legal'),
  },
  parentstat: {
    appId: 'parentstat',
    appName: 'ParentStat',
    displayTitle: 'ParentStat',
    category: 'Native Android App',
    status: 'In Development',
    index: '05',
    platforms: 'Android (Parent & Child Phones)',
    coverImage: '/src/assets/images/project_parentstat_cover_1798206420005.jpg',
    coverAlt: 'ParentStat native Android app preview artwork',
    coverNote: 'Preview artwork — live ParentStat screenshots will be updated soon.',
    hubPath: '/parentstat-legal',
    aliasPaths: ['/parentstat-legal', '/parentstat'],
    howToUsePath: '/how-to-use/parentstat',
    relatedBlogPath: '/blog/parentstat-android-parental-monitoring-app',
    seoTitle: 'ParentStat — Product Overview & Legal Center | SKM PLAY TECH',
    seoDescription:
      'Product overview and all five official policies for ParentStat: Privacy Policy, Terms & Conditions, Community Guidelines, Refund Policy, and Account Deletion.',
    usernameLabel: 'Account name or Device ID',
    usernamePlaceholder: 'Your ParentStat profile name or Device ID',
    routes: buildAppRoutes('parentstat', 'ParentStat', '/parentstat-legal'),
  },
};

export const APP_LEGAL_HUB_LIST: readonly AppLegalHubConfig[] = [
  APP_LEGAL_HUBS.epaisa,
  APP_LEGAL_HUBS.mevvi,
  APP_LEGAL_HUBS.stitchbook,
  APP_LEGAL_HUBS.qrstudio,
  APP_LEGAL_HUBS.parentstat,
] as const;

export function getAppLegalRoute(
  appId: AppLegalId,
  slug: LegalPageSlug
): ScopedLegalRouteMeta | undefined {
  return APP_LEGAL_HUBS[appId].routes.find((r) => r.slug === slug);
}

export function getAdjacentScopedLegalRoutes(
  routes: readonly LegalRouteMeta[],
  slug: LegalPageSlug
): { previous: LegalRouteMeta | null; next: LegalRouteMeta | null } {
  const index = routes.findIndex((r) => r.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index > 0 ? routes[index - 1] : null,
    next: index < routes.length - 1 ? routes[index + 1] : null,
  };
}

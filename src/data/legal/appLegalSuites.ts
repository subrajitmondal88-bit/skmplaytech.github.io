import {
  APP_LEGAL_HUBS,
  COMPANY_LEGAL_CONFIG,
  type AppLegalId,
} from '../../config/legalSuiteConfig';
import type { LegalPageDocument, LegalPageSlug } from '../../config/mevviLegalConfig';
import { MEVVI_LEGAL_DOCUMENTS } from './index';
import { MEVVI_PRODUCT_OVERVIEW } from './mevviOverview';

export interface AppOverviewData {
  eyebrow: string;
  title: string;
  tagline: string;
  summaryParagraphs: string[];
  quickFacts: Array<{ label: string; value: string }>;
  coreFeatures: Array<{ index: string; title: string; description: string }>;
  howItWorks: Array<{ step: string | number; title: string; detail: string }>;
  safetyCommitments: string[];
  legalDirectory: Array<{
    slug: LegalPageSlug;
    navLabel: string;
    path: string;
    sectionsCount: string;
    summary: string;
  }>;
}

const BRAND = COMPANY_LEGAL_CONFIG.entityName;
const EMAIL = COMPANY_LEGAL_CONFIG.supportEmail;
const ADDRESS = COMPANY_LEGAL_CONFIG.registeredBusinessAddress;
const DATE = COMPANY_LEGAL_CONFIG.lastUpdatedDate;
const JURISDICTION = COMPANY_LEGAL_CONFIG.jurisdictionCityState;
const RETENTION = COMPANY_LEGAL_CONFIG.deletionProcessingTimeline;

function routeMeta(appId: AppLegalId, slug: LegalPageSlug) {
  return APP_LEGAL_HUBS[appId].routes.find((r) => r.slug === slug)!;
}

function buildDirectory(
  appId: AppLegalId,
  docs: Record<LegalPageSlug, LegalPageDocument>,
  summaries: Record<LegalPageSlug, string>
): AppOverviewData['legalDirectory'] {
  return APP_LEGAL_HUBS[appId].routes.map((route) => ({
    slug: route.slug,
    navLabel: route.navLabel,
    path: route.routePath,
    sectionsCount: `${docs[route.slug].sections.length} sections`,
    summary: summaries[route.slug],
  }));
}

/**
 * Rewrites internal bare legal links (e.g. /refund-and-cancellation) inside
 * Mevvi's preserved legal documents so they link to /mevvi-legal/<slug>.
 */
function scopeMevviDocumentLinks(doc: LegalPageDocument): LegalPageDocument {
  const rewrite = (text: string) =>
    text.replace(
      /(^|[\s(])(\/(?:privacy-policy|terms-and-conditions|community-guidelines|refund-and-cancellation|account-deletion))(?=[\s).,;:]|$)/g,
      '$1/mevvi-legal$2'
    );
  return {
    ...doc,
    meta: routeMeta('mevvi', doc.meta.slug),
    introduction: rewrite(doc.introduction),
    sections: doc.sections.map((section) => ({
      ...section,
      paragraphs: section.paragraphs.map(rewrite),
      bullets: section.bullets?.map(rewrite),
      callout: section.callout
        ? { ...section.callout, body: rewrite(section.callout.body) }
        : undefined,
    })),
  };
}

const MEVVI_SCOPED_DOCS: Record<LegalPageSlug, LegalPageDocument> = {
  'privacy-policy': scopeMevviDocumentLinks(MEVVI_LEGAL_DOCUMENTS['privacy-policy']),
  'terms-and-conditions': scopeMevviDocumentLinks(MEVVI_LEGAL_DOCUMENTS['terms-and-conditions']),
  'community-guidelines': scopeMevviDocumentLinks(MEVVI_LEGAL_DOCUMENTS['community-guidelines']),
  'refund-and-cancellation': scopeMevviDocumentLinks(MEVVI_LEGAL_DOCUMENTS['refund-and-cancellation']),
  'account-deletion': scopeMevviDocumentLinks(MEVVI_LEGAL_DOCUMENTS['account-deletion']),
};

const MEVVI_OVERVIEW: AppOverviewData = {
  eyebrow: MEVVI_PRODUCT_OVERVIEW.eyebrow,
  title: MEVVI_PRODUCT_OVERVIEW.title,
  tagline: MEVVI_PRODUCT_OVERVIEW.tagline,
  summaryParagraphs: [...MEVVI_PRODUCT_OVERVIEW.summaryParagraphs],
  quickFacts: [...MEVVI_PRODUCT_OVERVIEW.quickFacts],
  coreFeatures: [...MEVVI_PRODUCT_OVERVIEW.coreFeatures],
  howItWorks: [...MEVVI_PRODUCT_OVERVIEW.howItWorks],
  safetyCommitments: [...MEVVI_PRODUCT_OVERVIEW.safetyCommitments],
  legalDirectory: MEVVI_PRODUCT_OVERVIEW.legalDirectory.map((entry) => ({
    slug: entry.route.slug,
    navLabel: entry.route.navLabel,
    path: `/mevvi-legal/${entry.route.slug}`,
    sectionsCount: entry.sectionsCount,
    summary: entry.summary,
  })),
};

// ---------------------------------------------------------------------------
// 1. EPAISA TASK APP
// ---------------------------------------------------------------------------
const EPAISA_DOCS: Record<LegalPageSlug, LegalPageDocument> = {
  'privacy-policy': {
    meta: routeMeta('epaisa', 'privacy-policy'),
    title: 'Privacy Policy',
    introduction: `This Privacy Policy explains how ${BRAND} collects, uses, stores, and protects personal information in the Epaisa Task App (Android). Epaisa Task App is currently Coming Soon; this policy describes our planned privacy standards and user controls before public release.`,
    sections: [
      {
        id: 'scope-and-overview',
        number: 1,
        title: 'Scope & App Overview',
        paragraphs: [
          `Epaisa Task App is a daily task and coin-wallet Android application built by ${BRAND} (${ADDRESS}). It helps users complete structured daily activities, view coin balances, and review referral progress in one organized interface.`,
          `This policy is prepared with consideration of India's Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023 (to the extent notified and in force).`,
        ],
      },
      {
        id: 'data-we-collect',
        number: 2,
        title: 'Information We May Collect',
        paragraphs: [`To operate task verification, coin wallets, and referral tracking safely, Epaisa Task App may process:`],
        bullets: [
          'Account identifiers: Display name, username, email address, and mobile number (if used for login or verification).',
          'Activity & wallet records: Completed daily task history, coin earnings, referral code usage, and reward redemption history.',
          'Device & security logs: Android version, app version, device model, crash diagnostics, and anti-fraud integrity signals.',
          'Support messages: Emails or feedback you send voluntarily to our support team.',
        ],
      },
      {
        id: 'how-we-use-data',
        number: 3,
        title: 'How We Use Information',
        paragraphs: [`We process Epaisa Task App data strictly to provide and protect the app experience:`],
        bullets: [
          'Creating and securing user accounts and keeping coin balances accurate.',
          'Verifying legitimate task completion and referral milestones while preventing duplicate accounts or automated abuse.',
          'Delivering customer support, responding to grievances, and fixing technical issues.',
          'Complying with applicable legal, accounting, and regulatory requirements.',
        ],
      },
      {
        id: 'storage-and-security',
        number: 4,
        title: 'Storage, Third-Party Infrastructure & Security',
        paragraphs: [
          `Epaisa Task App uses Firebase cloud infrastructure to store account records, task completion history, and wallet metadata with transport-level encryption and access controls.`,
          `We do not sell user personal data. Third-party service providers may assist strictly with hosting, authentication, or crash diagnostics under confidentiality duties.`,
        ],
      },
      {
        id: 'retention-and-deletion',
        number: 5,
        title: 'Data Retention & User Rights',
        paragraphs: [
          `You may request access, correction, or permanent deletion of your Epaisa Task App account and eligible data anytime via /epaisa-legal/account-deletion or by emailing ${EMAIL}.`,
          `Verified deletion requests are completed within ${RETENTION}, excluding limited anti-fraud or tax records required to be retained by law.`,
        ],
      },
      {
        id: 'children-and-updates',
        number: 6,
        title: "Children's Privacy & Updates",
        paragraphs: [
          `Epaisa Task App is intended for general adult users who are permitted to hold mobile app accounts under applicable law. Updates will be reflected by revising the Last Updated date (${DATE}).`,
        ],
      },
    ],
  },
  'terms-and-conditions': {
    meta: routeMeta('epaisa', 'terms-and-conditions'),
    title: 'Terms & Conditions',
    introduction: `These Terms & Conditions govern your access to and use of Epaisa Task App once released by ${BRAND}.`,
    sections: [
      {
        id: 'acceptance',
        number: 1,
        title: 'Acceptance & Current Status',
        paragraphs: [
          `Epaisa Task App is currently marked Coming Soon. Public download links are not yet published. By accessing or using the app once live, you agree to these Terms alongside /epaisa-legal/privacy-policy, /epaisa-legal/community-guidelines, /epaisa-legal/refund-and-cancellation, and /epaisa-legal/account-deletion.`,
        ],
      },
      {
        id: 'account-rules',
        number: 2,
        title: 'Single Genuine Account Rule',
        paragraphs: [
          `Users must provide accurate information and maintain only genuinely authorized accounts. Creating fake accounts, using bots, emulators, VPN manipulation, or self-referral loops to inflate coin balances is strictly prohibited.`,
        ],
      },
      {
        id: 'tasks-coins-referrals',
        number: 3,
        title: 'Tasks, Coin Wallet & Referrals',
        paragraphs: [
          `In-app coins and task progress are subject to server-side verification to ensure fairness. ${BRAND} reserves the right to adjust, withhold, or cancel suspicious or fraudulent entries discovered during verification.`,
        ],
      },
      {
        id: 'availability-and-liability',
        number: 4,
        title: 'Service Availability & Liability',
        paragraphs: [
          `Features, daily tasks, and layouts may evolve over time. To the extent permitted by law, Epaisa Task App is provided "as is" and ${BRAND} is not liable for indirect losses, temporary downtime, or third-party connectivity failures.`,
        ],
      },
      {
        id: 'governing-law',
        number: 5,
        title: 'Governing Law & Contact',
        paragraphs: [
          `These terms are governed by the laws of India, with courts in ${JURISDICTION} holding exclusive jurisdiction. Contact: ${EMAIL}.`,
        ],
      },
    ],
  },
  'community-guidelines': {
    meta: routeMeta('epaisa', 'community-guidelines'),
    title: 'Content & Community Guidelines',
    introduction: `Fair play keeps Epaisa Task App trustworthy for everyone. Follow these rules when completing daily activities, inviting referrals, or contacting support.`,
    sections: [
      {
        id: 'fair-participation',
        number: 1,
        title: 'Fair Participation & Genuine Referrals',
        paragraphs: [
          `Share referral codes honestly without misleading claims or spam. Complete daily activities genuinely as a real user.`,
        ],
      },
      {
        id: 'prohibited-abuse',
        number: 2,
        title: 'Prohibited Activity',
        paragraphs: [`The following actions lead to immediate restriction or permanent suspension:`],
        bullets: [
          'Using automated clickers, scripts, bots, modified APKs, or multi-account cloning tools.',
          'Spamming referral links into unrelated groups or misrepresenting Epaisa Task App as guaranteed income.',
          'Harassing support staff or submitting falsified screenshots or verification claims.',
          'Attempting to tamper with Firebase rules, API requests, or wallet counters.',
        ],
      },
      {
        id: 'enforcement',
        number: 3,
        title: 'Review, Enforcement & Reporting',
        paragraphs: [
          `Accounts flagged for suspicious patterns may be paused for manual verification. Report fraud, fake apps, or impersonation links to ${EMAIL}.`,
        ],
      },
    ],
  },
  'refund-and-cancellation': {
    meta: routeMeta('epaisa', 'refund-and-cancellation'),
    title: 'Refund & Cancellations',
    introduction: `This policy explains billing, cancellation, and refund rules for Epaisa Task App by ${BRAND}.`,
    sections: [
      {
        id: 'free-access',
        number: 1,
        title: 'Core App Usage & Optional Paid Services',
        paragraphs: [
          `Epaisa Task App is planned to let users participate in standard daily tasks without mandatory upfront charges. If optional paid features or upgrades are introduced later, exact prices and terms will be shown clearly before confirmation.`,
        ],
      },
      {
        id: 'cancellations-and-refunds',
        number: 2,
        title: 'Strict No-Refund & No-Cancellation Policy',
        paragraphs: [
          `Once a payment is completed on Epaisa Task App, it will NOT be refunded. All completed payments for any optional digital items, upgrades, or paid plans are strictly final, non-refundable, and cannot be cancelled after payment.`,
          `Please review all pricing and plan details carefully before confirming any payment. For any future auto-renewing subscriptions billed through Google Play Billing, you may disable upcoming renewals before the next billing cycle in Google Play Store, as uninstalling the app does not automatically stop future renewals. Any payment already completed will not be refunded.`,
        ],
        callout: {
          title: 'All Payments Are Final & Non-Refundable',
          body: 'Once a payment is made on Epaisa Task App, it will not be refunded or cancelled.',
        },
      },
      {
        id: 'support-contact',
        number: 3,
        title: 'Billing Support',
        paragraphs: [
          `For billing questions or technical payment-verification inquiries once the app launches, email ${EMAIL} with your transaction ID and registered account email.`,
        ],
      },
    ],
  },
  'account-deletion': {
    meta: routeMeta('epaisa', 'account-deletion'),
    title: 'Account Deletion',
    introduction: `You can permanently delete your Epaisa Task App account and eligible personal data once the app is live, either inside the app or through the web request form below.`,
    sections: [
      {
        id: 'in-app-steps',
        number: 1,
        title: 'Planned In-App Account Deletion Steps',
        paragraphs: [`Follow these steps inside Epaisa Task App once published:`],
        steps: [
          { stepNumber: 1, label: 'Open Epaisa Task App', detail: 'Sign in to the account you wish to delete.' },
          { stepNumber: 2, label: 'Open Profile or Settings', detail: 'Navigate to the account management menu.' },
          { stepNumber: 3, label: 'Choose Delete Account', detail: 'Review what task history and wallet records will be erased.' },
          { stepNumber: 4, label: 'Verify & Confirm', detail: 'Complete identity verification and confirm permanent deletion.' },
        ],
      },
      {
        id: 'website-deletion-form',
        number: 2,
        title: 'Website-Based Deletion Request',
        paragraphs: [
          `Submit the form below to send an Epaisa Task App account deletion request directly to ${EMAIL}. Verified requests are processed within ${RETENTION}.`,
        ],
        includeDeletionForm: true,
      },
      {
        id: 'what-happens-after',
        number: 3,
        title: 'What Is Deleted & What May Be Retained',
        paragraphs: [`Once deleted, your profile and access are permanently removed, and any unused in-app coin balances may be forfeited.`],
        bullets: [
          'Deleted: Account profile, login identifiers, task history, and non-required personal preferences.',
          'Retained only if legally required: Anti-fraud abuse flags, tax/accounting records, or lawful preservation orders.',
        ],
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// 2. STITCHBOOK
// ---------------------------------------------------------------------------
const STITCHBOOK_DOCS: Record<LegalPageSlug, LegalPageDocument> = {
  'privacy-policy': {
    meta: routeMeta('stitchbook', 'privacy-policy'),
    title: 'Privacy Policy',
    introduction: `This Privacy Policy explains how ${BRAND} handles shop records, customer measurement data, and account details in StitchBook (Android), our digital tailoring notebook app currently in development.`,
    sections: [
      {
        id: 'scope',
        number: 1,
        title: 'Scope & App Purpose',
        paragraphs: [
          `StitchBook helps tailors, boutiques, and independent garment shops organize customer profiles, shirt/pant/blouse/kurta measurements, order delivery calendars, and advance/balance billing digitally on Android.`,
        ],
      },
      {
        id: 'data-collected',
        number: 2,
        title: 'Data Stored in StitchBook',
        paragraphs: [`Depending on enabled features and future cloud backup options, StitchBook may handle:`],
        bullets: [
          'Shop owner account details: Name, shop name, phone number, and email (when signed in for cloud backup).',
          'Customer records entered by the shop: Customer names, contact numbers, garment measurements, notes, delivery dates, and advance/balance payment status.',
          'Diagnostic logs: App version, crash reports, and device compatibility data.',
        ],
      },
      {
        id: 'data-ownership',
        number: 3,
        title: 'Shop & Customer Data Responsibility',
        paragraphs: [
          `Customer measurement entries belong to the respective tailoring shop. Shops must enter customer contact details only with the customer's awareness and use them strictly for tailoring order fulfillment and delivery updates.`,
          `${BRAND} never sells customer lists or tailoring order records to third parties.`,
        ],
      },
      {
        id: 'security-and-rights',
        number: 4,
        title: 'Security, Retention & Deletion',
        paragraphs: [
          `Where cloud sync is enabled, data is protected using Firebase infrastructure with authenticated account access controls. You may request account or shop-record deletion anytime at /stitchbook-legal/account-deletion or via ${EMAIL}. Verified requests are fulfilled within ${RETENTION}.`,
        ],
      },
    ],
  },
  'terms-and-conditions': {
    meta: routeMeta('stitchbook', 'terms-and-conditions'),
    title: 'Terms & Conditions',
    introduction: `These Terms & Conditions govern the use of StitchBook by ${BRAND}, currently in active development.`,
    sections: [
      {
        id: 'use-of-app',
        number: 1,
        title: 'License & Business Use',
        paragraphs: [
          `StitchBook grants tailoring shops a limited license to record orders, measurements, and payment tracking for legitimate business operations. These Terms work alongside /stitchbook-legal/privacy-policy, /stitchbook-legal/community-guidelines, /stitchbook-legal/refund-and-cancellation, and /stitchbook-legal/account-deletion.`,
        ],
      },
      {
        id: 'record-accuracy',
        number: 2,
        title: 'Accuracy of Measurements & Billing Records',
        paragraphs: [
          `StitchBook is a record-keeping aid. Shops remain responsible for verifying measurements, delivery promises, tax compliance (such as GST where applicable), and customer balances before finalizing orders.`,
        ],
      },
      {
        id: 'backup-and-liability',
        number: 3,
        title: 'Backups & Limitation of Liability',
        paragraphs: [
          `While in development, features and export options may evolve. To the extent permitted by law, ${BRAND} is not liable for indirect business losses, missed delivery dates, or disputes between a shop and its end customers.`,
        ],
      },
      {
        id: 'law-and-contact',
        number: 4,
        title: 'Governing Law & Contact',
        paragraphs: [`Governed by the laws of India with jurisdiction in ${JURISDICTION}. Support: ${EMAIL}.`],
      },
    ],
  },
  'community-guidelines': {
    meta: routeMeta('stitchbook', 'community-guidelines'),
    title: 'Content & Community Guidelines',
    introduction: `Keep StitchBook respectful, lawful, and safe for your tailoring staff and customers.`,
    sections: [
      {
        id: 'lawful-records',
        number: 1,
        title: 'Lawful Business Records',
        paragraphs: [`Store only accurate tailoring measurements, garment notes, and legitimate contact details needed to fulfill customer orders.`],
      },
      {
        id: 'prohibited-use',
        number: 2,
        title: 'Prohibited Conduct',
        paragraphs: [`You must not use StitchBook to:`],
        bullets: [
          'Store unlawful, harmful, abusive, or non-consensual sensitive data about customers.',
          'Upload unauthorized images or violate customer privacy outside legitimate tailoring work.',
          'Spam customer phone numbers with unrelated promotions or deceptive messages.',
          'Reverse-engineer or disrupt StitchBook services or backup infrastructure.',
        ],
      },
      {
        id: 'reporting',
        number: 3,
        title: 'Reporting Issues',
        paragraphs: [`Report misuse or technical abuse anytime to ${EMAIL}.`],
      },
    ],
  },
  'refund-and-cancellation': {
    meta: routeMeta('stitchbook', 'refund-and-cancellation'),
    title: 'Refund & Cancellations',
    introduction: `Billing, cancellation, and refund rules for StitchBook by ${BRAND}.`,
    sections: [
      {
        id: 'billing-scope',
        number: 1,
        title: 'Subscriptions & Paid Plans',
        paragraphs: [
          `Core StitchBook capabilities are being planned with clean, affordable access. If paid backup or pro shop plans are offered upon launch, pricing and renewal cycles will be displayed clearly prior to purchase.`,
        ],
      },
      {
        id: 'store-cancellations',
        number: 2,
        title: 'Strict No-Refund & Cancellation Terms',
        paragraphs: [
          `Once a payment is completed on StitchBook, it will NOT be refunded. All completed payments for plans, backups, or paid features are strictly final, non-refundable, and cannot be cancelled after payment.`,
          `Please check plan pricing and billing details carefully before paying. Any future Android subscriptions billed through Google Play Billing must have auto-renewal disabled in Google Play Store → Payments & subscriptions before the next billing date to avoid future charges; payments already made will not be refunded.`,
        ],
        callout: {
          title: 'All Payments Are Final & Non-Refundable',
          body: 'Once a payment is made on StitchBook, it will not be refunded or cancelled.',
        },
      },
      {
        id: 'contact',
        number: 3,
        title: 'Billing Contact',
        paragraphs: [`Email ${EMAIL} with your receipt or invoice reference for any payment inquiry.`],
      },
    ],
  },
  'account-deletion': {
    meta: routeMeta('stitchbook', 'account-deletion'),
    title: 'Account Deletion',
    introduction: `Delete your StitchBook shop account and associated cloud records whenever you choose.`,
    sections: [
      {
        id: 'steps',
        number: 1,
        title: 'How to Delete Your StitchBook Account',
        paragraphs: [`Once live with cloud accounts, follow these steps:`],
        steps: [
          { stepNumber: 1, label: 'Open StitchBook', detail: 'Sign in with your shop account credentials.' },
          { stepNumber: 2, label: 'Export important customer records', detail: 'Save any measurement or balance sheets you need for your shop.' },
          { stepNumber: 3, label: 'Open Settings → Account → Delete Account', detail: 'Review the deletion confirmation summary.' },
          { stepNumber: 4, label: 'Confirm deletion', detail: 'Verify your identity to permanently erase your cloud account.' },
        ],
      },
      {
        id: 'web-form',
        number: 2,
        title: 'Website-Based Deletion Request',
        paragraphs: [`Use the form below to submit a deletion request directly to ${EMAIL}. Verified requests are completed within ${RETENTION}.`],
        includeDeletionForm: true,
      },
      {
        id: 'retention',
        number: 3,
        title: 'Data Removed & Legal Exceptions',
        paragraphs: [`Shop profile data, saved measurements, and order records linked to the deleted cloud account are permanently removed within ${RETENTION}, except invoices/tax records required by Indian law.`],
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// 3. QRSTUDIO
// ---------------------------------------------------------------------------
const QRSTUDIO_DOCS: Record<LegalPageSlug, LegalPageDocument> = {
  'privacy-policy': {
    meta: routeMeta('qrstudio', 'privacy-policy'),
    title: 'Privacy Policy',
    introduction: `This Privacy Policy describes how ${BRAND} handles device permissions, generated QR codes, and camera scanning inside QRStudio (Android).`,
    sections: [
      {
        id: 'overview',
        number: 1,
        title: 'Privacy-First Utility Design',
        paragraphs: [
          `QRStudio lets users generate clean QR codes (for links, text, contacts, Wi-Fi, and business cards), customize styling, export high-resolution images to the device gallery, and scan QR codes using the built-in camera scanner.`,
        ],
      },
      {
        id: 'permissions-and-data',
        number: 2,
        title: 'Permissions & Data Handled',
        paragraphs: [`QRStudio requests only permissions directly needed for the feature you use:`],
        bullets: [
          'Camera permission: Used strictly while scanning QR codes live. Camera frames are processed to decode QR content and are not uploaded as video recordings.',
          'Storage / Photos permission (when exporting): Used only when you save a generated QR image to your gallery.',
          'Generated QR content: Text, URLs, or contact fields you type remain focused on generating your QR code cleanly without selling user data.',
          'Optional diagnostics: Basic Android version and crash reports to improve app stability.',
        ],
      },
      {
        id: 'external-links',
        number: 3,
        title: 'Scanned External URLs',
        paragraphs: [
          `QR codes created by third parties may point to external websites. Always preview decoded links before opening them, as ${BRAND} does not control external destinations.`,
        ],
      },
      {
        id: 'rights-and-contact',
        number: 4,
        title: 'Your Privacy Controls & Contact',
        paragraphs: [
          `You can revoke Camera or Photos permissions anytime in Android Settings. For privacy questions or data deletion requests, visit /qrstudio-legal/account-deletion or email ${EMAIL}.`,
        ],
      },
    ],
  },
  'terms-and-conditions': {
    meta: routeMeta('qrstudio', 'terms-and-conditions'),
    title: 'Terms & Conditions',
    introduction: `These Terms & Conditions apply to your use of QRStudio by ${BRAND}.`,
    sections: [
      {
        id: 'scope',
        number: 1,
        title: 'Acceptance of Terms',
        paragraphs: [
          `By using QRStudio, you agree to these Terms alongside /qrstudio-legal/privacy-policy, /qrstudio-legal/community-guidelines, /qrstudio-legal/refund-and-cancellation, and /qrstudio-legal/account-deletion.`,
        ],
      },
      {
        id: 'user-content',
        number: 2,
        title: 'Responsibility for Generated QR Codes',
        paragraphs: [
          `You are solely responsible for the text, URLs, payment links, or contact data encoded into QR codes you create and share. Do not encode phishing sites, malware links, or misleading payment details.`,
        ],
      },
      {
        id: 'scan-verification',
        number: 3,
        title: 'Testing & Safe Scanning',
        paragraphs: [
          `Always test printed or customized QR codes across multiple devices before mass printing. To the fullest extent permitted by law, ${BRAND} is not responsible for printing costs or third-party links opened after scanning.`,
        ],
      },
      {
        id: 'governing-law',
        number: 4,
        title: 'Governing Law & Contact',
        paragraphs: [`Governed by the laws of India, courts of ${JURISDICTION}. Support: ${EMAIL}.`],
      },
    ],
  },
  'community-guidelines': {
    meta: routeMeta('qrstudio', 'community-guidelines'),
    title: 'Content & Community Guidelines',
    introduction: `Use QRStudio responsibly to create safe, scannable, and trustworthy QR codes.`,
    sections: [
      {
        id: 'safe-qr-rules',
        number: 1,
        title: 'Prohibited QR Content',
        paragraphs: [`You must not use QRStudio to generate or distribute:`],
        bullets: [
          'Phishing websites, credential-harvesting forms, or malware download links.',
          'Fraudulent payment QR overlays or deceptive financial scams.',
          'Illegal, harassing, defamatory, or sexually explicit content.',
          'Copyright-infringing branding marks without permission.',
        ],
      },
      {
        id: 'reporting',
        number: 2,
        title: 'Reporting Misuse',
        paragraphs: [`If you encounter fraudulent activity referencing QRStudio or ${BRAND}, notify ${EMAIL}.`],
      },
    ],
  },
  'refund-and-cancellation': {
    meta: routeMeta('qrstudio', 'refund-and-cancellation'),
    title: 'Refund & Cancellations',
    introduction: `Payment, cancellation, and refund rules for QRStudio by ${BRAND}.`,
    sections: [
      {
        id: 'free-and-optional',
        number: 1,
        title: 'Free Core Tools & Optional Upgrades',
        paragraphs: [
          `Core QR creation and scanning are designed to remain lightweight and accessible. Any optional paid export packs or ad-free upgrades introduced later will clearly show pricing prior to checkout.`,
        ],
      },
      {
        id: 'refund-rules',
        number: 2,
        title: 'Strict No-Refund & Google Play Billing Terms',
        paragraphs: [
          `Once a payment is completed on QRStudio, it will NOT be refunded. All completed digital purchases, export packs, or upgrades are strictly final, non-refundable, and cannot be cancelled after payment.`,
          `Please verify all plan and price details before confirming checkout. For any future auto-renewing subscriptions processed via Google Play Billing, you may turn off future renewals in Google Play Store → Payments & subscriptions before the next billing cycle, but any payment already completed will not be refunded.`,
        ],
        callout: {
          title: 'All Payments Are Final & Non-Refundable',
          body: 'Once a payment is made on QRStudio, it will not be refunded or cancelled.',
        },
      },
      {
        id: 'contact',
        number: 3,
        title: 'Billing Support',
        paragraphs: [`Email ${EMAIL} with your Google Play order ID for billing inquiries.`],
      },
    ],
  },
  'account-deletion': {
    meta: routeMeta('qrstudio', 'account-deletion'),
    title: 'Account Deletion',
    introduction: `How to remove local QRStudio data or submit a deletion request if optional cloud accounts are enabled.`,
    sections: [
      {
        id: 'local-data',
        number: 1,
        title: 'Removing Local App Data',
        paragraphs: [
          `QRStudio saves generated designs and preferences locally on your Android device when used without an account. Clearing app storage in Android Settings or uninstalling QRStudio immediately removes local app data (exported gallery images remain in your Photos until you delete them).`,
        ],
        steps: [
          { stepNumber: 1, label: 'Open Android Settings → Apps → QRStudio', detail: 'Locate QRStudio in your installed app list.' },
          { stepNumber: 2, label: 'Tap Storage & cache → Clear storage', detail: 'Deletes locally saved QR history and styling preferences.' },
          { stepNumber: 3, label: 'Delete exported images if needed', detail: 'Remove any previously saved QR PNG files from your device gallery.' },
        ],
      },
      {
        id: 'web-form',
        number: 2,
        title: 'Website-Based Deletion Request',
        paragraphs: [`If you contacted us or used an optional account feature, request full record removal using the form below (${EMAIL}).`],
        includeDeletionForm: true,
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// 4. PARENTSTAT (Transparent 2-Phone Parental Monitoring Android App)
// ---------------------------------------------------------------------------
const PARENTSTAT_DOCS: Record<LegalPageSlug, LegalPageDocument> = {
  'privacy-policy': {
    meta: routeMeta('parentstat', 'privacy-policy'),
    title: 'Privacy Policy',
    introduction: `This Privacy Policy explains how ${BRAND} collects, processes, stores, and secures data in ParentStat — our transparent, two-phone native Android parental monitoring app built with Kotlin, Jetpack Compose, Firebase Auth (Google Sign-In via Jetpack Credential Manager), and Cloud Firestore.`,
    sections: [
      {
        id: 'transparent-architecture',
        number: 1,
        title: 'Transparent Two-Phone Purpose & Consent',
        paragraphs: [
          `ParentStat is explicitly designed for lawful parent/guardian monitoring of their own child's Android phone — never covert surveillance. Both the Parent phone and the Child phone must be explicitly paired via QR code or pairing code after authenticated Google Sign-In.`,
          `While monitoring runs on the Child phone, ParentStat always displays a persistent foreground notification reading "Protected by ParentStat — Sharing WhatsApp activity status with parent", and all 5 selectable shield app icons keep the app name as "ParentStat".`,
        ],
      },
      {
        id: 'information-collected',
        number: 2,
        title: 'Information ParentStat Collects',
        paragraphs: [`To synchronize real-time monitoring between the explicitly paired Parent and Child devices, ParentStat processes:`],
        bullets: [
          'Authentication data: Google Sign-In identity (via Jetpack Credential Manager) and Firebase UID. Anonymous login is strictly disabled.',
          'Child profiles created by the parent: Profile display name, optional phone number with country code (or contact picked via Android Contacts picker), accent color, target app preference (WhatsApp / WhatsApp Business / Both), daily usage limit, and bedtime schedule.',
          'Pairing metadata: Unique pairing codes, QR claim timestamps, paired device IDs, and automatic reconnect state updated atomically via Firestore WriteBatch.',
          'Foreground app activity status (NOT message contents): Open/close session timestamps and durations for WhatsApp (com.whatsapp) and WhatsApp Business (com.whatsapp.w4b) read via UsageStatsManager.',
          'Internet connectivity status: Real-time ON/OFF transitions, connection type (Wi-Fi / Mobile Data), and daily ON/OFF duration totals read via ConnectivityManager.',
          'User preferences: Theme selection (System / Light / Dark), selected ParentStat shield icon alias, Parent PIN configuration, and notification settings.',
        ],
      },
      {
        id: 'what-we-never-collect',
        number: 3,
        title: 'What ParentStat Does NOT Read or Store',
        paragraphs: [`ParentStat is built to respect privacy boundaries while keeping parents informed of screen-time habits:`],
        bullets: [
          'Does NOT read WhatsApp or WhatsApp Business chat messages, photos, videos, voice notes, or contact chats.',
          'Does NOT record microphone audio, phone calls, or hidden camera feeds.',
          'Does NOT disguise itself under a fake system name or hide its persistent monitoring notification.',
          'Does NOT allow anonymous access or sell family monitoring records to advertisers or third parties.',
        ],
      },
      {
        id: 'permissions-used',
        number: 4,
        title: 'Android Permissions & Background Services',
        paragraphs: [`ParentStat requests permissions strictly tied to transparent parental monitoring:`],
        bullets: [
          'Usage Access (UsageStatsManager): Required on the Child phone to detect WhatsApp and WhatsApp Business open/close events even when Last Seen is hidden.',
          'Notifications (POST_NOTIFICATIONS): Displays the persistent "Protected by ParentStat" foreground notification and delivers parent alerts (online/offline, bedtime, daily limit).',
          'Camera (CameraX + ZXing): Used on the Child phone solely to scan the Parent pairing QR code (with auto-focus, tap-to-focus, and torch toggle).',
          'Contacts (optional, Parent phone): Used only when a parent explicitly taps the picker to fill a child phone number for quick Call/SMS shortcuts.',
          'Battery Optimization exemption & dataSync foreground service: Keeps UsageMonitorService, NetworkMonitor, MonitorWatchdogJobService, MonitorBootReceiver, and MonitorAlarmReceiver reliable across restarts.',
        ],
      },
      {
        id: 'cloud-firestore-security',
        number: 5,
        title: 'Cloud Firestore Isolation & Security',
        paragraphs: [
          `All synced records are stored in Cloud Firestore protected by strict security rules isolating parent and child data strictly by authenticated Firebase UID and validated pairing codes.`,
          `No other user can read or claim your child profile without valid pairing credentials. When connectivity drops, ParentStat displays a clear offline status banner.`,
        ],
      },
      {
        id: 'retention-and-rights',
        number: 6,
        title: 'Data Retention, Unpairing & Deletion',
        paragraphs: [
          `Parents may unpair a device, delete any child profile, or request permanent account and monitoring-log deletion anytime inside ParentStat or at /parentstat-legal/account-deletion. Verified deletion requests are processed within ${RETENTION}.`,
          `Privacy contact: ${EMAIL} (${BRAND}, ${ADDRESS}). Updated: ${DATE}.`,
        ],
      },
    ],
  },
  'terms-and-conditions': {
    meta: routeMeta('parentstat', 'terms-and-conditions'),
    title: 'Terms & Conditions',
    introduction: `These Terms & Conditions govern the lawful use of ParentStat, a transparent two-phone parental monitoring Android application developed by ${BRAND}.`,
    sections: [
      {
        id: 'lawful-parental-use',
        number: 1,
        title: 'Lawful Guardian Use Only',
        paragraphs: [
          `ParentStat may ONLY be installed and paired by a parent, legal guardian, or authorized device owner monitoring a minor child's device — or with the explicit, informed consent of the device user where permitted by law.`,
          `Using ParentStat to stalk, spy on, coerce, or monitor another adult without their explicit knowledge and lawful consent is strictly prohibited and violates these Terms.`,
        ],
      },
      {
        id: 'incorporated-policies',
        number: 2,
        title: 'Related ParentStat Policies',
        paragraphs: [
          `These Terms incorporate /parentstat-legal/privacy-policy, /parentstat-legal/community-guidelines, /parentstat-legal/refund-and-cancellation, and /parentstat-legal/account-deletion.`,
        ],
      },
      {
        id: 'android-reliability',
        number: 3,
        title: 'Device Compatibility & Monitoring Accuracy',
        paragraphs: [
          `ParentStat provides auto-detected Android 16/17/18 manufacturer background reliability guides for Motorola, Realme, Oppo/OnePlus, Samsung, Xiaomi, Vivo, Nothing, and Pixel devices. Because Android OEM power-saving policies and network availability vary, ${BRAND} cannot guarantee uninterrupted 100% real-time delivery in every battery state or offline period.`,
        ],
      },
      {
        id: 'parent-pin-and-icons',
        number: 4,
        title: 'Parent PIN, Calculator View & App Icon Picker',
        paragraphs: [
          `The locked Child Mode screen presents a working Material-You Calculator with a transparent "ParentStat" text label and a Lock button requiring the Parent PIN to open companion controls. All 5 selectable shield icon styles retain the app name "ParentStat" via Android activity-alias entries.`,
        ],
      },
      {
        id: 'trial-and-pro',
        number: 5,
        title: 'Free Trial & ParentStat Pro',
        paragraphs: [
          `ParentStat includes a 24-hour free trial countdown and optional ParentStat Pro plans (Monthly / Annual; demo billing mode during development). Production subscriptions will clearly display pricing and renewal terms before payment.`,
        ],
      },
      {
        id: 'liability-and-law',
        number: 6,
        title: 'Limitation of Liability & Governing Law',
        paragraphs: [
          `Governed by the laws of India with exclusive jurisdiction in ${JURISDICTION}. Contact: ${EMAIL}.`,
        ],
      },
    ],
  },
  'community-guidelines': {
    meta: routeMeta('parentstat', 'community-guidelines'),
    title: 'Content & Community Guidelines',
    introduction: `ParentStat promotes honest, safety-focused family digital wellbeing — never covert stalking or unauthorized access.`,
    sections: [
      {
        id: 'transparency-first',
        number: 1,
        title: 'Zero Covert Disguising & Informed Pairing',
        paragraphs: [
          `Always explain clearly to your child why ParentStat is installed, keep the persistent "Protected by ParentStat" foreground notification active, and never attempt to hide or tamper with app transparency disclosures.`,
        ],
      },
      {
        id: 'prohibited-misuse',
        number: 2,
        title: 'Prohibited Misuse',
        paragraphs: [`The following uses of ParentStat are strictly banned:`],
        bullets: [
          'Installing ParentStat secretly on a partner, spouse, coworker, or any adult without explicit consent.',
          'Attempting to bypass Google Sign-In, Parent PIN controls, or Cloud Firestore UID security rules.',
          'Sharing pairing codes publicly or attempting to claim unauthorized child devices.',
          'Reverse-engineering, repacking, or modifying the APK to remove notifications or app branding.',
        ],
      },
      {
        id: 'report-abuse',
        number: 3,
        title: 'Reporting Unauthorized Use',
        paragraphs: [`If you suspect unauthorized pairing or misuse of ParentStat, contact ${EMAIL} immediately so our team can investigate and revoke access.`],
      },
    ],
  },
  'refund-and-cancellation': {
    meta: routeMeta('parentstat', 'refund-and-cancellation'),
    title: 'Refund & Cancellations',
    introduction: `Trial, subscription, cancellation, and refund rules for ParentStat Pro by ${BRAND}.`,
    sections: [
      {
        id: 'trial-and-demo',
        number: 1,
        title: '24-Hour Free Trial & Demo Billing Mode',
        paragraphs: [
          `ParentStat offers a 24-hour free trial countdown so parents can evaluate pairing, live Monitor status, Clock Activity Canvas, Internet Status Card, Timeline filters, and Child Mode controls before upgrading.`,
          `During development preview, ParentStat Pro Monthly/Annual sheets operate in demo billing mode — no real money is charged until official store billing goes live.`,
        ],
      },
      {
        id: 'cancellation',
        number: 2,
        title: 'Cancelling Future Renewals',
        paragraphs: [
          `Once live on Google Play Billing, Monthly and Annual ParentStat Pro subscriptions must have auto-renewal turned off directly in Google Play Store → Payments & subscriptions → Subscriptions → ParentStat → Cancel subscription before the next billing cycle. Uninstalling ParentStat or unpairing a phone does NOT automatically stop recurring billing.`,
          `Turning off renewal only prevents future charges — any payment already completed cannot be cancelled or refunded.`,
        ],
      },
      {
        id: 'refund-eligibility',
        number: 3,
        title: 'Strict No-Refund Policy',
        paragraphs: [
          `Once a payment is completed for ParentStat Pro, it will NOT be refunded. All completed payments are strictly final and non-refundable — including unused trial/billing time, partial usage, or change of mind.`,
          `Please test all features using the 24-hour free trial and review the selected plan carefully before confirming any payment.`,
        ],
        callout: {
          title: 'All Payments Are Final & Non-Refundable',
          body: 'Once a payment is made on ParentStat, it will not be refunded or cancelled.',
        },
      },
      {
        id: 'billing-support',
        number: 4,
        title: 'Billing Contact',
        paragraphs: [`Questions about ParentStat Pro billing? Email ${EMAIL} with your Google account email and order reference.`],
      },
    ],
  },
  'account-deletion': {
    meta: routeMeta('parentstat', 'account-deletion'),
    title: 'Account Deletion',
    introduction: `Parents and authorized account holders can unpair devices, remove child profiles, or permanently delete their ParentStat account and Cloud Firestore monitoring history anytime.`,
    sections: [
      {
        id: 'in-app-deletion',
        number: 1,
        title: 'In-App Unpair & Deletion Steps',
        paragraphs: [`Follow these steps inside ParentStat:`],
        steps: [
          { stepNumber: 1, label: 'Open ParentStat in Parent Mode', detail: 'Sign in with the Google account linked to your ParentStat profiles.' },
          { stepNumber: 2, label: 'Unpair Child Device (optional)', detail: 'Open Profiles, select the child profile, and tap Unpair or delete the child profile directly.' },
          { stepNumber: 3, label: 'Unlock Child Mode to Stop Locally', detail: 'On the child phone, tap the Lock icon on the Calculator screen, enter your Parent PIN, and choose Pause or Unpair.' },
          { stepNumber: 4, label: 'Sign Out or Request Full Account Erasure', detail: 'Open Settings to Sign Out or submit the deletion request form below to erase your UID-linked Firestore records.' },
        ],
      },
      {
        id: 'web-deletion-form',
        number: 2,
        title: 'Website-Based Account Deletion Request',
        paragraphs: [
          `If you uninstalled ParentStat or no longer have access to your phone, submit the form below with your Google Sign-In email and Device ID or profile name. Verified requests are processed within ${RETENTION}.`,
        ],
        includeDeletionForm: true,
      },
      {
        id: 'what-is-deleted',
        number: 3,
        title: 'What Gets Deleted vs. Retained',
        paragraphs: [`Upon verified deletion:`],
        bullets: [
          'Deleted: Child profiles, pairing codes, WhatsApp/WhatsApp Business open-close session logs, Internet ON/OFF logs, and Timeline history linked to your UID.',
          'Remember: Cancel any active ParentStat Pro subscription separately in Google Play Store once live.',
          'Retained only if legally required: Billing transaction references or lawful preservation requests under Indian law.',
        ],
      },
    ],
  },
};

export const APP_LEGAL_DOCUMENTS: Record<AppLegalId, Record<LegalPageSlug, LegalPageDocument>> = {
  epaisa: EPAISA_DOCS,
  mevvi: MEVVI_SCOPED_DOCS,
  stitchbook: STITCHBOOK_DOCS,
  qrstudio: QRSTUDIO_DOCS,
  parentstat: PARENTSTAT_DOCS,
};

export const APP_OVERVIEW_DATA: Record<AppLegalId, AppOverviewData> = {
  epaisa: {
    eyebrow: 'Product Overview & Legal Center',
    title: 'Epaisa Task App',
    tagline: 'Structured daily tasks, clear coin wallet tracking, and transparent referral milestones on Android — Coming Soon.',
    summaryParagraphs: [
      'Epaisa Task App is being built by SKM PLAY TECH as a clean, uncluttered Android app for daily activities, coin tracking, and referral management.',
      'Below is the complete 5-page legal center covering Epaisa Task App: Privacy Policy, Terms & Conditions, Content & Community Guidelines, Refund & Cancellations, and Account Deletion.',
    ],
    quickFacts: [
      { label: 'Product', value: 'Epaisa Task App' },
      { label: 'Category', value: 'Mobile Application' },
      { label: 'Status', value: 'Coming Soon' },
      { label: 'Platforms', value: 'Android' },
      { label: 'Cloud Backend', value: 'Firebase' },
      { label: 'Support', value: EMAIL },
    ],
    coreFeatures: [
      { index: '01', title: 'Daily Task Board', description: 'Clear, structured daily task lists with honest completion tracking.' },
      { index: '02', title: 'Coin Wallet', description: 'Transparent wallet screen showing earned coins and activity history.' },
      { index: '03', title: 'Referral Tracking', description: 'Simple referral summaries protected against fake or duplicate accounts.' },
    ],
    howItWorks: [
      { step: 1, title: 'Create a genuine account', detail: 'Sign up with verified details once the official Android release launches.' },
      { step: 2, title: 'Complete daily tasks', detail: 'Finish listed tasks honestly to earn verified in-app coins.' },
      { step: 3, title: 'Review & manage data', detail: 'Track balances in one wallet and request deletion anytime.' },
    ],
    safetyCommitments: [
      'Strict anti-fraud and single genuine account protections.',
      'No fake Play Store or external download links prior to official release.',
      'Plain-language privacy, refund, and account deletion transparency.',
    ],
    legalDirectory: buildDirectory('epaisa', EPAISA_DOCS, {
      'privacy-policy': 'How Epaisa Task App collects, secures, and manages task and wallet data.',
      'terms-and-conditions': 'Fair participation, single-account, and service terms for Epaisa Task App.',
      'community-guidelines': 'Rules against bots, fake accounts, and deceptive referral spam.',
      'refund-and-cancellation': 'Strict no-refund policy — once a payment is made, it will not be refunded.',
      'account-deletion': 'In-app deletion guide and web request form for Epaisa Task App accounts.',
    }),
  },
  mevvi: MEVVI_OVERVIEW,
  stitchbook: {
    eyebrow: 'Product Overview & Legal Center',
    title: 'StitchBook',
    tagline: 'A digital tailoring notebook replacing bulky paper registers with fast customer lookup, measurements, and delivery tracking.',
    summaryParagraphs: [
      'StitchBook helps independent tailors, boutiques, and garment shops record customer profiles, structured garment measurements, delivery dates, and advance/balance payments right on Android.',
      'Read all five dedicated legal documents for StitchBook below before deployment.',
    ],
    quickFacts: [
      { label: 'Product', value: 'StitchBook' },
      { label: 'Category', value: 'Business Utility Concept' },
      { label: 'Status', value: 'In Development' },
      { label: 'Platforms', value: 'Android' },
      { label: 'Backend Planning', value: 'Firebase' },
      { label: 'Support', value: EMAIL },
    ],
    coreFeatures: [
      { index: '01', title: 'Customer Profiles', description: 'Quickly search returning customers by name or phone number.' },
      { index: '02', title: 'Measurement Templates', description: 'Structured fields for shirt, pant, blouse, kurta, and custom notes.' },
      { index: '03', title: 'Delivery & Balance Tracking', description: 'Stay on top of order dates, advance payments, and remaining dues.' },
    ],
    howItWorks: [
      { step: 1, title: 'Add customer profile', detail: 'Save customer name and contact details in seconds.' },
      { step: 2, title: 'Record measurements', detail: 'Pick the garment template and fill exact tailoring notes.' },
      { step: 3, title: 'Track delivery & dues', detail: 'Review due dates and mark advance/balance payments clearly.' },
    ],
    safetyCommitments: [
      'Tailoring customer records are never sold or shared with advertisers.',
      'Clear shop responsibility guidance for customer data awareness.',
      'Simple export and cloud-account deletion controls.',
    ],
    legalDirectory: buildDirectory('stitchbook', STITCHBOOK_DOCS, {
      'privacy-policy': 'How StitchBook handles shop profiles and customer measurement entries.',
      'terms-and-conditions': 'Business use license, record accuracy, and liability terms.',
      'community-guidelines': 'Standards for lawful customer data and safe shop communication.',
      'refund-and-cancellation': 'Strict no-refund policy — once a payment is made, it will not be refunded.',
      'account-deletion': 'Steps and web request form to remove your StitchBook cloud account.',
    }),
  },
  qrstudio: {
    eyebrow: 'Product Overview & Legal Center',
    title: 'QRStudio',
    tagline: 'Instant QR code generation, clean styling, gallery export, and built-in camera scanning in one lightweight Android app.',
    summaryParagraphs: [
      'QRStudio is built by SKM PLAY TECH for shop owners, creators, and everyday Android users who need crisp, reliable QR codes without clutter or intrusive trackers.',
      'Explore all five dedicated QRStudio legal documents below.',
    ],
    quickFacts: [
      { label: 'Product', value: 'QRStudio' },
      { label: 'Category', value: 'Mobile Utility App' },
      { label: 'Status', value: 'In Development' },
      { label: 'Platforms', value: 'Android' },
      { label: 'Key Permission', value: 'Camera (Scanning Only)' },
      { label: 'Support', value: EMAIL },
    ],
    coreFeatures: [
      { index: '01', title: 'Instant QR Generator', description: 'Create QR codes for URLs, plain text, contacts, Wi-Fi, and business cards.' },
      { index: '02', title: 'Clean Styling & Export', description: 'Customize balanced styling and export sharp images to your gallery.' },
      { index: '03', title: 'Fast Camera Scanner', description: 'Scan QR codes quickly and preview links safely before opening.' },
    ],
    howItWorks: [
      { step: 1, title: 'Choose QR type & enter details', detail: 'Pick URL, text, Wi-Fi, or contact card and type your info.' },
      { step: 2, title: 'Style & save', detail: 'Adjust high-contrast styling and save crisp PNG output to Photos.' },
      { step: 3, title: 'Scan & verify', detail: 'Use the built-in camera scanner and test before sharing or printing.' },
    ],
    safetyCommitments: [
      'Camera frames are used purely for QR decoding — never recorded or uploaded.',
      'Clear link-preview encouragement before opening third-party QR URLs.',
      'Easy local data clearing via Android Settings anytime.',
    ],
    legalDirectory: buildDirectory('qrstudio', QRSTUDIO_DOCS, {
      'privacy-policy': 'Camera, storage permission use, and local-first QR design privacy.',
      'terms-and-conditions': 'User responsibility for encoded QR links and safe testing.',
      'community-guidelines': 'Rules prohibiting phishing, scam, or harmful QR codes.',
      'refund-and-cancellation': 'Strict no-refund policy — once a payment is made, it will not be refunded.',
      'account-deletion': 'How to clear local QRStudio data or submit a deletion inquiry.',
    }),
  },
  parentstat: {
    eyebrow: 'Product Overview & Legal Center',
    title: 'ParentStat',
    tagline: 'Transparent two-phone parental monitoring Android app built with Kotlin, Jetpack Compose, Firebase Auth, and Cloud Firestore.',
    summaryParagraphs: [
      'ParentStat connects a Parent phone and Child phone explicitly via Google Sign-In (Jetpack Credential Manager) and QR code pairing to monitor WhatsApp and WhatsApp Business open/close activity and live internet connectivity — even when Last Seen is hidden.',
      'Transparency is built into the core: a persistent "Protected by ParentStat" notification always runs while monitoring is active, all 5 shield icons keep the app name as "ParentStat", and Child Mode controls are protected by a Parent PIN.',
    ],
    quickFacts: [
      { label: 'Product', value: 'ParentStat' },
      { label: 'Tech Stack', value: 'Kotlin · Jetpack Compose · M3' },
      { label: 'Status', value: 'In Development' },
      { label: 'Platforms', value: 'Android (2-Phone Setup)' },
      { label: 'Backend & Auth', value: 'Firebase Auth · Cloud Firestore' },
      { label: 'Support', value: EMAIL },
    ],
    coreFeatures: [
      { index: '01', title: 'Monitor & Clock Canvas', description: 'Live WhatsApp/Business usage header, 12h/24h Clock Activity Canvas, Internet Status Card, and quick Call/SMS actions.' },
      { index: '02', title: 'Unified Timeline & Profiles', description: 'Chronological feed with All/5m+/Internet filters, bedtime and daily limit alerts, and multi-child QR pairing.' },
      { index: '03', title: 'Protected Child Mode', description: 'Working Material-You Calculator locked by Parent PIN, Android 16/17/18 brand guides, and 5 branded ParentStat icons.' },
    ],
    howItWorks: [
      { step: 1, title: 'Sign in with Google on both phones', detail: 'Use Jetpack Credential Manager (no anonymous login) and choose Parent Mode or Child Mode.' },
      { step: 2, title: 'Pair explicitly via QR or code', detail: 'Scan the child profile QR using CameraX + ZXing for atomic Firestore WriteBatch pairing & auto-reconnect.' },
      { step: 3, title: 'Enable permissions & monitor transparently', detail: 'Grant Usage Access, Notifications, and Battery reliability with the persistent "Protected by ParentStat" notification active.' },
    ],
    safetyCommitments: [
      'Zero covert app disguising — all 5 icons keep the name "ParentStat".',
      'Does NOT read WhatsApp chat messages, calls, photos, or microphone audio.',
      'Strict Cloud Firestore UID + pairing-code security rules with zero anonymous access.',
    ],
    legalDirectory: buildDirectory('parentstat', PARENTSTAT_DOCS, {
      'privacy-policy': 'Exact breakdown of UsageStatsManager, NetworkMonitor, CameraX, and Firestore UID isolation.',
      'terms-and-conditions': 'Lawful guardian-only use, Parent PIN, trial/Pro plans, and device reliability notes.',
      'community-guidelines': 'Zero covert disguising rules, informed pairing, and misuse reporting.',
      'refund-and-cancellation': '24-hour free trial, demo billing mode, and strict no-refund policy after payment.',
      'account-deletion': 'Parent/Child unpairing steps and web deletion request form for UID-linked data.',
    }),
  },
};

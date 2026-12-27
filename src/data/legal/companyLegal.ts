import {
  COMPANY_LEGAL_CONFIG,
  COMPANY_LEGAL_ROUTES,
} from '../../config/legalSuiteConfig';
import type { LegalPageDocument, LegalPageSlug } from '../../config/mevviLegalConfig';

const C = COMPANY_LEGAL_CONFIG;
const routeFor = (slug: LegalPageSlug) => COMPANY_LEGAL_ROUTES.find((r) => r.slug === slug)!;

/**
 * COMPANY-ONLY LEGAL DOCUMENTS FOR SKM PLAY TECH
 * ---------------------------------------------------------------------------
 * Strictly applies to SKM PLAY TECH (skmplaytech.bond) as a software company
 * and its official website/business communications. Intentionally contains
 * zero references to any individual product or mobile application.
 */
export const COMPANY_LEGAL_DOCUMENTS: Record<LegalPageSlug, LegalPageDocument> = {
  'privacy-policy': {
    meta: routeFor('privacy-policy'),
    title: 'Privacy Policy',
    introduction: `This Privacy Policy applies exclusively to ${C.entityName} and our official website (${C.websiteDomain}), general studio communications, and direct business inquiries. It explains what information we collect at the company level, how we use and protect it, and how you can manage your privacy rights. Individual software products maintain their own dedicated legal centers.`,
    sections: [
      {
        id: 'scope-of-this-policy',
        number: 1,
        title: 'Scope of This Company Policy',
        paragraphs: [
          `${C.entityName} operates as an Android software development and digital product studio based in ${C.registeredBusinessAddress}.`,
          `This document governs only the official ${C.entityName} website, contact forms, direct email/WhatsApp correspondence, and general corporate operations. It is prepared with consideration of India's Information Technology Act, 2000 (and applicable rules) and the Digital Personal Data Protection Act, 2023 (to the extent notified and enforced).`,
        ],
      },
      {
        id: 'information-we-collect',
        number: 2,
        title: 'Information We Collect on This Website',
        paragraphs: [
          `When you browse ${C.websiteDomain} or contact ${C.entityName} directly, we may collect limited information you voluntarily submit or standard technical metadata needed to keep the site functional:`,
        ],
        bullets: [
          'Contact inquiry details: Your name, email address, subject line, and message content submitted through our website contact form or sent directly via email.',
          'Direct communication records: Email threads and business messages initiated by you with our support or inquiry inbox.',
          'Technical request metadata: Browser type, operating system version, preferred display language, preferred light/dark theme, and basic access timestamps.',
          'Local browser preferences: Client-side preferences (such as selected language and theme mode) stored locally in your browser storage so the website remembers your settings.',
        ],
      },
      {
        id: 'how-we-use-information',
        number: 3,
        title: 'How We Use Your Information',
        paragraphs: [
          `${C.entityName} uses company-level inquiry and website information solely for legitimate, transparent business purposes:`,
        ],
        bullets: [
          'Responding to collaboration requests, support questions, feedback, and legal or privacy inquiries.',
          'Maintaining website security, accessibility, responsiveness, and reliability across desktop and mobile browsers.',
          'Preventing spam, automated abuse, fraud, and unauthorized access to website forms or communication channels.',
          'Meeting applicable accounting, legal, regulatory, and record-keeping obligations under Indian law.',
        ],
      },
      {
        id: 'cookies-and-local-storage',
        number: 4,
        title: 'Cookies and Local Browser Storage',
        paragraphs: [
          `${C.websiteDomain} uses minimal local browser storage solely for essential display preferences such as selected language and light/dark theme mode. We do not sell personal data or deploy intrusive cross-site advertising trackers on this website.`,
          `You may clear or disable browser storage and cookies anytime via your browser settings, though doing so may reset your saved theme or language preference.`,
        ],
      },
      {
        id: 'third-party-services-and-sharing',
        number: 5,
        title: 'Third-Party Infrastructure and Sharing',
        paragraphs: [
          `We do not sell, rent, or trade your personal contact information. Limited information may be processed by trusted service providers strictly necessary to operate our website and deliver messages you initiate:`,
        ],
        bullets: [
          'Web hosting and content delivery providers that serve the static site reliably over HTTPS.',
          'Email relay and mailbox providers (such as FormSubmit and standard email infrastructure) used solely to deliver inquiries you explicitly submit to our inbox.',
          'Legal or regulatory authorities when disclosure is required by applicable law, valid court order, or lawful government request.',
        ],
      },
      {
        id: 'data-security-and-retention',
        number: 6,
        title: 'Data Security and Retention',
        paragraphs: [
          `We apply reasonable administrative and technical safeguards to protect incoming emails, business correspondence, and website infrastructure against unauthorized access, misuse, or accidental loss. However, no method of electronic transmission over the internet is guaranteed to be 100% secure.`,
          `General website inquiry emails are retained only for as long as needed to respond to your request, maintain business continuity, or comply with legal duties. Upon a verified deletion request, eligible company-level communication records are deleted within ${C.deletionProcessingTimeline}.`,
        ],
      },
      {
        id: 'your-privacy-rights',
        number: 7,
        title: 'Your Privacy Rights & Requests',
        paragraphs: [
          `Subject to applicable law, you may request access to, correction of, or deletion of personal information you shared directly with ${C.entityName} through our website or official email. You may also withdraw consent for ongoing non-essential correspondence at any time.`,
          `To request deletion of company-level correspondence or inquiry records, review our Account Deletion page (/account-deletion) or write directly to ${C.privacyContactEmail}.`,
        ],
      },
      {
        id: 'childrens-privacy',
        number: 8,
        title: "Children's Privacy",
        paragraphs: [
          `This corporate website is intended for general audiences, business partners, and prospective clients. ${C.entityName} does not knowingly collect personal contact details directly from children through its corporate inquiry forms without appropriate parental or guardian involvement.`,
        ],
      },
      {
        id: 'changes-and-contact',
        number: 9,
        title: 'Policy Updates & Company Contact',
        paragraphs: [
          `${C.entityName} may update this company-level Privacy Policy periodically as our studio operations or legal requirements evolve. Revisions will be reflected by updating the Last Updated date on this page.`,
        ],
        bullets: [
          `Company Name: ${C.entityName}`,
          `Privacy & Legal Email: ${C.privacyContactEmail}`,
          `Registered Location: ${C.registeredBusinessAddress}`,
          `Effective / Last Updated: ${C.lastUpdatedDate}`,
        ],
      },
    ],
  },

  'terms-and-conditions': {
    meta: routeFor('terms-and-conditions'),
    title: 'Terms & Conditions',
    introduction: `These Terms & Conditions govern your access to and use of the official ${C.entityName} website (${C.websiteDomain}), corporate portfolio information, written articles, and direct communication channels. These terms apply strictly to ${C.entityName} as a company and do not replace dedicated policy terms published for individual software products.`,
    sections: [
      {
        id: 'acceptance-of-terms',
        number: 1,
        title: 'Acceptance of Terms',
        paragraphs: [
          `By accessing ${C.websiteDomain} or communicating with ${C.entityName}, you agree to follow these Terms & Conditions alongside our Privacy Policy (/privacy-policy), Content & Community Guidelines (/community-guidelines), Refund & Cancellation Policy (/refund-and-cancellation), and Account Deletion page (/account-deletion).`,
          `If you do not agree with these terms, please refrain from using this website.`,
        ],
      },
      {
        id: 'about-the-company-website',
        number: 2,
        title: 'Purpose of This Website',
        paragraphs: [
          `${C.websiteDomain} provides general information about ${C.entityName}, our Android software development capabilities, technical stack, engineering roadmap, educational blog articles, and official contact channels.`,
          `Content displayed on this website is informational and subject to change as we refine designs, update development milestones, or revise studio services.`,
        ],
      },
      {
        id: 'intellectual-property',
        number: 3,
        title: 'Intellectual Property Rights',
        paragraphs: [
          `Unless stated otherwise, all original website copy, typography layouts, branding marks, logos, custom illustrations, articles, graphics, and source code owned by ${C.entityName} are protected by applicable copyright, trademark, and intellectual property laws.`,
          `You may view and link to public pages for personal or informational reference, but you may not copy, republish, resell, or redistribute our proprietary assets or brand identity for commercial purposes without written permission.`,
        ],
      },
      {
        id: 'acceptable-website-use',
        number: 4,
        title: 'Acceptable Use of Website & Forms',
        paragraphs: [
          `When browsing ${C.websiteDomain} or submitting inquiries, you agree not to:`,
        ],
        bullets: [
          'Attempt unauthorized access to servers, hosting configurations, source repositories, or communication relays.',
          'Submit automated spam, malicious scripts, phishing payloads, defamatory messages, or fraudulent impersonation requests.',
          'Interfere with site performance, availability, or accessibility for other visitors.',
          'Misrepresent your affiliation with SKM PLAY TECH or use our company name without authorization.',
        ],
      },
      {
        id: 'third-party-links',
        number: 5,
        title: 'External Links & Third-Party Services',
        paragraphs: [
          `Our website may include links to external platforms such as email clients, messaging tools, or informational references. ${C.entityName} does not control external websites and is not responsible for their availability, security, or privacy practices.`,
        ],
      },
      {
        id: 'no-warranties',
        number: 6,
        title: 'Disclaimer of Warranties',
        paragraphs: [
          `This website and its general informational content are provided on an "as is" and "as available" basis without warranties of any kind, whether express or implied, including merchantability, fitness for a particular purpose, or uninterrupted uptime.`,
        ],
      },
      {
        id: 'limitation-of-liability',
        number: 7,
        title: 'Limitation of Liability',
        paragraphs: [
          `To the fullest extent permitted by applicable law, ${C.entityName} and its team shall not be liable for any indirect, incidental, consequential, or punitive damages arising out of your visit to ${C.websiteDomain}, reliance on informational content, or temporary service interruptions.`,
        ],
      },
      {
        id: 'governing-law-and-jurisdiction',
        number: 8,
        title: 'Governing Law & Jurisdiction',
        paragraphs: [
          `These Terms & Conditions are governed by the laws of India. Any dispute arising out of or relating to this corporate website shall be subject to the exclusive jurisdiction of the competent courts located in ${C.jurisdictionCityState}.`,
        ],
      },
      {
        id: 'updates-and-contact',
        number: 9,
        title: 'Changes & Contact Information',
        paragraphs: [
          `${C.entityName} reserves the right to revise these Terms & Conditions at any time by posting the updated text on this page. Questions may be directed to ${C.supportEmail}.`,
        ],
      },
    ],
  },

  'community-guidelines': {
    meta: routeFor('community-guidelines'),
    title: 'Content & Community Guidelines',
    introduction: `${C.entityName} values respectful, honest, and safe communication across every official company channel, including our website contact forms, email inbox, feedback channels, and business correspondence. These guidelines apply solely to company-level interactions with ${C.entityName}.`,
    sections: [
      {
        id: 'respectful-communication',
        number: 1,
        title: 'Respectful & Honest Communication',
        paragraphs: [
          `We welcome constructive questions, partnership proposals, accessibility feedback, bug reports, and general inquiries from visitors worldwide. Everyone interacting with our studio is expected to communicate respectfully and honestly.`,
        ],
      },
      {
        id: 'prohibited-conduct',
        number: 2,
        title: 'Prohibited Conduct',
        paragraphs: [
          `The following behavior is strictly prohibited across ${C.entityName} contact channels and public-facing company spaces:`,
        ],
        bullets: [
          'Harassment, hate speech, threats, abusive language, or intimidation directed toward our team or other individuals.',
          'Spam, unsolicited bulk marketing, deceptive promotions, or malicious phishing links.',
          'Impersonating SKM PLAY TECH, its representatives, government agencies, or another individual.',
          'Submitting unlawful, sexually explicit, exploitative, or rights-infringing content or attachments.',
          'Attempting to exploit contact forms, email relays, or site infrastructure.',
        ],
      },
      {
        id: 'content-accuracy-and-ip',
        number: 3,
        title: 'Originality & Respect for Intellectual Property',
        paragraphs: [
          `When sharing references, feedback, or collaboration proposals with ${C.entityName}, please ensure you have permission to share the materials and do not send confidential third-party data or unlicensed copyrighted assets.`,
        ],
      },
      {
        id: 'reporting-and-enforcement',
        number: 4,
        title: 'Reporting Violations & Enforcement',
        paragraphs: [
          `If you encounter misuse of the ${C.entityName} name, fraudulent impersonation emails, or unsafe activity connected to our corporate website, please report it immediately to ${C.supportEmail}.`,
          `We reserve the right to ignore, filter, block, or report abusive submissions and to cooperate with lawful authorities where required.`,
        ],
      },
      {
        id: 'policy-review',
        number: 5,
        title: 'Updates & Contact',
        paragraphs: [
          `These company-level guidelines may be updated periodically. Reach us anytime at ${C.supportEmail} (${C.registeredBusinessAddress}).`,
        ],
      },
    ],
  },

  'refund-and-cancellation': {
    meta: routeFor('refund-and-cancellation'),
    title: 'Refund & Cancellations',
    introduction: `This policy covers general company-level billing, cancellation, and refund rules for direct engagements, custom studio inquiries, or corporate services contracted directly with ${C.entityName}. It does not govern individual software products, each of which publishes its own separate refund policy.`,
    sections: [
      {
        id: 'company-scope',
        number: 1,
        title: 'Scope of This Policy',
        paragraphs: [
          `Browsing ${C.websiteDomain}, reading educational articles, and sending general inquiries via our contact form are completely free of charge.`,
          `This Refund & Cancellation Policy applies only if you enter into a direct written agreement, quotation, or invoice with ${C.entityName} for company-level consulting or software development services.`,
        ],
      },
      {
        id: 'written-agreements-govern',
        number: 2,
        title: 'Project Quotations & Written Agreements',
        paragraphs: [
          `Any direct service engagement with ${C.entityName} clearly specifies deliverables, milestone timelines, pricing, applicable taxes, and payment schedules in a written proposal or invoice before any funds are collected.`,
        ],
      },
      {
        id: 'cancellations',
        number: 3,
        title: 'Cancellations',
        paragraphs: [
          `If you need to cancel a pending direct service request or project milestone before work has commenced, please notify ${C.refundSupportEmail} in writing promptly.`,
          `Once contracted work or milestone deliverables have started or been delivered, cancellations are handled strictly according to the terms agreed in your written invoice or statement of work.`,
        ],
      },
      {
        id: 'refund-eligibility',
        number: 4,
        title: 'Refund Eligibility & Non-Refundable Items',
        paragraphs: [
          `Unless explicitly stated otherwise in a signed written contract or mandated by applicable law:`,
        ],
        bullets: [
          'Completed project milestones, delivered design files, transferred source code, and rendered consulting hours are non-refundable.',
          'Third-party pass-through costs (such as domain registration, cloud hosting, or external software licenses paid on your behalf) are non-refundable.',
          'Verified duplicate charges or erroneous direct transfers made to SKM PLAY TECH are eligible for review and refund after transaction confirmation.',
        ],
      },
      {
        id: 'billing-disputes',
        number: 5,
        title: 'How to Contact Us About Billing',
        paragraphs: [
          `For any billing question, duplicate payment review, or cancellation notice relating to a direct ${C.entityName} invoice, email ${C.refundSupportEmail} with your full name, invoice reference number, payment date, and transaction receipt.`,
        ],
      },
    ],
  },

  'account-deletion': {
    meta: routeFor('account-deletion'),
    title: 'Account & Data Deletion',
    introduction: `${C.websiteDomain} is an informational company website and does not maintain public user login accounts. However, if you submitted personal contact details through our website form or corresponded with ${C.entityName} directly, you can request permanent deletion of those company-level records here.`,
    sections: [
      {
        id: 'company-website-accounts',
        number: 1,
        title: 'Does This Website Require a User Account?',
        paragraphs: [
          `No. Visitors can browse ${C.websiteDomain}, read articles, view our roadmap, and contact ${C.entityName} without creating a website account or password.`,
          `This page handles deletion requests strictly for general company-level communication records, email inquiries, and business contact submissions sent to ${C.entityName}.`,
        ],
      },
      {
        id: 'how-to-request-data-deletion',
        number: 2,
        title: 'How to Request Deletion of Your Records',
        paragraphs: [
          `Follow these simple steps to request erasure of personal information you shared directly with ${C.entityName}:`,
        ],
        steps: [
          {
            stepNumber: 1,
            label: 'Identify your contact details',
            detail: 'Use the same email address and mobile number you originally used to contact SKM PLAY TECH.',
          },
          {
            stepNumber: 2,
            label: 'Submit the deletion request form below',
            detail: 'Complete the verification fields below or send an email directly to skmplaytech@gmail.com.',
          },
          {
            stepNumber: 3,
            label: 'Complete ownership verification',
            detail: 'Our support team may reply to confirm that the request originated from the genuine sender.',
          },
          {
            stepNumber: 4,
            label: 'Permanent record removal',
            detail: `Eligible correspondence and inquiry records are deleted within ${C.deletionProcessingTimeline}, subject to mandatory legal retention.`,
          },
        ],
      },
      {
        id: 'website-based-deletion-request',
        number: 3,
        title: 'Company Data Deletion Request Form',
        paragraphs: [
          `Submit the form below to send a deletion request directly to our company inbox (${C.supportEmail}).`,
        ],
        includeDeletionForm: true,
      },
      {
        id: 'what-data-is-deleted',
        number: 4,
        title: 'What Gets Deleted vs. Retained',
        paragraphs: [
          `Upon verifying your identity, ${C.entityName} deletes eligible contact form submissions, email threads, and voluntary message records from our active inbox and records.`,
        ],
        bullets: [
          'Deleted: Name, email address, phone number, and message content from resolved general website inquiries.',
          'Retained only when legally required: Financial invoices, tax records, signed agreements, or records subject to lawful preservation orders under Indian law.',
          'Browser-side preferences: Theme and language settings stay only on your device and can be cleared anytime in your browser settings.',
        ],
      },
      {
        id: 'deletion-contact',
        number: 5,
        title: 'Contact for Privacy & Deletion',
        paragraphs: [
          `If you have questions about deleting company-level records, reach us at ${C.privacyContactEmail} (${C.entityName}, ${C.registeredBusinessAddress}).`,
        ],
      },
    ],
  },
};

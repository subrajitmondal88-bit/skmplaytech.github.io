import {
  LEGAL_ROUTES,
  MEVVI_LEGAL_CONFIG,
  type LegalPageDocument,
} from '../../config/mevviLegalConfig';

const routeMeta = LEGAL_ROUTES.find((r) => r.slug === 'account-deletion')!;
const C = MEVVI_LEGAL_CONFIG;

export const ACCOUNT_DELETION_DOCUMENT: LegalPageDocument = {
  meta: routeMeta,
  title: 'Account Deletion FAQ',
  introduction: `You have the right to stop using ${C.appName} and request permanent deletion of your account and eligible personal data at any time. This page explains both the in-app deletion steps and how to request deletion via our website, along with what happens to your data and subscriptions.`,
  sections: [
    {
      id: 'how-to-delete-your-account',
      number: 1,
      title: 'How to Delete Your Account',
      paragraphs: [
        `You can initiate deletion of your ${C.appName} account in two ways: directly inside the ${C.appName} Android application (recommended when you still have app access) or through our Website-Based Deletion Request option below (useful if you uninstalled the app or no longer have access to your device).`,
        `Before deleting your account, please review Sections 5 through 12 carefully—especially Section 10 regarding cancelling any active Google Play or website subscriptions, as account deletion does not automatically stop external app-store billing.`,
      ],
    },
    {
      id: 'in-app-account-deletion-steps',
      number: 2,
      title: 'In-App Account Deletion Steps',
      paragraphs: [
        `Follow these seven steps inside the ${C.appName} mobile application to request deletion of your account:`,
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Open the Mevvi application',
          detail: 'Launch the Mevvi Android app and sign in to the account you want to delete.',
        },
        {
          stepNumber: 2,
          label: 'Navigate to Settings',
          detail: 'Open your profile tab and tap the Settings icon.',
        },
        {
          stepNumber: 3,
          label: 'Open Account Settings',
          detail: 'Select the Account Settings section from the Settings menu.',
        },
        {
          stepNumber: 4,
          label: 'Select Delete Account',
          detail: 'Scroll to the account management area and tap Delete Account.',
        },
        {
          stepNumber: 5,
          label: 'Review the deletion information',
          detail:
            'Carefully read the summary of what personal data will be deleted, what limited records may be retained by law, and the warning regarding active subscriptions.',
        },
        {
          stepNumber: 6,
          label: 'Verify your identity',
          detail:
            'Complete the on-screen identity verification prompt (such as OTP, email code, or password re-entry) to confirm you are the legitimate account holder.',
        },
        {
          stepNumber: 7,
          label: 'Confirm the deletion request',
          detail:
            'Tap the final confirmation control to submit your permanent account deletion request.',
        },
      ],
    },
    {
      id: 'website-based-deletion-request',
      number: 3,
      title: 'Website-Based Deletion Request',
      paragraphs: [
        `If you no longer have the ${C.appName} application installed or cannot log in on your device, use the form below to prepare and submit a website-based account deletion request.`,
        `Transparency notice: Submitting this form transmits a deletion request only when our verified backend deletion endpoint is connected and active. Until that endpoint is connected, this form validates your details honestly and will clearly tell you that your request has NOT yet been processed automatically.`,
      ],
      includeDeletionForm: true,
    },
    {
      id: 'identity-verification',
      number: 4,
      title: 'Identity Verification',
      paragraphs: [
        `To prevent unauthorized third parties from deleting your account without your permission, all deletion requests—whether in-app or via the website—require identity verification.`,
        `Verification may involve confirming a one-time code sent to your registered email address or mobile number, confirming account registration details, or authenticating inside the logged-in application. Requests that cannot be verified will not be executed.`,
      ],
    },
    {
      id: 'what-happens-after-deletion',
      number: 5,
      title: 'What Happens After Deletion?',
      paragraphs: [
        `Once your identity is verified and your deletion request is processed:`,
      ],
      bullets: [
        'Your Mevvi profile is removed from discovery and is no longer visible to other users.',
        'You will lose access to your account, profile photos, matches, connections, and account history.',
        'Any remaining unused free or paid in-app balances, boosts, or features linked to the account may be forfeited and cannot be transferred to a new account.',
        'Completed account deletion is permanent and cannot be undone once finalized.',
      ],
    },
    {
      id: 'what-personal-data-gets-deleted',
      number: 6,
      title: 'What Personal Data Gets Deleted?',
      paragraphs: [
        `Upon completion of a verified account deletion request, ${C.appName} deletes or permanently anonymizes eligible account and profile data, including:`,
      ],
      bullets: [
        'Profile information: Display name, username, bio, personal prompts, gender (if provided), and interests/preferences.',
        'Profile photographs and uploaded media associated with your profile.',
        'Account contact identifiers (email address, mobile number, date of birth) not required to be retained under Section 7.',
        'Discovery preferences, saved location settings, and active login sessions.',
      ],
    },
    {
      id: 'what-data-may-be-retained',
      number: 7,
      title: 'What Data May Be Retained?',
      paragraphs: [
        `In limited, lawful circumstances, certain minimal records may be retained even after your account is deleted:`,
      ],
      bullets: [
        'Legal and regulatory compliance: Records required to be maintained under Indian law (such as tax/billing records under GST or accounting laws, or lawful preservation orders from courts or law enforcement).',
        'Safety, fraud, and ban enforcement: Limited records of safety reports, policy violations, or account-ban identifiers where necessary to prevent abusive or banned users from re-registering and harming the community.',
        'Dispute resolution and transaction history: Payment transaction references, chargeback records, or refund history needed to resolve billing disputes.',
        `Encrypted/archived system backups: Residual copies in routine disaster-recovery backups are overwritten automatically in accordance with our verified retention schedule (${C.dataRetentionPeriod}) and are not restored to active profiles.`,
      ],
    },
    {
      id: 'how-long-does-deletion-take',
      number: 8,
      title: 'How Long Does Deletion Take?',
      paragraphs: [
        `After your deletion request is received and your identity is verified, account deactivation and removal from active discovery occur promptly, and full deletion/anonymization of eligible personal data is completed within our verified processing window: ${C.deletionProcessingTimeline}.`,
        `Exact timelines depend on system verification queues and routine backup rotation cycles, and will be updated with verified operational figures prior to public launch.`,
      ],
    },
    {
      id: 'can-a-deletion-request-be-cancelled',
      number: 9,
      title: 'Can a Deletion Request Be Cancelled?',
      paragraphs: [
        `If a grace period is enabled before final permanent deletion—[GRACE_PERIOD_IF_APPLICABLE_OR_IMMEDIATE_EXECUTION]—you may be able to cancel a pending request by logging back in or contacting ${C.supportEmail} before the deletion is finalized.`,
        `Once permanent deletion has been executed, the account and deleted personal data cannot be recovered or restored. If you wish to return to ${C.appName} later, you would need to register a brand-new account.`,
      ],
    },
    {
      id: 'what-happens-to-subscriptions',
      number: 10,
      title: 'What Happens to Subscriptions?',
      paragraphs: [
        `Deleting your ${C.appName} account or uninstalling the Android application does NOT automatically cancel active subscriptions purchased through Google Play Billing or an external payment provider.`,
        `To avoid future recurring charges, you MUST cancel your subscription directly through the Google Play Store (Payments & subscriptions -> Subscriptions -> Mevvi -> Cancel subscription) or via the Mevvi website billing settings (if purchased on the website) BEFORE or immediately after requesting account deletion. See our Refund & Cancellation Policy (/refund-and-cancellation) for full details.`,
      ],
      callout: {
        title: 'Cancel Subscriptions Separately',
        body: 'Always cancel active Google Play or website subscriptions independently so you are not billed on the next renewal date.',
      },
    },
    {
      id: 'what-happens-to-messages-and-content',
      number: 11,
      title: 'What Happens to Messages and User Content?',
      paragraphs: [
        `When your account is deleted, your public profile and profile photographs are removed from the platform. Messages you sent to other users may either be deleted or anonymized (removing your profile link and active identity) depending on our active messaging architecture, while copies that another user saved or screenshotted outside ${C.appName} cannot be deleted by us.`,
        `Messages or user content linked to an active safety investigation, abuse report, or lawful preservation request may be retained strictly as needed for safety and legal compliance.`,
      ],
    },
    {
      id: 'how-to-download-personal-data',
      number: 12,
      title: 'How to Download Personal Data',
      paragraphs: [
        `If you would like a copy or summary of your personal data before deleting your account, please submit a data access request before confirming permanent deletion—once your account is deleted, we will no longer be able to generate a copy of removed profile data.`,
        `To request your personal data, email ${C.privacyContactEmail} from your registered email address with the subject line "Personal Data Request — Mevvi" and include your Mevvi username and registered mobile number for identity verification.`,
      ],
    },
    {
      id: 'contact-support',
      number: 13,
      title: 'Contact Support',
      paragraphs: [
        `If you experience any difficulty deleting your account or have questions about data erasure, please contact our support or privacy team:`,
      ],
      bullets: [
        `Account & General Support Email: ${C.supportEmail}`,
        `Privacy & Data Deletion Email: ${C.privacyContactEmail}`,
        `Grievance Officer: ${C.grievanceOfficerName} (${C.grievanceOfficerEmail})`,
        `Operator: ${C.legalCompanyName}, ${C.registeredBusinessAddress}`,
      ],
    },
  ],
};

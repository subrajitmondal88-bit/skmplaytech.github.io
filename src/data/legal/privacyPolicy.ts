import {
  LEGAL_ROUTES,
  MEVVI_LEGAL_CONFIG,
  type LegalPageDocument,
} from '../../config/mevviLegalConfig';

const routeMeta = LEGAL_ROUTES.find((r) => r.slug === 'privacy-policy')!;
const C = MEVVI_LEGAL_CONFIG;

export const PRIVACY_POLICY_DOCUMENT: LegalPageDocument = {
  meta: routeMeta,
  title: 'Privacy Policy',
  introduction: `This Privacy Policy explains how ${C.legalCompanyName} ("we", "us", or "our") collects, uses, stores, processes, shares, and protects personal information when you use ${C.appName} (our ${C.appCategory.toLowerCase()} ${C.platforms}). We are committed to being transparent about how your personal data is handled and how you can exercise control over your privacy.`,
  sections: [
    {
      id: 'introduction',
      number: 1,
      title: 'Introduction',
      paragraphs: [
        `${C.appName} is a friendship and dating platform designed to help adults discover new people, build friendships, and form meaningful connections across our Android application and website. Our initial target market is ${C.primaryMarket}, with the possibility of expanding internationally in the future.`,
        `This Privacy Policy applies to all personal information processed by ${C.legalCompanyName} in connection with your ${C.appName} account, profile, communications, website visits, and customer support requests. It is drafted with consideration of applicable Indian laws, including the Information Technology Act, 2000 (and applicable rules notified thereunder) and the Digital Personal Data Protection Act, 2023 (to the extent notified and brought into force).`,
        `By creating an account or using ${C.appName}, you acknowledge that you have read and understood this Privacy Policy. If you do not agree with the practices described here, please do not use ${C.appName}.`,
      ],
    },
    {
      id: 'information-we-collect',
      number: 2,
      title: 'Information We Collect',
      paragraphs: [
        `Depending on the features you choose to use on the ${C.appName} Android app or website, we may collect personal information directly from you, automatically through your device, or through optional permissions you grant. Specifically, we may collect the following categories of information:`,
      ],
      bullets: [
        'Name: Your first name, display name, or full name provided during registration or profile setup.',
        'Username: The unique handle or identifier you select to identify your account on Mevvi.',
        'Email address: Used for account registration, login verification, service notifications, and support communications.',
        'Mobile number: Used for account verification, security alerts, account recovery, or login authentication where enabled.',
        'Date of birth: Used to verify that you meet our minimum age requirement (18+ years) and, where applicable, to display your age.',
        'Gender, if collected: Optional or profile-related gender information you choose to provide to personalize discovery and matching preferences.',
        'Profile photographs: Images you upload to represent yourself on your Mevvi profile.',
        'Bio and personal information: Written profile descriptions, lifestyle prompts, and personal details you voluntarily add to your profile.',
        'Interests and preferences: Hobbies, connection preferences, discovery filters, and matching criteria you select.',
        'Messages and conversations: Text messages, media, and communications you exchange with other users through Mevvi.',
        'User-generated content: Prompts, comments, reports, feedback, and other content you submit or share on the platform.',
        'Device information: Hardware model, operating system version, app version, language settings, screen resolution, and device identifiers necessary for app functionality and security.',
        'IP address and log information: Internet Protocol (IP) address, access timestamps, diagnostic crash reports, feature interaction logs, and referral URLs.',
        'Approximate or precise location, if enabled: Geographic location data collected only if you grant location permissions or provide a city/region to enable nearby discovery.',
      ],
    },
    {
      id: 'how-we-use-your-information',
      number: 3,
      title: 'How We Use Your Information',
      paragraphs: [
        `We process your personal information only for specific, lawful, and transparent purposes necessary to operate and improve ${C.appName}:`,
      ],
      bullets: [
        'Account creation and authentication: Registering your account, verifying your identity, and preventing duplicate or underage registrations.',
        'Profile presentation and discovery: Displaying your chosen profile details to other users and suggesting relevant connections based on your preferences and interests.',
        'Messaging and communication: Delivering messages and notifications between connected users.',
        'Platform safety and moderation: Detecting, investigating, and preventing spam, impersonation, scams, harassment, abusive content, and violations of our Terms & Conditions and Community Guidelines.',
        'Customer support and grievance handling: Responding to your support inquiries, safety complaints, account deletion requests, and statutory grievances.',
        'Service reliability and improvements: Troubleshooting technical issues, maintaining infrastructure performance, and understanding how core features are used.',
        'Legal and regulatory compliance: Fulfilling lawful requests from courts, law enforcement, or regulatory authorities and enforcing our legal rights.',
      ],
    },
    {
      id: 'profile-visibility-and-sharing',
      number: 4,
      title: 'Profile Visibility and Information Shared With Other Users',
      paragraphs: [
        `Because ${C.appName} is a social discovery, friendship, and dating platform, certain profile information is designed to be visible to other registered users so they can discover and connect with you. It is important to understand clearly what is visible to others and what remains private.`,
        `Information that is public or visible to other Mevvi users typically includes: your display name or username, profile photographs, bio and profile prompts, selected interests, calculated age (derived from your date of birth, where displayed), gender (if you choose to display it), and general location/city or approximate distance (if you enable location-based discovery).`,
        `Information that remains private and is NOT displayed publicly on your profile includes: your email address, mobile number, account password or authentication credentials, full date of birth (beyond any displayed age), IP address, technical device logs, payment transaction records, safety reports you submit, and private messages outside the intended conversation participants.`,
        `Managing your privacy settings: You can edit or remove optional profile fields, update profile photographs, adjust discovery or visibility controls where available in the app settings, block specific users so they can no longer view your profile or contact you, or revoke device permissions (such as location, camera, or notifications) directly in your Android device settings or web browser settings. Please remember not to include sensitive personal details—such as your home address, financial details, or personal phone number—inside your public bio or profile photos.`,
      ],
    },
    {
      id: 'messaging-and-communication-privacy',
      number: 5,
      title: 'Messaging and Communication Privacy',
      paragraphs: [
        `Messages you send on ${C.appName} are visible to you and the recipient(s) of the conversation. You should exercise caution when sharing personal, financial, or intimate information in messages, as other users may save, screenshot, or copy conversations outside our control.`,
        `We do NOT claim that ${C.appName} messages are end-to-end encrypted or that your usage is completely anonymous. To maintain platform safety, investigate user reports, detect spam or abuse, and comply with lawful obligations, ${C.appName} systems and authorized safety reviewers may process or review reported conversations and relevant metadata in accordance with our Community Guidelines and applicable law.`,
      ],
      callout: {
        title: 'Transparency Note on Encryption & Anonymity',
        body: `${C.appName} does not represent that communications are end-to-end encrypted or anonymous unless a specific feature is formally implemented, independently verified, and expressly documented in an updated version of this Privacy Policy.`,
      },
    },
    {
      id: 'location-and-permission-usage',
      number: 6,
      title: 'Location and Permission Usage',
      paragraphs: [
        `To deliver specific features on the ${C.appName} Android application and website, we may request access to device permissions. Granting optional permissions is your choice, and core account access does not require permissions unrelated to the feature you are using:`,
      ],
      bullets: [
        'Location permission (approximate or precise, if enabled): Used to help suggest nearby connections or show general city/region information. You may disable or downgrade location access at any time in your Android settings.',
        'Photos, media, and camera access: Requested only when you choose to upload profile photographs or share media.',
        'Notifications permission: Used to alert you about new connections, messages, or important account/security updates. You may turn off push notifications in app or device settings.',
      ],
    },
    {
      id: 'cookies-and-tracking',
      number: 7,
      title: 'Cookies and Tracking Technologies',
      paragraphs: [
        `When you visit the ${C.appName} website, we may use essential cookies, local browser storage, and similar technologies to remember display preferences (such as theme selection), maintain session integrity, protect against unauthorized access, and understand website performance.`,
        `If optional analytics or non-essential cookies are introduced in the future, we will update this Privacy Policy and provide appropriate notice and consent choices where required by law. You can manage or clear cookies and local storage at any time through your browser settings, though disabling essential storage may affect certain website features.`,
      ],
    },
    {
      id: 'third-party-services-and-sharing',
      number: 8,
      title: 'Third-Party Services and Data Sharing',
      paragraphs: [
        `We do not sell your personal information. We share personal information only in limited circumstances necessary to operate ${C.appName} or fulfill legal duties:`,
      ],
      bullets: [
        `Infrastructure and service providers: We may engage trusted third-party providers for hosting, data storage (${C.cloudStorageDetails}), email or SMS verification delivery, crash diagnostics, or customer support—strictly under contractual obligations to handle data solely on our instructions. Specific active processors: [LIST_VERIFIED_THIRD_PARTY_PROCESSORS_BEFORE_LAUNCH].`,
        `Payment processing partners: If paid features or subscriptions are offered, billing is handled by Google Play Billing (for Android app purchases) or ${C.paymentGatewayName} (for website purchases), subject to their respective privacy policies.`,
        'Safety, fraud prevention, and legal compliance: We may disclose information when required by applicable law, court order, subpoena, or lawful government request, or when reasonably necessary to protect the safety, rights, or property of our users, the public, or Mevvi.',
        'Business transfers: In the event of a merger, acquisition, restructuring, or sale of assets, personal data may be transferred subject to confidentiality obligations and prior notice where required by law.',
      ],
    },
    {
      id: 'payment-and-transaction-information',
      number: 9,
      title: 'Payment and Transaction Information',
      paragraphs: [
        `Where paid features or subscriptions are offered on ${C.appName}, payment card details, UPI credentials, or billing instruments are processed directly by the applicable payment partner (such as Google Play Billing on Android or ${C.paymentGatewayName} on the website) rather than stored as raw payment credentials on ${C.appName} servers.`,
        `We may receive and store limited transaction metadata—such as transaction identifiers, purchase date, subscription status, billing platform, and refund status—solely to activate purchased features, prevent billing fraud, resolve payment disputes, and comply with accounting and tax laws. For full billing and refund details, please review our Refund & Cancellation Policy.`,
      ],
    },
    {
      id: 'data-storage-and-security',
      number: 10,
      title: 'Data Storage and Security',
      paragraphs: [
        `Personal data collected by ${C.appName} is stored using infrastructure configured at: ${C.cloudStorageDetails}. Before public launch, ${C.legalCompanyName} will verify and disclose exact server regions and hosting arrangements here.`,
        `We seek to implement reasonable administrative, technical, and physical safeguards appropriate to the nature of the personal data we process to protect against unauthorized access, accidental loss, alteration, or disclosure. However, no internet transmission or electronic storage method is completely secure, and we cannot guarantee absolute security. We do not claim specific third-party security certifications unless formally obtained and verified.`,
      ],
    },
    {
      id: 'data-retention',
      number: 11,
      title: 'Data Retention',
      paragraphs: [
        `We retain your personal information only for as long as necessary to provide ${C.appName} to you, fulfill the purposes described in this Privacy Policy, resolve disputes, maintain platform safety, and comply with applicable legal, accounting, or regulatory obligations.`,
        `General account retention timeframe: ${C.dataRetentionPeriod}. When you request account deletion, we initiate deletion and/or anonymization of eligible personal data within ${C.deletionProcessingTimeline}, subject to verified identity checks and limited legal or safety retention exceptions described in our Account Deletion FAQ.`,
      ],
    },
    {
      id: 'user-privacy-rights',
      number: 12,
      title: 'User Privacy Rights',
      paragraphs: [
        `Subject to applicable law (including applicable provisions of India's Digital Personal Data Protection Act, 2023 once commenced, and applicable laws in any international jurisdictions where Mevvi operates), you may have the following rights regarding your personal information:`,
      ],
      bullets: [
        'Right to access and summary: Request confirmation of whether we process your personal data and obtain a summary or copy of your personal data.',
        'Right to correction and updating: Correct inaccurate or incomplete personal information directly in your profile settings or by contacting us.',
        'Right to erasure / account deletion: Request deletion of your account and eligible personal data via the in-app deletion settings or our Account Deletion page (/account-deletion).',
        'Right to withdraw consent: Withdraw consent for optional processing (such as location permissions or promotional notifications) at any time, without affecting the lawfulness of prior processing.',
        'Right to grievance redressal: Raise concerns or complaints with our Grievance Officer using the contact details in Section 16.',
      ],
      callout: {
        title: 'How to Submit a Data Access, Correction, or Deletion Request',
        body: `To request a copy of your personal data, ask for data correction, or inquire about deletion, contact ${C.privacyContactEmail} from your registered email address with your Mevvi username and clear details of your request. For account deletion, you may also follow the steps on our dedicated Account Deletion page (/account-deletion). We may require identity verification before fulfilling any request to protect your account from unauthorized access.`,
      },
    },
    {
      id: 'childrens-privacy',
      number: 13,
      title: "Children's Privacy and Age Restrictions",
      paragraphs: [
        `${C.appName} is strictly intended for adults aged 18 years and older (or the higher age of legal majority in your jurisdiction, if applicable). We do not knowingly collect, solicit, or maintain personal information from anyone under 18 years of age.`,
        `If we learn or reasonably suspect that a user is under 18, we will promptly restrict or terminate the account and delete associated personal data in accordance with applicable law. If you believe a minor has registered on ${C.appName}, please report the profile immediately in the app or notify us at ${C.privacyContactEmail} or ${C.grievanceOfficerEmail}.`,
      ],
    },
    {
      id: 'international-data-transfers',
      number: 14,
      title: 'International Data Transfers',
      paragraphs: [
        `${C.appName} is initially launched for users in ${C.primaryMarket}, with potential future availability in international markets. Depending on our verified hosting providers (${C.cloudStorageDetails}) and service partners, your personal information may be processed in India or transferred to jurisdictions outside your state or country of residence.`,
        `Whenever cross-border data transfers occur, we will comply with applicable Indian data protection restrictions and take reasonable steps to ensure that transferred data remains protected under appropriate contractual and technical safeguards.`,
      ],
    },
    {
      id: 'changes-to-privacy-policy',
      number: 15,
      title: 'Changes to This Privacy Policy',
      paragraphs: [
        `We may update this Privacy Policy periodically to reflect changes in our features, operational practices, service providers, or applicable legal requirements. When we make updates, we will revise the "Last Updated" date at the top of this page and, for material changes, provide reasonable notice through the ${C.appName} app, website, or your registered email address where appropriate.`,
        `Continued use of ${C.appName} after an updated Privacy Policy takes effect indicates your acknowledgement of the revised policy to the extent permitted by law.`,
      ],
    },
    {
      id: 'contact-and-grievance-redressal',
      number: 16,
      title: 'Contact and Grievance Redressal',
      paragraphs: [
        `If you have questions about this Privacy Policy, wish to exercise your privacy rights, or need to raise a grievance under applicable Indian law (including the Information Technology Act, 2000, applicable IT Rules, or applicable provisions of the Digital Personal Data Protection Act, 2023), please contact us using the details below:`,
      ],
      bullets: [
        `Entity / Operator Name: ${C.legalCompanyName}`,
        `Registered Business Address: ${C.registeredBusinessAddress}`,
        `Privacy Inquiries Email: ${C.privacyContactEmail}`,
        `General Support Email: ${C.supportEmail}`,
        `Grievance Officer Name: ${C.grievanceOfficerName}`,
        `Grievance Officer Email: ${C.grievanceOfficerEmail}`,
        `Grievance Officer Postal Address: ${C.grievanceOfficerAddress}`,
        `Expected Acknowledgement Timeframe: ${C.grievanceAcknowledgementTime} (subject to applicable statutory timelines)`,
        `Expected Resolution Timeframe: ${C.grievanceResolutionTime} (subject to applicable statutory timelines)`,
      ],
    },
  ],
};

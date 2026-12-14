import {
  LEGAL_ROUTES,
  MEVVI_LEGAL_CONFIG,
  type LegalPageDocument,
} from '../../config/mevviLegalConfig';

const routeMeta = LEGAL_ROUTES.find((r) => r.slug === 'terms-and-conditions')!;
const C = MEVVI_LEGAL_CONFIG;

export const TERMS_AND_CONDITIONS_DOCUMENT: LegalPageDocument = {
  meta: routeMeta,
  title: 'Terms & Conditions',
  introduction: `These Terms & Conditions ("Terms") govern your access to and use of the ${C.appName} ${C.platforms} operated by ${C.legalCompanyName}. Please read these Terms carefully before creating an account or using ${C.appName}.`,
  sections: [
    {
      id: 'introduction',
      number: 1,
      title: 'Introduction',
      paragraphs: [
        `${C.appName} is a ${C.appCategory.toLowerCase()} platform enabling adults to discover new people, make friends, communicate, and build meaningful relationships. These Terms form a legally binding agreement between you ("User", "you", or "your") and ${C.legalCompanyName} ("we", "us", or "our").`,
        `These Terms incorporate by reference our Privacy Policy (/privacy-policy), Content & Community Guidelines (/community-guidelines), Refund & Cancellation Policy (/refund-and-cancellation), and Account Deletion FAQ (/account-deletion).`,
      ],
    },
    {
      id: 'acceptance-of-terms',
      number: 2,
      title: 'Acceptance of Terms',
      paragraphs: [
        `By downloading, accessing, registering on, or using the ${C.appName} Android application or website, you confirm that you have read, understood, and agreed to be bound by these Terms and all incorporated policies.`,
        `If you do not agree to any portion of these Terms, you must immediately stop using ${C.appName} and, if you hold an account, initiate account deletion.`,
      ],
    },
    {
      id: 'eligibility-and-minimum-age',
      number: 3,
      title: 'Eligibility and Minimum Age',
      paragraphs: [
        `To register for or use ${C.appName}, you represent and warrant that:`,
      ],
      bullets: [
        'You are at least 18 years of age (or have reached the age of legal majority in your jurisdiction, whichever is higher).',
        'You are legally competent to enter into a binding contract under the Indian Contract Act, 1872 and any applicable local laws.',
        'You are not prohibited from using our services under applicable laws, court orders, or prior permanent termination from Mevvi.',
        'You have not been convicted of a felony, sexual offence, violent crime, or offence involving harm to minors, to the extent permitted to be represented under applicable law.',
      ],
    },
    {
      id: 'account-registration',
      number: 4,
      title: 'Account Registration',
      paragraphs: [
        `To access core features of ${C.appName}, you must register an account using accurate, current, and truthful information—such as a valid email address, mobile number, date of birth, and display details.`,
        `You may maintain only one active personal account on ${C.appName} unless expressly authorized by us in writing. Creating duplicate accounts to evade a suspension, block, or restriction is strictly prohibited.`,
      ],
    },
    {
      id: 'account-security',
      number: 5,
      title: 'Account Security',
      paragraphs: [
        `You are solely responsible for maintaining the confidentiality of your login credentials, one-time passwords (OTPs), and access devices, and for all activity conducted through your account.`,
        `You agree not to share, sell, transfer, or rent your account to any other person. If you suspect unauthorized access or a security compromise, you must notify us promptly at ${C.supportEmail}.`,
      ],
    },
    {
      id: 'user-profiles',
      number: 6,
      title: 'User Profiles',
      paragraphs: [
        `Your ${C.appName} profile must accurately represent you as a real individual. Photographs you upload must depict you (where presented as your profile photo), and your bio, age, and profile details must not intentionally deceive other users.`,
        `We reserve the right to review, reject, remove, or request verification of profile photos or profile text that violate our Content & Community Guidelines or appear misleading, explicit, or infringing.`,
      ],
    },
    {
      id: 'acceptable-platform-usage',
      number: 7,
      title: 'Acceptable Platform Usage',
      paragraphs: [
        `You agree to use ${C.appName} strictly for lawful, personal, non-commercial social discovery, friendship, and dating purposes in full compliance with these Terms and our Content & Community Guidelines.`,
        `You must treat all community members with dignity and respect, honour personal boundaries, and immediately stop contacting anyone who asks you to stop or who disconnects from you.`,
      ],
    },
    {
      id: 'matching-and-connecting',
      number: 8,
      title: 'Matching and Connecting With Other Users',
      paragraphs: [
        `${C.appName} provides tools to discover profiles and express interest in connecting with other users. Discovery order, recommendations, and connection features may evolve over time as we improve the platform.`,
        `We do not guarantee that you will receive a specific number of matches, replies, friendships, or relationships, nor do we verify the personal intentions, compatibility, or offline conduct of every user.`,
      ],
    },
    {
      id: 'messaging-and-communication',
      number: 9,
      title: 'Messaging and Communication',
      paragraphs: [
        `Messaging tools on ${C.appName} are provided to facilitate respectful conversations between connected users. Sending unsolicited commercial promotions, spam links, explicit material without consent, threats, or abusive language is prohibited.`,
        `You acknowledge that messages may be reported by recipients and reviewed by our moderation systems or safety team in accordance with our Privacy Policy and Community Guidelines.`,
      ],
    },
    {
      id: 'user-responsibilities',
      number: 10,
      title: 'User Responsibilities',
      paragraphs: [
        `You are solely responsible for your interactions with other users, both inside ${C.appName} and in any off-platform communications or in-person meetings. ${C.legalCompanyName} does not routinely conduct criminal background checks, marital-status checks, or universal identity verification on all users unless explicitly stated for a specific verified feature.`,
        `Offline meeting caution: If you choose to meet another user in person, you do so entirely at your own judgement and risk. Always take practical safety precautions—such as meeting in a well-lit public place, informing a trusted friend or family member of your plans, arranging your own transportation, and never sending money or sharing sensitive financial or home-address details with people you meet online.`,
      ],
      callout: {
        title: 'Important Safety Reminder',
        body: `${C.appName} cannot control what happens outside the app or website. Always verify comfort and safety independently before sharing off-platform contact details or meeting anyone in person.`,
      },
    },
    {
      id: 'prohibited-activities',
      number: 11,
      title: 'Prohibited Activities',
      paragraphs: [
        `You agree NOT to engage in any of the following activities on or through ${C.appName}:`,
      ],
      bullets: [
        'Using the platform if you are under 18 years of age or soliciting minors in any manner.',
        'Soliciting money, financial transfers, UPI payments, investments, cryptocurrency, gifts, or commercial favours from other users.',
        'Using bots, scrapers, scripts, automated tools, or reverse-engineering techniques to access, harvest, or copy user profiles or platform data.',
        'Uploading viruses, malware, phishing links, or attempting to disrupt or overload Mevvi servers or security mechanisms.',
        'Promoting commercial products, escort services, prostitution, illegal drugs, gambling, or unlawful schemes.',
        'Circumventing blocks, suspensions, bans, or safety filters.',
      ],
    },
    {
      id: 'fake-profiles-and-impersonation',
      number: 12,
      title: 'Fake Profiles and Impersonation',
      paragraphs: [
        `Creating fake identities ("catfishing"), using another person's photographs without permission, pretending to be a celebrity, public figure, or ${C.appName} representative, or misrepresenting your age or identity is strictly prohibited.`,
        `Accounts found to involve impersonation or fabricated identities are subject to immediate suspension or permanent termination, and may be reported to appropriate authorities where unlawful conduct is involved.`,
      ],
    },
    {
      id: 'harassment-and-abuse',
      number: 13,
      title: 'Harassment and Abuse',
      paragraphs: [
        `${C.appName} maintains zero tolerance for harassment, bullying, stalking, blackmail, extortion, hate speech, threats of violence, sexual harassment, or non-consensual sharing of private or intimate content.`,
        `Any user engaging in abusive behaviour—whether on ${C.appName} or demonstrably connected to interactions originating on ${C.appName}—may have their account restricted, suspended, or permanently terminated.`,
      ],
    },
    {
      id: 'intellectual-property-rights',
      number: 14,
      title: 'Intellectual Property Rights',
      paragraphs: [
        `All rights, title, and interest in and to the ${C.appName} application, website, software code, design, interface elements, trademarks, logos, and original text (excluding User-Generated Content) belong to ${C.legalCompanyName} or its licensors and are protected under applicable Indian and international intellectual property laws.`,
        `We grant you a limited, revocable, non-exclusive, non-transferable licence to access and use ${C.appName} solely for personal, non-commercial use in compliance with these Terms. You may not copy, modify, distribute, sell, or create derivative works from our platform without prior written permission.`,
      ],
    },
    {
      id: 'user-generated-content-licence',
      number: 15,
      title: 'User-Generated Content Ownership and Licence',
      paragraphs: [
        `You retain ownership of the photographs, bio text, messages, and other content ("User Content") you upload or submit to ${C.appName}. You confirm that you own or hold all necessary rights and permissions to share your User Content and that it does not infringe any third-party copyright, trademark, privacy, or publicity right.`,
        `By posting or transmitting User Content on ${C.appName}, you grant ${C.legalCompanyName} a worldwide, non-exclusive, royalty-free, transferable, sublicensable licence to host, store, reproduce, display, format, and moderate such User Content solely as necessary to operate, display, improve, and secure ${C.appName}. This licence ends when your User Content or account is deleted, except to the extent retained for legal, safety, backup, or shared-conversation continuity purposes described in our Privacy Policy.`,
      ],
    },
    {
      id: 'moderation-and-enforcement',
      number: 16,
      title: 'Moderation and Enforcement',
      paragraphs: [
        `We reserve the right (without assuming an obligation to pre-screen every piece of content) to review user reports, investigate suspected violations, remove or restrict violating content, issue warnings, or limit account features in accordance with our Community Guidelines and applicable Indian intermediary rules (including the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, where applicable).`,
        `Users affected by moderation actions may submit an appeal or grievance as outlined in our Content & Community Guidelines.`,
      ],
    },
    {
      id: 'account-suspension-and-termination',
      number: 17,
      title: 'Account Suspension and Termination',
      paragraphs: [
        `You may stop using ${C.appName} or request permanent account deletion at any time by following the instructions in our Account Deletion FAQ (/account-deletion).`,
        `We may temporarily suspend or permanently terminate your account, with or without prior notice depending on the severity of the issue, if we reasonably determine that you have violated these Terms or our Community Guidelines, posed a safety risk to other users, engaged in fraud, or acted unlawfully. Termination of an account due to policy violations does not entitle a user to a refund except where required by applicable law or payment partner rules.`,
      ],
    },
    {
      id: 'paid-features-and-subscriptions',
      number: 18,
      title: 'Paid Features and Subscription Terms',
      paragraphs: [
        `Core access to ${C.appName} may be offered free of charge, while optional paid features, virtual items, or recurring subscriptions may be made available from time to time. Paid features and subscription terms apply ONLY where a real payment system has been formally implemented and displayed to you prior to checkout.`,
        `Where paid features are offered, prices, applicable taxes (including GST where applicable), billing intervals, and renewal terms will be clearly displayed before you confirm payment. Android in-app purchases are billed through Google Play Billing; website purchases (if enabled) are processed via ${C.paymentGatewayName}. All cancellations and refund requests are governed by our Refund & Cancellation Policy (/refund-and-cancellation).`,
      ],
    },
    {
      id: 'third-party-services',
      number: 19,
      title: 'Third-Party Services',
      paragraphs: [
        `${C.appName} may integrate with or link to third-party services—such as app stores (Google Play), payment gateways, or external websites. We do not control and are not responsible for the content, availability, privacy practices, or terms of third-party services.`,
        `Your use of any third-party service is governed solely by that third party's terms and policies.`,
      ],
    },
    {
      id: 'disclaimer-of-warranties',
      number: 20,
      title: 'Disclaimer of Warranties',
      paragraphs: [
        `To the fullest extent permitted by applicable law, ${C.appName} is provided on an "AS IS" and "AS AVAILABLE" basis without warranties of any kind, whether express, implied, or statutory—including implied warranties of merchantability, fitness for a particular purpose, uninterrupted availability, or non-infringement.`,
        `We do not warrant that ${C.appName} will always be error-free, uninterrupted, or completely secure, or that any user's profile information or statements are accurate.`,
      ],
    },
    {
      id: 'limitation-of-liability',
      number: 21,
      title: 'Limitation of Liability',
      paragraphs: [
        `To the maximum extent permitted by applicable law, ${C.legalCompanyName}, its directors, officers, employees, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages—including loss of data, emotional distress, or damages arising out of your online or offline interactions with other users.`,
        `Nothing in these Terms excludes or limits any liability that cannot lawfully be excluded or limited under applicable Indian law, including mandatory statutory rights under the Consumer Protection Act, 2019 where applicable. To the extent liability may be lawfully capped, our aggregate liability relating to your use of ${C.appName} shall be limited as permitted by law and verified by legal counsel prior to publication: [LIABILITY_CAP_TO_BE_CONFIRMED_BY_LEGAL_COUNSEL].`,
      ],
    },
    {
      id: 'indemnification',
      number: 22,
      title: 'Indemnification',
      paragraphs: [
        `To the extent permitted by applicable law, you agree to indemnify, defend, and hold harmless ${C.legalCompanyName} and its officers, employees, and representatives from and against any third-party claims, liabilities, damages, losses, or reasonable legal expenses arising directly out of: (a) your User Content; (b) your breach of these Terms or our Community Guidelines; (c) your violation of any law or third-party rights; or (d) your misuse of ${C.appName}.`,
      ],
    },
    {
      id: 'changes-to-terms',
      number: 23,
      title: 'Changes to Terms',
      paragraphs: [
        `We may revise these Terms from time to time to reflect product updates, operational changes, or legal requirements. Updated Terms will be posted on this page with an updated "Last Updated" date, and material changes will be communicated via in-app notice, website banner, or email where appropriate.`,
        `Your continued use of ${C.appName} after updated Terms take effect constitutes acceptance of the revised Terms.`,
      ],
    },
    {
      id: 'governing-law-and-jurisdiction',
      number: 24,
      title: 'Governing Law and Jurisdiction',
      paragraphs: [
        `These Terms and any dispute or claim arising out of or in connection with them or your use of ${C.appName} shall be governed by and construed in accordance with the laws of India, without regard to conflict-of-law principles.`,
        `Subject to mandatory consumer protection jurisdiction provisions under the Consumer Protection Act, 2019 (where applicable), the competent courts located in ${C.jurisdictionCityState} shall have exclusive jurisdiction over disputes arising under these Terms.`,
      ],
    },
    {
      id: 'contact-information',
      number: 25,
      title: 'Contact Information',
      paragraphs: [
        `For questions regarding these Terms & Conditions, legal notices, or grievances, please contact us using the official details below:`,
      ],
      bullets: [
        `Legal Entity: ${C.legalCompanyName}`,
        `Registered Address: ${C.registeredBusinessAddress}`,
        `Support Email: ${C.supportEmail}`,
        `Grievance Officer: ${C.grievanceOfficerName} (${C.grievanceOfficerEmail})`,
      ],
    },
  ],
};

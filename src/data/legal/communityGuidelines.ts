import {
  LEGAL_ROUTES,
  MEVVI_LEGAL_CONFIG,
  type LegalPageDocument,
} from '../../config/mevviLegalConfig';

const routeMeta = LEGAL_ROUTES.find((r) => r.slug === 'community-guidelines')!;
const C = MEVVI_LEGAL_CONFIG;

export const COMMUNITY_GUIDELINES_DOCUMENT: LegalPageDocument = {
  meta: routeMeta,
  title: 'Content & Community Guidelines',
  introduction:
    'Mevvi is built to help people create meaningful connections. We want everyone to feel respected, comfortable and safe while using our platform.',
  sections: [
    {
      id: 'respect-everyone',
      number: 1,
      title: 'Respect Everyone',
      paragraphs: [
        `Every person on ${C.appName} deserves kindness, dignity, and clear consent. Treat others the way you expect to be treated—both when you feel a spark and when a connection is not right for you.`,
        `If someone declines your invitation, stops replying, or sets a boundary, respect their choice immediately without insults, pressure, or retaliation.`,
      ],
    },
    {
      id: 'authentic-profiles',
      number: 2,
      title: 'Authentic Profiles',
      paragraphs: [
        `Genuine connections start with honesty. Use real, recent photos of yourself and provide truthful profile details.`,
      ],
      bullets: [
        'Prohibited example: Uploading stock images, celebrity photos, AI-generated faces presented as your real identity, or someone else’s photos.',
        'Prohibited example: Misrepresenting your age (especially pretending to be 18+ when underage) or creating deceptive parody profiles.',
      ],
    },
    {
      id: 'no-harassment-or-bullying',
      number: 3,
      title: 'No Harassment or Bullying',
      paragraphs: [
        `We do not tolerate repeated unwanted contact, insults, body-shaming, intimidation, stalking, or coordinated targeting of any user.`,
      ],
      bullets: [
        'Prohibited example: Sending angry or demeaning messages after someone unmatches or declines to share their phone number.',
        'Prohibited example: Creating new accounts to message someone who has already blocked you.',
      ],
    },
    {
      id: 'no-hate-speech-or-discrimination',
      number: 4,
      title: 'No Hate Speech or Discrimination',
      paragraphs: [
        `Content or behaviour that attacks, degrades, or incites hatred against individuals or groups based on religion, caste, race, ethnicity, nationality, region, language, gender, sexual orientation, disability, or medical condition is strictly prohibited.`,
      ],
      bullets: [
        'Prohibited example: Using slurs, hateful bios, or derogatory stereotypes directed at any community or identity group.',
      ],
    },
    {
      id: 'no-threats-or-violence',
      number: 5,
      title: 'No Threats or Violence',
      paragraphs: [
        `Never threaten, encourage, or depict physical harm, violence, self-harm, suicide, or weapons intimidation.`,
      ],
      bullets: [
        'Prohibited example: Threatening to show up at someone’s home or workplace, threatening physical harm, or sharing graphic violent imagery.',
      ],
    },
    {
      id: 'no-sexual-exploitation',
      number: 6,
      title: 'No Sexual Exploitation',
      paragraphs: [
        `${C.appName} strictly prohibits sexual assault, coercion, sextortion, commercial sexual services, prostitution, escort solicitation, or trafficking of any kind.`,
      ],
      bullets: [
        'Prohibited example: Offering or requesting paid sexual encounters, pressuring someone into intimate acts, or blackmailing a user with private photos.',
      ],
    },
    {
      id: 'no-minor-safety-violations',
      number: 7,
      title: 'No Minor Safety Violations',
      paragraphs: [
        `${C.appName} is strictly for adults aged 18 and older. We have absolute zero tolerance for child sexual abuse material (CSAM), child sexual exploitation and abuse (CSAE), grooming, or any profile belonging to or targeting anyone under 18.`,
        `Do not upload photos of unaccompanied minors or share any content that endangers children. Suspected minor-safety violations result in immediate account termination and may be escalated to relevant law enforcement authorities as required by law.`,
      ],
    },
    {
      id: 'no-scams-or-financial-fraud',
      number: 8,
      title: 'No Scams or Financial Fraud',
      paragraphs: [
        `Attempting to deceive users for money, gifts, personal credentials, or financial gain is strictly forbidden.`,
      ],
      bullets: [
        'Prohibited example: Asking matches for emergency UPI transfers, bank deposits, gift cards, mobile recharges, or loan assistance.',
        'Prohibited example: Promoting fake cryptocurrency, trading schemes, "guaranteed return" investments, or phishing links.',
      ],
    },
    {
      id: 'no-spam-or-fake-engagement',
      number: 9,
      title: 'No Spam or Fake Engagement',
      paragraphs: [
        `Do not use ${C.appName} to send repetitive promotional messages, drive traffic to external commercial sites, sell products, or run automated bots and fake engagement rings.`,
      ],
      bullets: [
        'Prohibited example: Copy-pasting promotional links, referral spam, or automated bulk messages to dozens of profiles.',
      ],
    },
    {
      id: 'no-impersonation',
      number: 10,
      title: 'No Impersonation',
      paragraphs: [
        `Do not pretend to be another real person, an organization, a public figure, or an employee or moderator of ${C.appName} or ${C.brandName}.`,
      ],
    },
    {
      id: 'no-sharing-private-information',
      number: 11,
      title: 'No Sharing Private Information Without Consent',
      paragraphs: [
        `Respect everyone's privacy. Never publish or distribute another person's private details ("doxxing") without their explicit consent.`,
      ],
      bullets: [
        'Prohibited example: Posting someone’s phone number, home address, workplace, Aadhaar/government ID, financial details, or private conversation screenshots to shame or expose them.',
      ],
    },
    {
      id: 'no-non-consensual-intimate-content',
      number: 12,
      title: 'No Non-Consensual Intimate Content',
      paragraphs: [
        `Sharing, requesting under pressure, or threatening to distribute explicit, nude, or intimate images or videos without clear consent—including unsolicited explicit messages or "revenge" sharing—is strictly prohibited and violates Indian law.`,
      ],
    },
    {
      id: 'no-illegal-activities',
      number: 13,
      title: 'No Illegal Activities',
      paragraphs: [
        `You may not use ${C.appName} to facilitate, promote, or coordinate any activity that violates applicable Indian laws or local laws where you reside—including illegal narcotics, weapons, fraud, extortion, or cyber offences.`,
      ],
    },
    {
      id: 'no-misleading-content',
      number: 14,
      title: 'No Misleading Content',
      paragraphs: [
        `Do not share intentionally fabricated claims, deceptive health or financial claims, manipulated media intended to defraud users, or false safety reports designed to harm an innocent user's account.`,
      ],
    },
    {
      id: 'respect-copyright-and-ip',
      number: 15,
      title: 'Respect Copyright and Intellectual Property',
      paragraphs: [
        `Only upload photos, text, and media that you created or have clear permission to use. Do not post copyrighted artwork, watermarked photography, or third-party trademarks without authorization.`,
      ],
    },
    {
      id: 'safe-communication',
      number: 16,
      title: 'Safe Communication',
      paragraphs: [
        `Keep conversations inside ${C.appName} while getting to know someone new. Be cautious of anyone who immediately pushes you to move to another messaging app, asks for personal identity documents, or requests financial help.`,
        `Trust your instincts: if a conversation feels uncomfortable, manipulative, or overly rushed, disengage, block the user, and report the behaviour.`,
      ],
    },
    {
      id: 'offline-meeting-safety',
      number: 17,
      title: 'Offline Meeting Safety',
      paragraphs: [
        `If you decide to meet someone you connected with on ${C.appName} in person, always prioritize your personal safety:`,
      ],
      bullets: [
        'Meet in a busy, well-lit public location—never at a private residence or isolated area on early meetings.',
        'Tell a trusted friend or family member who you are meeting, where you are going, and when you expect to return.',
        'Arrange your own transportation to and from the meeting so you can leave freely at any time.',
        'Keep your phone charged, watch your food and drinks, and never leave personal belongings unattended.',
        'Never feel pressured to share your home address, workplace schedule, or financial details before you have built genuine trust.',
      ],
    },
    {
      id: 'reporting-and-blocking-users',
      number: 18,
      title: 'Reporting and Blocking Users',
      paragraphs: [
        `Your reports help keep ${C.appName} welcoming and safe for everyone. Reports are treated confidentially and are not shared with the reported user.`,
      ],
      bullets: [
        'How to report a profile: Open the user’s profile, tap the options menu (three dots or safety icon), select "Report Profile", choose the relevant reason, and submit any helpful context.',
        'How to report a message: Open the conversation, tap and hold (or open the message options menu on) the offending message, select "Report Message", choose the category, and submit.',
        'How to block another user: Open the user’s profile or chat options menu and select "Block User". Once blocked, that user can no longer view your profile or send you messages on Mevvi.',
        `How to submit a safety complaint outside the app: If you cannot access the app, have an urgent safety concern, or need to share additional evidence, email ${C.supportEmail} or our Grievance Officer at ${C.grievanceOfficerEmail} with the username, screenshots (if available), and date/time of the incident. In an immediate real-world emergency, always contact local police or emergency services first.`,
      ],
    },
    {
      id: 'moderation-and-investigation',
      number: 19,
      title: 'Moderation and Investigation',
      paragraphs: [
        `When a report or safety signal is received, our moderation processes review relevant profile content, reported messages, and account history against these Guidelines and our Terms & Conditions.`,
        `Moderation review timelines depend on report volume and severity (estimated review window: ${C.moderationResponseTime}, subject to applicable statutory obligations for urgent complaints). To protect user privacy, we may not be able to disclose specific enforcement details taken against another user's account.`,
      ],
    },
    {
      id: 'warnings-and-account-restrictions',
      number: 20,
      title: 'Warnings and Account Restrictions',
      paragraphs: [
        `For minor or first-time non-severe violations, we may remove violating content, issue an official warning, or temporarily restrict specific features (such as messaging or profile visibility) while advising you on what needs to change.`,
      ],
    },
    {
      id: 'temporary-suspension',
      number: 21,
      title: 'Temporary Suspension',
      paragraphs: [
        `Repeated violations, ignoring prior warnings, or moderate policy breaches may result in a temporary suspension of your ${C.appName} account. During a suspension, your profile is hidden and you cannot access messaging or discovery features.`,
      ],
    },
    {
      id: 'permanent-account-termination',
      number: 22,
      title: 'Permanent Account Termination',
      paragraphs: [
        `Severe violations—including minor safety offences, sexual exploitation, credible threats of violence, non-consensual intimate content, financial scams, impersonation, hate speech, or repeated policy breaches—will result in permanent account termination and prevention from creating new accounts.`,
      ],
    },
    {
      id: 'appeals-and-grievance-process',
      number: 23,
      title: 'Appeals and Grievance Process',
      paragraphs: [
        `If you believe your content was removed or your account was warned, suspended, or terminated by mistake, you may submit an appeal for human review:`,
      ],
      bullets: [
        `Step 1: Send an email to ${C.supportEmail} (or ${C.grievanceOfficerEmail} for formal grievances) from the email address registered to your Mevvi account.`,
        'Step 2: Include your Mevvi username, registered mobile number (if applicable), the date of the enforcement notice, and a clear, respectful explanation of why you believe the decision should be reconsidered.',
        `Step 3: Our review team or Grievance Officer (${C.grievanceOfficerName}) will acknowledge and review your appeal within applicable timelines (acknowledgement placeholder: ${C.grievanceAcknowledgementTime}; resolution placeholder: ${C.grievanceResolutionTime}) and notify you of the final outcome.`,
      ],
    },
  ],
};

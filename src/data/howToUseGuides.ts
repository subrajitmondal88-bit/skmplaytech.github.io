import type { LanguageCode, ProjectConfig } from '../config/portfolioConfig';

export const HOW_TO_USE_BASE_PATH = '/how-to-use';

export interface HowToUseStep {
  title: string;
  description: string;
  tip?: string;
}

export interface HowToUseFaq {
  question: string;
  answer: string;
}

export interface LocalizedHowToUseGuide {
  title: string;
  seoTitle: string;
  seoDescription: string;
  statusNote: string;
  intro: string;
  beforeYouStartHeading: string;
  beforeYouStart: string[];
  stepsHeading: string;
  steps: HowToUseStep[];
  tipsHeading: string;
  tips: string[];
  faqHeading: string;
  faqs: HowToUseFaq[];
  supportNote: string;
}

export interface AppHowToUseGuide {
  appId: ProjectConfig['id'];
  slug: ProjectConfig['id'];
  path: string;
  relatedBlogPath: string;
  relatedLabel: string;
  locales: Record<LanguageCode, LocalizedHowToUseGuide>;
}

export interface HowToUseUiLabels {
  eyebrow: string;
  indexHeading: string;
  indexSubtitle: string;
  openGuide: string;
  allGuides: string;
  backToProducts: string;
  readArticle: string;
  viewAppDetails: string;
  quickStepsLabel: string;
  fullGuideButton: string;
  cardButtonLabel: string;
  stepPrefix: string;
  stepsPlural: string;
  tipLabel: string;
  supportHeading: string;
  supportEmailLabel: string;
  previousGuide: string;
  nextGuide: string;
  indexSeoTitle: string;
  indexSeoDescription: string;
}

export const HOW_TO_USE_UI_LABELS: Record<LanguageCode, HowToUseUiLabels> = {
  en: {
    eyebrow: 'Official App Guides',
    indexHeading: 'How to Use SKM PLAY TECH Apps.',
    indexSubtitle:
      'Step-by-step guides showing how to set up and use ParentStat, Epaisa Task App, Mevvi — Make Friend Online, StitchBook, and QRStudio.',
    openGuide: 'Open Guide',
    allGuides: 'All Guides',
    backToProducts: 'Back to Products',
    readArticle: 'Read Blog Article',
    viewAppDetails: 'Product Details',
    quickStepsLabel: 'How to Use (Quick Start)',
    fullGuideButton: 'Open Full How-to-Use Guide',
    cardButtonLabel: 'How to Use',
    stepPrefix: 'Step',
    stepsPlural: 'steps',
    tipLabel: 'Tip',
    supportHeading: 'Need Help Using This App?',
    supportEmailLabel: 'Email Support',
    previousGuide: 'Previous App Guide',
    nextGuide: 'Next App Guide',
    indexSeoTitle: 'How to Use Guides — ParentStat, Epaisa, Mevvi, StitchBook & QRStudio | SKM PLAY TECH',
    indexSeoDescription:
      'Official step-by-step How to Use guides for every SKM PLAY TECH Android app: ParentStat, Epaisa Task App, Mevvi — Make Friend Online, StitchBook, and QRStudio.',
  },
  bn: {
    eyebrow: 'অফিশিয়াল অ্যাপ গাইড',
    indexHeading: 'SKM PLAY TECH অ্যাপ ব্যবহারের নিয়ম।',
    indexSubtitle:
      'ParentStat, Epaisa Task App, Mevvi — Make Friend Online, StitchBook এবং QRStudio কীভাবে সেটআপ ও ব্যবহার করবেন তার সহজ ধাপভিত্তিক গাইড।',
    openGuide: 'গাইড খুলুন',
    allGuides: 'সব গাইড',
    backToProducts: 'প্রোডাক্টে ফিরুন',
    readArticle: 'ব্লগ আর্টিকেল পড়ুন',
    viewAppDetails: 'বিস্তারিত দেখুন',
    quickStepsLabel: 'ব্যবহারের নিয়ম (দ্রুত শুরু)',
    fullGuideButton: 'সম্পূর্ণ ব্যবহারের গাইড দেখুন',
    cardButtonLabel: 'ব্যবহারের নিয়ম',
    stepPrefix: 'ধাপ',
    stepsPlural: 'টি ধাপ',
    tipLabel: 'টিপস',
    supportHeading: 'এই অ্যাপ ব্যবহারে সাহায্য লাগবে?',
    supportEmailLabel: 'ইমেইল সাপোর্ট',
    previousGuide: 'আগের অ্যাপ গাইড',
    nextGuide: 'পরের অ্যাপ গাইড',
    indexSeoTitle: 'অ্যাপ ব্যবহারের গাইড — SKM PLAY TECH',
    indexSeoDescription:
      'ParentStat, Epaisa Task App, Mevvi, StitchBook এবং QRStudio ব্যবহারের ধাপভিত্তিক গাইড।',
  },
  hi: {
    eyebrow: 'ऑफिशियल ऐप गाइड',
    indexHeading: 'SKM PLAY TECH ऐप्स कैसे इस्तेमाल करें।',
    indexSubtitle:
      'ParentStat, Epaisa Task App, Mevvi — Make Friend Online, StitchBook और QRStudio को सेटअप और इस्तेमाल करने की आसान स्टेप-बाय-स्टेप गाइड।',
    openGuide: 'गाइड खोलें',
    allGuides: 'सभी गाइड्स',
    backToProducts: 'प्रोडक्ट्स पर जाएं',
    readArticle: 'ब्लॉग लेख पढ़ें',
    viewAppDetails: 'पूरी जानकारी',
    quickStepsLabel: 'कैसे इस्तेमाल करें (क्विक स्टार्ट)',
    fullGuideButton: 'पूरी How to Use गाइड खोलें',
    cardButtonLabel: 'How to Use',
    stepPrefix: 'स्टेप',
    stepsPlural: 'स्टेप्स',
    tipLabel: 'टिप',
    supportHeading: 'इस ऐप को इस्तेमाल करने में मदद चाहिए?',
    supportEmailLabel: 'ईमेल सपोर्ट',
    previousGuide: 'पिछली ऐप गाइड',
    nextGuide: 'अगली ऐप गाइड',
    indexSeoTitle: 'How to Use गाइड्स — SKM PLAY TECH',
    indexSeoDescription:
      'ParentStat, Epaisa Task App, Mevvi, StitchBook और QRStudio इस्तेमाल करने की पूरी स्टेप-बाय-स्टेप गाइड।',
  },
};

export const APP_HOW_TO_USE_GUIDES: readonly AppHowToUseGuide[] = [
  {
    appId: 'epaisa',
    slug: 'epaisa',
    path: `${HOW_TO_USE_BASE_PATH}/epaisa`,
    relatedBlogPath: '/blog/epaisa-task-app-guide',
    relatedLabel: 'Epaisa Task App Guide',
    locales: {
      en: {
        title: 'How to Use Epaisa Task App',
        seoTitle: 'How to Use Epaisa Task App — Step-by-Step Guide | SKM PLAY TECH',
        seoDescription:
          'Learn how Epaisa Task App (Coming Soon) works — complete daily tasks, track coins in your built-in wallet, and monitor referral rewards.',
        statusNote: 'Status: Coming Soon — no external download link is live yet.',
        intro:
          'Epaisa Task App is designed so everyday Android users can complete structured daily activities, collect coins in one clear wallet, and monitor referrals without clutter.',
        beforeYouStartHeading: 'Before You Start',
        beforeYouStart: [
          'Epaisa Task App is currently in the Coming Soon stage; official launch links will appear only on skmplaytech.bond.',
          'An Android smartphone with a stable internet connection is required to sync tasks and wallet balances.',
          'Avoid downloading unofficial third-party APK files claiming to be Epaisa Task App.',
        ],
        stepsHeading: 'Step-by-Step Usage Flow',
        steps: [
          {
            title: 'Create or Sign In to Your Account',
            description:
              'After the official release, open Epaisa Task App and sign in using your verified account details to sync your dashboard and coin wallet securely.',
            tip: 'Use the same email consistently so your task history and wallet stay linked.',
          },
          {
            title: 'Open the Daily Task Dashboard',
            description:
              'Browse available tasks grouped clearly inside the main feed. Each card displays instructions, completion requirements, and the exact coin value up front.',
          },
          {
            title: 'Complete a Task & Track Verification',
            description:
              'Follow the steps inside a task card carefully and submit. The task status moves cleanly between active, pending verification, and completed.',
          },
          {
            title: 'Check Your Built-In Coin Wallet',
            description:
              'Open the Coin Wallet screen to inspect every earned coin credit, bonus entry, and chronological balance update in one transparent ledger.',
          },
          {
            title: 'Share Referrals & Monitor Status',
            description:
              'Share your personal referral code with friends and review referral verification progress inside the referral panel powered by Firebase checks.',
          },
        ],
        tipsHeading: 'Important Notes',
        tips: [
          'Read each task’s instruction box before starting so verification succeeds smoothly.',
          'Duplicate or spam referral accounts are filtered automatically to keep rewards fair.',
          'Check skmplaytech.bond/blog/epaisa-task-app-guide for launch announcements.',
        ],
        faqHeading: 'Frequently Asked Questions',
        faqs: [
          {
            question: 'Is Epaisa Task App available to download right now?',
            answer:
              'Not yet. Epaisa Task App is marked Coming Soon while final testing and backend verification wrap up.',
          },
          {
            question: 'Where will the official download link be published?',
            answer:
              'Only on skmplaytech.bond once the app is ready for public release.',
          },
        ],
        supportNote: 'Questions about Epaisa Task App? Contact SKM PLAY TECH at skmplaytech@gmail.com.',
      },
      bn: {
        title: 'Epaisa Task App কীভাবে ব্যবহার করবেন',
        seoTitle: 'Epaisa Task App ব্যবহারের নিয়ম | SKM PLAY TECH',
        seoDescription:
          'Epaisa Task App (শীঘ্রই আসছে) কীভাবে ব্যবহার করবেন — ডেইলি টাস্ক, কয়েন ওয়ালেট ও রেফারেল রিওয়ার্ড।',
        statusNote: 'স্ট্যাটাস: শীঘ্রই আসছে — এখন কোনো ডাউনলোড লিংক লাইভ নেই।',
        intro:
          'Epaisa Task App এমনভাবে তৈরি করা হয়েছে যাতে ব্যবহারকারীরা সহজে ডেইলি টাস্ক সম্পূর্ণ করে বিল্ট-ইন ওয়ালেটে কয়েন ও রেফারেল রিওয়ার্ড ট্র্যাক করতে পারেন।',
        beforeYouStartHeading: 'শুরু করার আগে',
        beforeYouStart: [
          'Epaisa Task App বর্তমানে শীঘ্রই আসছে পর্যায়ে রয়েছে; অফিশিয়াল লিংক শুধুমাত্র skmplaytech.bond-এ দেওয়া হবে।',
          'টাস্ক ও ওয়ালেট সিঙ্ক করতে Android ফোন ও ইন্টারনেট সংযোগ প্রয়োজন।',
          'কোনো অবিশ্বস্ত থার্ড-পার্টি APK ডাউনলোড করবেন না।',
        ],
        stepsHeading: 'ধাপভিত্তিক ব্যবহারের নিয়ম',
        steps: [
          {
            title: 'অ্যাকাউন্ট তৈরি বা সাইন ইন করুন',
            description: 'অফিশিয়াল রিলিজের পর অ্যাপ খুলে আপনার ভেরিফায়েড অ্যাকাউন্ট দিয়ে সাইন ইন করুন।',
          },
          {
            title: 'ডেইলি টাস্ক ড্যাশবোর্ড খুলুন',
            description: 'প্রতিটি টাস্ক কার্ডে নিয়ম, সময় ও কত কয়েন পাবেন তা পরিষ্কারভাবে দেখা যাবে।',
          },
          {
            title: 'টাস্ক সম্পূর্ণ করুন ও স্ট্যাটাস দেখুন',
            description: 'নির্দেশনা মেনে কাজ শেষ করে সাবমিট করুন; পেন্ডিং ও কমপ্লিট স্ট্যাটাস সাথে সাথে দেখা যাবে।',
          },
          {
            title: 'বিল্ট-ইন কয়েন ওয়ালেট চেক করুন',
            description: 'ওয়ালেট স্ক্রিনে আপনার প্রতিটি অর্জিত কয়েন ও বোনাসের হিসাব তারিখসহ দেখতে পাবেন।',
          },
          {
            title: 'রেফারেল কোড শেয়ার করুন',
            description: 'নিজের রেফারেল কোড বন্ধুদের সাথে শেয়ার করে রেফারেল হিস্টোরি থেকে স্ট্যাটাস দেখুন।',
          },
        ],
        tipsHeading: 'গুরুত্বপূর্ণ টিপস',
        tips: [
          'প্রতিটি টাস্ক শুরু করার আগে তার শর্তাবলি ভালোভাবে পড়ুন।',
          'ভুয়া বা ডুপ্লিকেট রেফারেল স্বয়ংক্রিয়ভাবে বাদ দেওয়া হয়।',
        ],
        faqHeading: 'সাধারণ প্রশ্ন',
        faqs: [
          {
            question: 'Epaisa Task App কি এখন ডাউনলোড করা যাবে?',
            answer: 'না, এটি এখন Coming Soon পর্যায়ে রয়েছে। অফিশিয়াল লঞ্চ হলে skmplaytech.bond-এ জানানো হবে।',
          },
        ],
        supportNote: 'কোনো প্রশ্ন থাকলে skmplaytech@gmail.com-এ ইমেইল করুন।',
      },
      hi: {
        title: 'Epaisa Task App कैसे इस्तेमाल करें',
        seoTitle: 'Epaisa Task App कैसे इस्तेमाल करें | SKM PLAY TECH',
        seoDescription:
          'Epaisa Task App (जल्द आ रहा है) कैसे काम करता है — डेली टास्क, कॉइन वॉलेट और रेफरल रिवॉर्ड्स।',
        statusNote: 'स्टेटस: जल्द आ रहा है — अभी कोई डाउनलोड लिंक लाइव नहीं है।',
        intro:
          'Epaisa Task App को इस तरह बनाया जा रहा है कि यूज़र्स आसानी से डेली टास्क पूरे कर सकें, कॉइन वॉलेट देख सकें और रेफरल रिवॉर्ड ट्रैक कर सकें।',
        beforeYouStartHeading: 'शुरू करने से पहले',
        beforeYouStart: [
          'Epaisa Task App अभी Coming Soon स्थिति में है; ऑफिशियल लिंक केवल skmplaytech.bond पर दिया जाएगा।',
          'टास्क और वॉलेट सिंक करने के लिए Android फोन और इंटरनेट कनेक्शन ज़रूरी है।',
          'किसी भी अनऑफिशियल या थर्ड-पार्टी APK फाइल से बचें।',
        ],
        stepsHeading: 'स्टेप-बाय-स्टेप उपयोग विधि',
        steps: [
          {
            title: 'अकाउंट बनाएं या साइन इन करें',
            description: 'ऑफिशियल रिलीज़ के बाद ऐप खोलें और अपने वेरिफाइड अकाउंट से लॉग इन करें।',
          },
          {
            title: 'डेली टास्क डैशबोर्ड खोलें',
            description: 'हर टास्क कार्ड पर नियम और मिलने वाले कॉइन की संख्या साफ़-साफ़ लिखी मिलेगी।',
          },
          {
            title: 'टास्क पूरा करें और स्टेटस देखें',
            description: 'निर्देश के अनुसार टास्क पूरा करके सबमिट करें और डैशबोर्ड में वेरिफिकेशन स्टेटस देखें।',
          },
          {
            title: 'इन-ऐप कॉइन वॉलेट चेक करें',
            description: 'वॉलेट स्क्रीन पर हर अर्जित कॉइन और बोनस का पूरा हिसाब क्रम से दिखेगा।',
          },
          {
            title: 'रेफरल कोड शेयर करें',
            description: 'अपना रेफरल कोड दोस्तों को भेजें और रेफरल हिस्ट्री से स्टेटस ट्रैक करें।',
          },
        ],
        tipsHeading: 'ज़रूरी टिप्स',
        tips: [
          'टास्क शुरू करने से पहले उसकी सभी शर्तें ध्यान से पढ़ें।',
          'स्पैम या डुप्लीकेट रेफरल Firebase जांच द्वारा रोक दिए जाते हैं।',
        ],
        faqHeading: 'अक्सर पूछे जाने वाले सवाल',
        faqs: [
          {
            question: 'क्या Epaisa Task App अभी डाउनलोड किया जा सकता है?',
            answer: 'नहीं, यह अभी Coming Soon चरण में है। लॉन्च होते ही अपडेट skmplaytech.bond पर मिलेगा।',
          },
        ],
        supportNote: 'किसी भी मदद के लिए skmplaytech@gmail.com पर ईमेल करें।',
      },
    },
  },
  {
    appId: 'mevvi',
    slug: 'mevvi',
    path: `${HOW_TO_USE_BASE_PATH}/mevvi`,
    relatedBlogPath: '/blog/mevvi-make-friend-online-guide',
    relatedLabel: 'Mevvi Overview & Safety',
    locales: {
      en: {
        title: 'How to Use Mevvi — Make Friend Online',
        seoTitle: 'How to Use Mevvi — Make Friend Online | SKM PLAY TECH',
        seoDescription:
          'Step-by-step guide on setting up your Mevvi profile, discovering new friends safely, using block/report controls, and deleting your account anytime.',
        statusNote: 'Status: Upcoming (18+ adult social & friendship Android app).',
        intro:
          'Mevvi — Make Friend Online focuses on clean profiles, comfortable conversations, clear community safety rules, and full user control over privacy and account deletion.',
        beforeYouStartHeading: 'Before You Start',
        beforeYouStart: [
          'Users must be 18+ to register and participate on Mevvi.',
          'Review our Privacy Policy (/mevvi-legal/privacy-policy) and Community Guidelines (/mevvi-legal/community-guidelines) before creating a profile.',
          'Keep your registered email and mobile number accessible for verification and account controls.',
        ],
        stepsHeading: 'Step-by-Step Usage Flow',
        steps: [
          {
            title: 'Create Your Profile',
            description:
              'Sign up inside the Mevvi Android app and add a respectful display name, short bio, and interests while controlling what personal details remain visible.',
          },
          {
            title: 'Discover New Friends Safely',
            description:
              'Browse clean profile cards inside the discovery feed to find people with shared interests without noisy short-video overload.',
          },
          {
            title: 'Start Respectful Conversations',
            description:
              'Use the simple mobile chat screen to say hello and build genuine friendships while following our Community Guidelines.',
          },
          {
            title: 'Use Block & Report Anytime',
            description:
              'If anyone behaves inappropriately, tap Block or Report directly from their profile or chat header so our moderation workflow can review it promptly.',
          },
          {
            title: 'Manage Privacy or Delete Your Account',
            description:
              'Open Settings → Account Settings → Delete Account inside Mevvi (7-step flow), or submit a web deletion request anytime at skmplaytech.bond/mevvi-legal/account-deletion.',
            tip: 'Eligible permanent deletion requests are processed within around 30 days.',
          },
        ],
        tipsHeading: 'Safety Reminders',
        tips: [
          'Never share passwords, OTPs, bank details, or private financial information in chats.',
          'Harassment, impersonation, hate speech, and spam are strictly prohibited.',
          'Visit /mevvi-legal for all 5 official policy documents.',
        ],
        faqHeading: 'Frequently Asked Questions',
        faqs: [
          {
            question: 'How do I permanently delete my Mevvi account?',
            answer:
              'Use the 7-step in-app flow under Settings → Account Settings → Delete Account, or use our web deletion form at /mevvi-legal/account-deletion.',
          },
          {
            question: 'Can minors use Mevvi?',
            answer: 'No. Mevvi is strictly for adults aged 18 and above.',
          },
        ],
        supportNote: 'Privacy, safety, or deletion questions? Email skmplaytech@gmail.com.',
      },
      bn: {
        title: 'Mevvi — Make Friend Online কীভাবে ব্যবহার করবেন',
        seoTitle: 'Mevvi ব্যবহারের নিয়ম ও সেফটি গাইড | SKM PLAY TECH',
        seoDescription:
          'Mevvi প্রোফাইল তৈরি, নিরাপদে বন্ধু খোঁজা, ব্লক/রিপোর্ট ও অ্যাকাউন্ট ডিলিট করার সহজ নিয়ম।',
        statusNote: 'স্ট্যাটাস: আগামী রিলিজ (শুধুমাত্র ১৮+ প্রাপ্তবয়স্কদের জন্য)।',
        intro:
          'Mevvi পরিচ্ছন্ন প্রোফাইল, নিরাপদ কথোপকথন এবং সহজ প্রাইভেসি কন্ট্রোলের মাধ্যমে নতুন বন্ধু বানানোর জন্য তৈরি।',
        beforeYouStartHeading: 'শুরু করার আগে',
        beforeYouStart: [
          'Mevvi ব্যবহার করার জন্য বয়স অবশ্যই ১৮+ হতে হবে।',
          'অ্যাকাউন্ট খোলার আগে Privacy Policy (/mevvi-legal/privacy-policy) এবং Community Guidelines (/mevvi-legal/community-guidelines) পড়ে নিন।',
        ],
        stepsHeading: 'ধাপভিত্তিক ব্যবহারের নিয়ম',
        steps: [
          {
            title: 'আপনার প্রোফাইল তৈরি করুন',
            description: 'অ্যাপে সাইন আপ করে নাম, সংক্ষিপ্ত বায়ো এবং আপনার পছন্দসমূহ যোগ করুন।',
          },
          {
            title: 'নতুন বন্ধু খুঁজুন',
            description: 'পরিষ্কার প্রোফাইল কার্ড ব্রাউজ করে মিল থাকা পছন্দের মানুষদের সাথে পরিচিত হোন।',
          },
          {
            title: 'সম্মানজনকভাবে চ্যাট শুরু করুন',
            description: 'সহজ চ্যাট স্ক্রিন ব্যবহার করে শালীন ও বন্ধুত্বপূর্ণ কথোপকথন শুরু করুন।',
          },
          {
            title: 'প্রয়োজনে ব্লক বা রিপোর্ট করুন',
            description: 'কোনো অস্বস্তিকর আচরণ দেখলে প্রোফাইল বা চ্যাট স্ক্রিন থেকেই সাথে সাথে Block অথবা Report করুন।',
          },
          {
            title: 'অ্যাকাউন্ট ডিলিট বা প্রাইভেসি পরিবর্তন',
            description:
              'Settings → Account Settings → Delete Account ধাপ অনুসরণ করে বা /mevvi-legal/account-deletion পেজ থেকে যেকোনো সময় অ্যাকাউন্ট ডিলিট করতে পারবেন।',
          },
        ],
        tipsHeading: 'নিরাপত্তা টিপস',
        tips: [
          'চ্যাটে কখনো OTP, পাসওয়ার্ড বা ব্যাংক তথ্য শেয়ার করবেন না।',
          'সব ৫টি আইনি নীতিমালা /mevvi-legal পেজে পাওয়া যাবে।',
        ],
        faqHeading: 'সাধারণ প্রশ্ন',
        faqs: [
          {
            question: 'Mevvi অ্যাকাউন্ট কীভাবে স্থায়ীভাবে ডিলিট করব?',
            answer: 'অ্যাপের Settings → Account Settings → Delete Account অথবা /mevvi-legal/account-deletion পেজ থেকে অনুরোধ পাঠাতে পারবেন।',
          },
        ],
        supportNote: 'যেকোনো সেফটি বা প্রাইভেসি সহায়তার জন্য ইমেইল করুন: skmplaytech@gmail.com।',
      },
      hi: {
        title: 'Mevvi — Make Friend Online कैसे इस्तेमाल करें',
        seoTitle: 'Mevvi कैसे इस्तेमाल करें और सेफ्टी गाइड | SKM PLAY TECH',
        seoDescription:
          'Mevvi प्रोफाइल बनाना, सुरक्षित तरीके से नए दोस्त ढूंढना, ब्लॉक/रिपोर्ट और अकाउंट डिलीट करने के स्टेप्स।',
        statusNote: 'स्टेटस: जल्द आ रहा है (केवल 18+ वयस्कों के लिए)।',
        intro:
          'Mevvi को साफ़ प्रोफाइल, आरामदायक बातचीत और स्पष्ट सेफ्टी व प्राइवेसी कंट्रोल के साथ नए दोस्त बनाने के लिए बनाया गया है।',
        beforeYouStartHeading: 'शुरू करने से पहले',
        beforeYouStart: [
          'Mevvi इस्तेमाल करने के लिए आपकी उम्र 18+ होनी चाहिए।',
          'साइन अप करने से पहले Privacy Policy (/mevvi-legal/privacy-policy) और Community Guidelines (/mevvi-legal/community-guidelines) ज़रूर पढ़ें।',
        ],
        stepsHeading: 'स्टेप-बाय-स्टेप उपयोग विधि',
        steps: [
          {
            title: 'अपनी प्रोफाइल बनाएं',
            description: 'Mevvi ऐप में साइन अप करें और नाम, छोटा बायो व अपनी रुचियां जोड़ें।',
          },
          {
            title: 'नए दोस्त खोजें',
            description: 'बिना शोर-शराबे वाले साफ़ प्रोफाइल कार्ड देखकर अपनी पसंद के लोगों से जुड़ें।',
          },
          {
            title: 'सम्मानजनक बातचीत शुरू करें',
            description: 'चैट स्क्रीन खोलें और सामुदायिक नियमों का पालन करते हुए दोस्ताना बातचीत करें।',
          },
          {
            title: 'ज़रूरत पड़ने पर ब्लॉक या रिपोर्ट करें',
            description: 'असभ्य व्यवहार होने पर प्रोफाइल या चैट स्क्रीन से तुरंत Block या Report विकल्प चुनें।',
          },
          {
            title: 'प्राइवेसी मैनेज करें या अकाउंट डिलीट करें',
            description:
              'Settings → Account Settings → Delete Account का उपयोग करें या /mevvi-legal/account-deletion पेज से वेब डिलीशन रिक्वेस्ट भेजें।',
          },
        ],
        tipsHeading: 'सुरक्षा सुझाव',
        tips: [
          'चैट में कभी भी OTP, पासवर्ड या बैंक डिटेल साझा न करें।',
          'सभी 5 नीतियां /mevvi-legal पर उपलब्ध हैं।',
        ],
        faqHeading: 'अक्सर पूछे जाने वाले सवाल',
        faqs: [
          {
            question: 'मैं अपना Mevvi अकाउंट हमेशा के लिए कैसे डिलीट करूं?',
            answer: 'ऐप में Settings → Account Settings → Delete Account से या /mevvi-legal/account-deletion पेज पर जाकर अनुरोध भेज सकते हैं।',
          },
        ],
        supportNote: 'प्राइवेसी या सुरक्षा सवालों के लिए ईमेल करें: skmplaytech@gmail.com।',
      },
    },
  },
  {
    appId: 'stitchbook',
    slug: 'stitchbook',
    path: `${HOW_TO_USE_BASE_PATH}/stitchbook`,
    relatedBlogPath: '/blog/stitchbook-tailoring-shop-app',
    relatedLabel: 'StitchBook Shop Guide',
    locales: {
      en: {
        title: 'How to Use StitchBook',
        seoTitle: 'How to Use StitchBook Tailor Shop App | SKM PLAY TECH',
        seoDescription:
          'Step-by-step guide for tailoring shops and boutiques using StitchBook to save customer measurements, track garment orders, and manage shop billing.',
        statusNote: 'Status: In Development — designed for local tailoring shops and boutiques.',
        intro:
          'StitchBook replaces thick paper registers with fast customer lookup, structured garment measurement templates, delivery calendars, and clear advance/balance billing.',
        beforeYouStartHeading: 'Before You Start',
        beforeYouStart: [
          'Prepare your shop’s standard garment types (blouse, kurti, salwar, shirt, trouser, custom outfit).',
          'Use an Android smartphone comfortable for quick counter entry beside your stitching station.',
        ],
        stepsHeading: 'Step-by-Step Usage Flow',
        steps: [
          {
            title: 'Add a Customer Profile',
            description:
              'Enter the customer’s name and mobile number once. Returning customers can be searched instantly by name or phone number.',
          },
          {
            title: 'Select Garment Type & Save Measurements',
            description:
              'Pick a garment template and fill in exact length, sleeve, shoulder, waist, and custom fitting notes so nothing gets smudged or lost.',
          },
          {
            title: 'Create an Order with Delivery Date',
            description:
              'Attach special styling notes (collar, piping, lining, zip) and assign a pickup deadline so urgent festival orders appear at the top.',
          },
          {
            title: 'Update Stitching Status',
            description:
              'Move orders cleanly from Received → Cutting → Stitching → Finishing → Ready for Pickup as work progresses.',
          },
          {
            title: 'Track Billing, Advance & Balance',
            description:
              'Record total stitching cost, fabric add-ons, advance cash/UPI payments, and remaining balance due on delivery.',
          },
        ],
        tipsHeading: 'Shop Workflow Tips',
        tips: [
          'Attach collar, lining, and piping notes directly inside the order card instead of loose paper slips.',
          'Review the due-date list every morning during wedding or festival rush.',
        ],
        faqHeading: 'Frequently Asked Questions',
        faqs: [
          {
            question: 'Will StitchBook work smoothly in shops with weak mobile data?',
            answer:
              'Yes. Fast offline-friendly measurement lookup is one of the core priorities during StitchBook development.',
          },
        ],
        supportNote: 'Want to suggest tailoring features for StitchBook? Email skmplaytech@gmail.com.',
      },
      bn: {
        title: 'StitchBook কীভাবে ব্যবহার করবেন',
        seoTitle: 'StitchBook টেইলরিং অ্যাপ ব্যবহারের নিয়ম | SKM PLAY TECH',
        seoDescription:
          'দোকানের কাস্টমার মাপ, অর্ডার ডেলিভারি ও বিলিং ম্যানেজ করার জন্য StitchBook ব্যবহারের সহজ ধাপ।',
        statusNote: 'স্ট্যাটাস: উন্নয়নশীল — টেইলরিং শপ ও বুটিকের জন্য তৈরি।',
        intro:
          'StitchBook কাগজের খাতার বদলে কাস্টমার প্রোফাইল, পোশাকের মাপ, ডেলিভারির তারিখ ও বিলিং সহজে মোবাইল থেকেই পরিচালনা করার জন্য তৈরি।',
        beforeYouStartHeading: 'শুরু করার আগে',
        beforeYouStart: [
          'আপনার দোকানের সাধারণ পোশাকের ধরন (ব্লাউজ, কুর্তি, শার্ট, প্যান্ট ইত্যাদি) প্রস্তুত রাখুন।',
          'কাউন্টারে দ্রুত এন্ট্রি করার জন্য একটি Android ফোন ব্যবহার করুন।',
        ],
        stepsHeading: 'ধাপভিত্তিক ব্যবহারের নিয়ম',
        steps: [
          {
            title: 'কাস্টমার প্রোফাইল যোগ করুন',
            description: 'কাস্টমারের নাম ও মোবাইল নম্বর একবার সেভ করে রাখুন; পরে মুহূর্তেই সার্চ করা যাবে।',
          },
          {
            title: 'পোশাকের মাপ সংরক্ষণ করুন',
            description: 'টেমপ্লেট বেছে নিয়ে দৈর্ঘ্য, হাতা, কাঁধ ও কোমরের সঠিক মাপ ডিজিটালি লিখুন।',
          },
          {
            title: 'ডেলিভারির তারিখসহ অর্ডার তৈরি করুন',
            description: 'পাইপিং, কলার বা জিপের বিশেষ নোটসহ ডেলিভারি ডেট সেট করুন।',
          },
          {
            title: 'অর্ডারের স্ট্যাটাস আপডেট করুন',
            description: 'কাজ অনুযায়ী Received → Cutting → Stitching → Ready for Pickup পরিবর্তন করুন।',
          },
          {
            title: 'বিলিং ও বাকি হিসাব রাখুন',
            description: 'মোট চার্জ, অগ্রিম টাকা (ক্যাশ/UPI) এবং বাকি ব্যালেন্স পরিষ্কারভাবে রেকর্ড করুন।',
          },
        ],
        tipsHeading: 'দোকানের জন্য টিপস',
        tips: [
          'উৎসবের ভিড়ে প্রতিদিন সকালে ডেলিভারি ডেট লিস্ট দেখে কাজ সাজান।',
        ],
        faqHeading: 'সাধারণ প্রশ্ন',
        faqs: [
          {
            question: 'ইন্টারনেট দুর্বল থাকলেও কি মাপ দেখা যাবে?',
            answer: 'হ্যাঁ, অফলাইন-বান্ধব দ্রুত মাপ খোঁজার সুবিধা StitchBook-এর অন্যতম প্রধান লক্ষ্য।',
          },
        ],
        supportNote: 'StitchBook নিয়ে পরামর্শ পাঠাতে ইমেইল করুন: skmplaytech@gmail.com।',
      },
      hi: {
        title: 'StitchBook कैसे इस्तेमाल करें',
        seoTitle: 'StitchBook टेलर ऐप कैसे इस्तेमाल करें | SKM PLAY TECH',
        seoDescription:
          'टेलरिंग शॉप में कस्टमर नाप, ऑर्डर डिलीवरी डेट और बिलिंग रखने के लिए StitchBook इस्तेमाल करने के स्टेप्स।',
        statusNote: 'स्टेटस: काम जारी है — टेलरिंग शॉप्स और बुटीक के लिए।',
        intro:
          'StitchBook कागज़ के रजिस्टर की जगह मोबाइल पर कस्टमर प्रोफाइल, कपड़ों के नाप, डिलीवरी डेट और बिलिंग संभालने में मदद करता है।',
        beforeYouStartHeading: 'शुरू करने से पहले',
        beforeYouStart: [
          'अपनी दुकान में सिलने वाले कपड़ों के प्रकार (ब्लाउज़, कुर्ती, शर्ट, पैंट आदि) तैयार रखें।',
          'काउंटर पर तेज़ एंट्री के लिए एक Android स्मार्टफोन रखें।',
        ],
        stepsHeading: 'स्टेप-बाय-स्टेप उपयोग विधि',
        steps: [
          {
            title: 'कस्टमर प्रोफाइल जोड़ें',
            description: 'कस्टमर का नाम और मोबाइल नंबर एक बार सेव करें; दोबारा तुरंत सर्च करके निकाल सकते हैं।',
          },
          {
            title: 'कपड़े का नाप सेव करें',
            description: 'सही टेम्पलेट चुनें और लंबाई, बाजू, कंधा व फिटिंग नोट्स साफ-साफ भरें।',
          },
          {
            title: 'डिलीवरी डेट के साथ ऑर्डर बनाएं',
            description: 'कॉलर, पाइपिंग या लाइनिंग के खास निर्देश और डिलीवरी डेट जोड़ें।',
          },
          {
            title: 'सिलाई स्टेटस अपडेट करें',
            description: 'काम आगे बढ़ने पर Received → Cutting → Stitching → Ready for Pickup सेट करें।',
          },
          {
            title: 'एडवांस व बाकी बिलिंग ट्रैक करें',
            description: 'कुल सिलाई चार्ज, एडवांस पेमेंट (कैश/UPI) और डिलीवरी पर बाकी राशि रिकॉर्ड करें।',
          },
        ],
        tipsHeading: 'शॉप टिप्स',
        tips: [
          'शादी और त्योहार के समय हर सुबह ड्यू-डेट लिस्ट चेक करें ताकि कोई ऑर्डर लेट न हो।',
        ],
        faqHeading: 'अक्सर पूछे जाने वाले सवाल',
        faqs: [
          {
            question: 'क्या कम इंटरनेट में भी नाप देखे जा सकेंगे?',
            answer: 'हां, ऑफलाइन-फ्रेंडली तेज़ नाप सर्च StitchBook की मुख्य प्राथमिकता है।',
          },
        ],
        supportNote: 'सुझाव देने के लिए skmplaytech@gmail.com पर ईमेल करें।',
      },
    },
  },
  {
    appId: 'qrstudio',
    slug: 'qrstudio',
    path: `${HOW_TO_USE_BASE_PATH}/qrstudio`,
    relatedBlogPath: '/blog/qrstudio-android-qr-code-app',
    relatedLabel: 'QRStudio App Guide',
    locales: {
      en: {
        title: 'How to Use QRStudio',
        seoTitle: 'How to Use QRStudio Android QR App | SKM PLAY TECH',
        seoDescription:
          'Learn how to generate custom QR codes, style colors safely, export print-ready images, and scan QR labels using QRStudio on Android.',
        statusNote: 'Status: In Development — fast Android QR generator & scanner built with Flutter and Dart.',
        intro:
          'QRStudio puts instant QR code creation, balanced styling, crisp gallery downloads, and a built-in camera scanner inside one clean Android app.',
        beforeYouStartHeading: 'Before You Start',
        beforeYouStart: [
          'No account is needed for generating basic QR codes offline.',
          'Grant camera permission when you open the Scan tab and gallery permission when exporting QR images.',
        ],
        stepsHeading: 'Step-by-Step Usage Flow',
        steps: [
          {
            title: 'Choose What to Encode',
            description:
              'Paste a website URL, plain text message, email address, phone action, or social profile link into the Create tab.',
          },
          {
            title: 'Style Colors with Safe Contrast',
            description:
              'Adjust foreground and background colors to match your brand while keeping strong contrast and clean quiet-zone borders so every camera scans reliably.',
          },
          {
            title: 'Preview & Export Print-Ready Image',
            description:
              'Tap Download to save a crisp high-resolution QR image directly to your Android gallery ready for posters, menus, stickers, or WhatsApp sharing.',
          },
          {
            title: 'Scan Any QR Code Built-In',
            description:
              'Open the Scan tab, point your camera at a printed or screen QR code, and inspect the decoded URL or text clearly before opening it.',
          },
        ],
        tipsHeading: 'Scanning & Print Tips',
        tips: [
          'Test printed QR codes under shop lighting before printing large batches.',
          'Keep dark foreground on a light background for maximum phone camera speed.',
          'Always verify unfamiliar decoded URLs before tapping to open.',
        ],
        faqHeading: 'Frequently Asked Questions',
        faqs: [
          {
            question: 'Does QRStudio work offline?',
            answer: 'Yes. Generating and exporting new QR codes works offline directly on your Android device.',
          },
        ],
        supportNote: 'Need help or want to share feedback on QRStudio? Email skmplaytech@gmail.com.',
      },
      bn: {
        title: 'QRStudio কীভাবে ব্যবহার করবেন',
        seoTitle: 'QRStudio অ্যাপ ব্যবহারের নিয়ম | SKM PLAY TECH',
        seoDescription:
          'QRStudio দিয়ে সহজে কিউআর কোড বানানো, রঙ সাজানো, ডাউনলোড এবং স্ক্যান করার সহজ গাইড।',
        statusNote: 'স্ট্যাটাস: উন্নয়নশীল — Flutter ও Dart দিয়ে তৈরি দ্রুত কিউআর অ্যাপ।',
        intro:
          'QRStudio দিয়ে কয়েক সেকেন্ডেই লিংক বা টেক্সটের কিউআর কোড তৈরি, কাস্টমাইজ, ডাউনলোড ও স্ক্যান করতে পারবেন।',
        beforeYouStartHeading: 'শুরু করার আগে',
        beforeYouStart: [
          'কিউআর কোড তৈরি করতে কোনো অ্যাকাউন্ট লাগে না।',
          'স্ক্যান করার সময় ক্যামেরা এবং সেভ করার সময় গ্যালারি পারমিশন দিন।',
        ],
        stepsHeading: 'ধাপভিত্তিক ব্যবহারের নিয়ম',
        steps: [
          {
            title: 'লিংক বা টেক্সট লিখুন',
            description: 'Create ট্যাবে ওয়েবসাইট লিংক, ফোন নম্বর বা টেক্সট পেস্ট করুন।',
          },
          {
            title: 'রঙ ও স্টাইল সাজান',
            description: 'সঠিক কনট্রাস্ট বজায় রেখে ফোরগ্রাউন্ড ও ব্যাকগ্রাউন্ড রঙ পরিবর্তন করুন।',
          },
          {
            title: 'ডাউনলোড ও প্রিন্ট করুন',
            description: 'এক ক্লিকে হাই-রেজোলিউশন ছবি গ্যালারিতে সেভ করে পোস্টার বা মেনুতে ব্যবহার করুন।',
          },
          {
            title: 'বিল্ট-ইন স্ক্যানার দিয়ে স্ক্যান করুন',
            description: 'Scan ট্যাব খুলে কোড স্ক্যান করুন এবং খোলার আগে লিংকটি ভালোভাবে দেখে নিন।',
          },
        ],
        tipsHeading: 'প্রিন্ট ও স্ক্যান টিপস',
        tips: [
          'হালকা ব্যাকগ্রাউন্ডে গাঢ় রঙ রাখলে ক্যামেরা দ্রুত স্ক্যান করতে পারে।',
        ],
        faqHeading: 'সাধারণ প্রশ্ন',
        faqs: [
          {
            question: 'QRStudio কি অফলাইনে কাজ করবে?',
            answer: 'হ্যাঁ, নতুন কিউআর কোড তৈরি ও এক্সপোর্ট অফলাইনেই করা যাবে।',
          },
        ],
        supportNote: 'যেকোনো প্রশ্নে ইমেইল করুন: skmplaytech@gmail.com।',
      },
      hi: {
        title: 'QRStudio कैसे इस्तेमाल करें',
        seoTitle: 'QRStudio ऐप कैसे इस्तेमाल करें | SKM PLAY TECH',
        seoDescription:
          'QRStudio से कस्टम क्यूआर कोड बनाने, कलर सेट करने, डाउनलोड करने और स्कैन करने के आसान स्टेप्स।',
        statusNote: 'स्टेटस: काम जारी है — Flutter और Dart से बना तेज़ Android QR ऐप।',
        intro:
          'QRStudio एक ही हल्के ऐप में तुरंत QR कोड जनरेट, स्टाइल, डाउनलोड और कैमरे से स्कैन करने की सुविधा देता है।',
        beforeYouStartHeading: 'शुरू करने से पहले',
        beforeYouStart: [
          'QR कोड बनाने के लिए किसी अकाउंट की ज़रूरत नहीं है।',
          'स्कैन करने के लिए कैमरा और इमेज सेव करने के लिए गैलरी परमिशन दें।',
        ],
        stepsHeading: 'स्टेप-बाय-स्टेप उपयोग विधि',
        steps: [
          {
            title: 'लिंक या टेक्स्ट डालें',
            description: 'Create टैब में वेबसाइट लिंक, ईमेल, फोन नंबर या टेक्स्ट पेस्ट करें।',
          },
          {
            title: 'साफ़ कॉन्ट्रास्ट के साथ रंग बदलें',
            description: 'अपनी ब्रांडिंग के अनुसार रंग चुनें लेकिन कॉन्ट्रास्ट मजबूत रखें ताकि हर कैमरा आसानी से स्कैन करे।',
          },
          {
            title: 'हाई-रेज़ोल्यूशन इमेज डाउनलोड करें',
            description: 'Download पर टैप करके QR इमेज गैलरी में सेव करें और पोस्टर, स्टिकर या WhatsApp पर शेयर करें।',
          },
          {
            title: 'इन-बिल्ट स्कैनर से स्कैन करें',
            description: 'Scan टैब खोलें और लिंक खोलने से पहले स्क्रीन पर दिखे URL को जांच लें।',
          },
        ],
        tipsHeading: 'जरूरी टिप्स',
        tips: [
          'हल्के बैकग्राउंड पर गहरा QR रंग सबसे तेज़ स्कैन होता है।',
        ],
        faqHeading: 'अक्सर पूछे जाने वाले सवाल',
        faqs: [
          {
            question: 'क्या QRStudio ऑफलाइन काम करता है?',
            answer: 'हां, नया QR कोड बनाना और सेव करना पूरी तरह ऑफलाइन काम करता है।',
          },
        ],
        supportNote: 'फीडबैक या मदद के लिए ईमेल करें: skmplaytech@gmail.com।',
      },
    },
  },
  {
    appId: 'parentstat',
    slug: 'parentstat',
    path: `${HOW_TO_USE_BASE_PATH}/parentstat`,
    relatedBlogPath: '/blog/parentstat-android-parental-monitoring-app',
    relatedLabel: 'ParentStat Full Overview',
    locales: {
      en: {
        title: 'How to Use ParentStat (Parent & Child Setup)',
        seoTitle: 'How to Use ParentStat — 2-Phone Setup & Pairing Guide | SKM PLAY TECH',
        seoDescription:
          'Complete step-by-step setup guide for ParentStat: Google Sign-In, QR pairing, Parent Mode 4-tab monitor, Child Mode protected Calculator, PIN setup, and Android 16/17/18 battery settings.',
        statusNote: 'Status: In Development — transparent 2-phone native Android app (Kotlin & Jetpack Compose).',
        intro:
          'ParentStat connects a Parent phone and Child phone transparently using explicit Google Sign-In, QR pairing, and a persistent "Protected by ParentStat" foreground notification to monitor WhatsApp / WhatsApp Business open-close activity and live internet status.',
        beforeYouStartHeading: 'Before You Start',
        beforeYouStart: [
          'Install ParentStat on both the Parent Android phone and the Child Android phone.',
          'Sign in using Google Sign-In via Jetpack Credential Manager on both devices (anonymous login is disabled).',
          'Keep both phones online during initial pairing so the atomic Firestore WriteBatch claim completes immediately.',
        ],
        stepsHeading: 'Step-by-Step Setup & Daily Usage',
        steps: [
          {
            title: '1. Sign In & Choose Role (Parent Mode vs Child Mode)',
            description:
              'Complete Google Sign-In on each phone. On the guardian phone choose Parent Mode; on the child phone choose Child Mode.',
          },
          {
            title: '2. Create Child Profile & Generate QR / Pairing Code',
            description:
              'In Parent Mode → Profiles, add the child’s name, phone number with country code (or pick from Android Contacts), accent color, target app (WhatsApp, WhatsApp Business, or Both), daily usage limit, and bedtime schedule. Tap to display the unique pairing code and QR code.',
          },
          {
            title: '3. Pair the Child Phone via QR Scan or Manual Code',
            description:
              'On the Child phone, scan the Parent’s QR code using the built-in CameraX + ZXing scanner (supports auto-focus, tap-to-focus, and torch toggle) or enter the pairing code manually. Previously paired devices auto-reconnect when signed back in.',
          },
          {
            title: '4. Grant Required Child Permissions & Reliability Guides',
            description:
              'Enable Usage Access (UsageStatsManager), Notifications (POST_NOTIFICATIONS), and ignore Battery Optimization. Open the auto-detected Android 16/17/18 manufacturer guide (Motorola, Realme, Oppo/OnePlus, Samsung, Xiaomi, Vivo, Nothing, or Pixel) to keep monitoring stable.',
            tip: 'Keep the persistent "Protected by ParentStat — Sharing WhatsApp activity status with parent" notification enabled.',
          },
          {
            title: '5. Set Up Parent PIN & Protected Calculator Screen',
            description:
              'Set a Parent PIN in Parent Mode → Settings. On the Child phone, the locked view presents a working Material-You Calculator with a transparent "ParentStat" label and a Lock button — only the Parent PIN unlocks Child Companion controls, pausing, unpairing, mode switching, or sign out.',
          },
          {
            title: '6. Track Live Activity in Monitor & Timeline Tabs',
            description:
              'Open Monitor to see real-time WhatsApp/Business status, the interactive 12h/24h Clock Activity Canvas, the Child Internet Status Card (Wi-Fi / Mobile Data ON/OFF durations today), and quick Call/SMS buttons. Use Timeline to filter unified logs (All, 5m+, Internet) and check bedtime or daily limit alerts.',
          },
          {
            title: '7. Customize Appearance & App Icon (Optional)',
            description:
              'In Settings, switch System/Light/Dark appearance with smooth circular reveal transition, or pick from 5 branded ParentStat shield icons (Default, Emerald, Graphite, Sky, Light) using the Telegram-style picker and tap Save & Restart App.',
          },
        ],
        tipsHeading: 'Transparency & Security Notes',
        tips: [
          'ParentStat always keeps its app name as "ParentStat" across all 5 icon styles — zero covert app disguising.',
          'All parent and child records are isolated by authenticated UID and validated pairing codes inside strict Cloud Firestore rules.',
          'When internet is disconnected on either phone, a clear offline status banner appears automatically.',
        ],
        faqHeading: 'Frequently Asked Questions',
        faqs: [
          {
            question: 'Does ParentStat work even when WhatsApp "Last Seen" is hidden?',
            answer:
              'Yes. ParentStat reads foreground/background usage events directly via UsageStatsManager on the paired child phone, not WhatsApp’s Last Seen setting.',
          },
          {
            question: 'How do I unlock Child Mode settings on the child phone?',
            answer:
              'Tap the Lock icon in the top bar of the protected Calculator screen and enter your Parent PIN.',
          },
          {
            question: 'What happens if I change the ParentStat app icon?',
            answer:
              'The selected shield style applies via Android activity-alias after tapping Save & Restart App, and the app name always remains "ParentStat".',
          },
        ],
        supportNote: 'Need help pairing or configuring ParentStat? Email skmplaytech@gmail.com.',
      },
      bn: {
        title: 'ParentStat কীভাবে ব্যবহার করবেন (প্যারেন্ট ও চাইল্ড সেটআপ)',
        seoTitle: 'ParentStat ব্যবহারের নিয়ম ও QR পেয়ারিং গাইড | SKM PLAY TECH',
        seoDescription:
          'ParentStat সেটআপ করার সম্পূর্ণ নিয়ম: Google Sign-In, QR পেয়ারিং, Monitor ও Timeline ট্যাব, PIN-সুরক্ষিত ক্যালকুলেটর এবং Android 16/17/18 ব্যাটারি সেটিংস।',
        statusNote: 'স্ট্যাটাস: উন্নয়নশীল — স্বচ্ছ টু-ফোন নেটিভ অ্যান্ড্রয়েড অ্যাপ (Kotlin ও Jetpack Compose)।',
        intro:
          'ParentStat Google Sign-In, QR পেয়ারিং এবং স্থায়ী "Protected by ParentStat" নোটিফিকেশনের মাধ্যমে প্যারেন্ট ও চাইল্ড ফোন যুক্ত করে WhatsApp/WhatsApp Business অ্যাক্টিভিটি ও ইন্টারনেট স্ট্যাটাস দেখায়।',
        beforeYouStartHeading: 'শুরু করার আগে',
        beforeYouStart: [
          'প্যারেন্ট ও চাইল্ড উভয় অ্যান্ড্রয়েড ফোনে ParentStat ইনস্টল করুন।',
          'দুটি ফোনেই Jetpack Credential Manager দিয়ে Google Sign-In করুন।',
          'প্রথম পেয়ারিংয়ের সময় দুটি ফোনেই ইন্টারনেট চালু রাখুন।',
        ],
        stepsHeading: 'ধাপভিত্তিক সেটআপ ও ব্যবহার',
        steps: [
          {
            title: '১. সাইন ইন ও মোড নির্বাচন',
            description: 'অভিভাবকের ফোনে Parent Mode এবং সন্তানের ফোনে Child Mode নির্বাচন করুন।',
          },
          {
            title: '২. চাইল্ড প্রোফাইল ও QR কোড তৈরি',
            description: 'Parent Mode → Profiles-এ নাম, ফোন নম্বর, WhatsApp/Business সিলেক্ট, ডেইলি লিমিট ও বেডটাইম সেট করে QR/পেয়ারিং কোড জেনারেট করুন।',
          },
          {
            title: '৩. QR স্ক্যান বা কোড দিয়ে পেয়ারিং',
            description: 'Child ফোনের CameraX + ZXing স্ক্যানার দিয়ে QR স্ক্যান করুন অথবা ম্যানুয়াল কোড দিন।',
          },
          {
            title: '৪. প্রয়োজনীয় পারমিশন ও ব্র্যান্ড গাইড',
            description: 'Usage Access, Notifications ও Battery Optimization সেট করুন এবং স্বয়ংক্রিয় Android 16/17/18 ব্র্যান্ড গাইড অনুসরণ করুন।',
          },
          {
            title: '৫. Parent PIN ও সুরক্ষিত ক্যালকুলেটর স্ক্রিন',
            description: 'Parent Mode → Settings-এ PIN সেট করুন। Child ফোনে লক করা অবস্থায় ক্যালকুলেটর দেখাবে; লক আইকনে PIN দিয়ে কন্ট্রোল খুলতে হবে।',
          },
          {
            title: '৬. Monitor ও Timeline ট্যাবে ট্র্যাক করুন',
            description: 'Monitor-এ ১২/২৪ ঘণ্টার ক্লক ক্যানভাস, ইন্টারনেট ON/OFF সময় ও কল/SMS বাটন দেখুন। Timeline-এ সব লগ ও অ্যালার্ট ফিল্টার করুন।',
          },
          {
            title: '৭. থিম ও ৫টি ParentStat আইকন পরিবর্তন',
            description: 'Settings থেকে থিম এবং ৫টি শিল্ড আইকনের একটি বেছে নিয়ে Save & Restart App চাপুন।',
          },
        ],
        tipsHeading: 'স্বচ্ছতা ও নিরাপত্তা',
        tips: [
          'সব আইকন স্টাইলে অ্যাপের নাম সবসময় "ParentStat" থাকবে।',
          'Firestore সিকিউরিটি রুলস প্রতিটি ফ্যামিলি অ্যাকাউন্টকে আলাদা ও সুরক্ষিত রাখে।',
        ],
        faqHeading: 'সাধারণ প্রশ্ন',
        faqs: [
          {
            question: 'WhatsApp Last Seen লুকানো থাকলেও কি কাজ করে?',
            answer: 'হ্যাঁ, এটি সরাসরি ফোনের UsageStatsManager থেকে ওপেন/ক্লোজ ইভেন্ট পড়ে।',
          },
        ],
        supportNote: 'সেটআপে সাহায্য লাগলে ইমেইল করুন: skmplaytech@gmail.com।',
      },
      hi: {
        title: 'ParentStat कैसे इस्तेमाल करें (पैरेंट व चाइल्ड सेटअप)',
        seoTitle: 'ParentStat कैसे इस्तेमाल करें और QR पेयरिंग गाइड | SKM PLAY TECH',
        seoDescription:
          'ParentStat सेटअप करने की पूरी गाइड: Google Sign-In, QR पेयरिंग, 4-टैब पैरेंट मॉनिटर, PIN-सुरक्षित कैलकुलेटर और Android 16/17/18 बैटरी सेटिंग्स।',
        statusNote: 'स्टेटस: काम जारी है — पारदर्शी टू-फोन नेटिव एंड्रॉइड ऐप (Kotlin व Jetpack Compose)।',
        intro:
          'ParentStat Google Sign-In, QR पेयरिंग और लगातार दिखने वाली "Protected by ParentStat" नोटिफिकेशन के साथ पैरेंट और चाइल्ड फोन जोड़ता है।',
        beforeYouStartHeading: 'शुरू करने से पहले',
        beforeYouStart: [
          'पैरेंट और चाइल्ड दोनों Android फोन में ParentStat इंस्टॉल करें।',
          'दोनों डिवाइस पर Credential Manager के ज़रिए Google Sign-In करें।',
          'पहली बार पेयर करते समय दोनों फोन में इंटरनेट ऑन रखें।',
        ],
        stepsHeading: 'स्टेप-बाय-स्टेप सेटअप व इस्तेमाल',
        steps: [
          {
            title: '1. साइन इन और मोड चुनें',
            description: 'अभिभावक के फोन पर Parent Mode और बच्चे के फोन पर Child Mode चुनें।',
          },
          {
            title: '2. चाइल्ड प्रोफाइल बनाएं और QR कोड पाएं',
            description: 'Parent Mode → Profiles में नाम, नंबर, टारगेट ऐप (WhatsApp / Business / Both), डेली लिमिट व बेडटाइम सेट करें और QR/कोड जनरेट करें।',
          },
          {
            title: '3. QR स्कैन या कोड डालकर पेयर करें',
            description: 'Child फोन पर CameraX + ZXing स्कैनर से QR स्कैन करें या पेयरिंग कोड लिखें। पहले से पेयर्ड फोन अपने आप रीकनेक्ट हो जाते हैं।',
          },
          {
            title: '4. ज़रूरी परमिशन और Android 16/17/18 गाइड',
            description: 'Usage Access, Notifications और Battery Optimization ऑन करें और अपने फोन ब्रांड की गाइड फॉलो करें।',
          },
          {
            title: '5. Parent PIN और सुरक्षित कैलकुलेटर स्क्रीन',
            description: 'Settings से Parent PIN सेट करें। लॉक मोड में वर्किंग कैलकुलेटर दिखेगा; लॉक आइकन से केवल Parent PIN द्वारा ही कंट्रोल्स खुलेंगे।',
          },
          {
            title: '6. Monitor और Timeline टैब देखें',
            description: 'Monitor पर 12h/24h क्लॉक कैनवास, इंटरनेट ON/OFF समय और कॉल/SMS बटन मिलते हैं। Timeline में सारे लॉग्स व अलर्ट्स फिल्टर करें।',
          },
          {
            title: '7. थीम और 5 ParentStat आइकन बदलें',
            description: 'Settings से लाइट/डार्क थीम और 5 में से पसंदीदा आइकन चुनकर Save & Restart App दबाएं।',
          },
        ],
        tipsHeading: 'पारदर्शिता और सुरक्षा',
        tips: [
          'सभी आइकन स्टाइल में ऐप का नाम हमेशा "ParentStat" ही रहेगा।',
          'सख्त Cloud Firestore नियम हर परिवार के डेटा को अलग और सुरक्षित रखते हैं।',
        ],
        faqHeading: 'अक्सर पूछे जाने वाले सवाल',
        faqs: [
          {
            question: 'क्या WhatsApp Last Seen छुपा होने पर भी काम करता है?',
            answer: 'हां, ParentStat सीधे चाइल्ड फोन के UsageStatsManager इवेंट्स पढ़ता है।',
          },
          {
            question: 'चाइल्ड फोन के कंट्रोल्स कैसे अनलॉक करें?',
            answer: 'कैलकुलेटर स्क्रीन के टॉप बार में लॉक आइकन दबाकर अपना Parent PIN डालें।',
          },
        ],
        supportNote: 'सेटअप में मदद चाहिए तो skmplaytech@gmail.com पर ईमेल करें।',
      },
    },
  },
] as const;

export function getHowToUseGuideBySlug(slug: string): AppHowToUseGuide | undefined {
  return APP_HOW_TO_USE_GUIDES.find((guide) => guide.slug === slug);
}

export function getAdjacentHowToUseGuides(slug: string): {
  previous: AppHowToUseGuide | null;
  next: AppHowToUseGuide | null;
} {
  const index = APP_HOW_TO_USE_GUIDES.findIndex((g) => g.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? APP_HOW_TO_USE_GUIDES[index - 1] : null,
    next: index < APP_HOW_TO_USE_GUIDES.length - 1 ? APP_HOW_TO_USE_GUIDES[index + 1] : null,
  };
}

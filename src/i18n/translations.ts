import type {
  LanguageCode,
  LegalPolicyId,
  ProjectConfig,
  ProjectFilterGroup,
  SkillCategoryConfig,
} from '../config/portfolioConfig';

export interface ProjectTranslation {
  name: string;
  category: string;
  status: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  coverNote: string;
}

export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    blog: string;
    skills: string;
    projects: string;
    experience: string;
    contact: string;
    letsTalk: string;
    toggleThemeLight: string;
    toggleThemeDark: string;
    languageLabel: string;
    openMenu: string;
    closeMenu: string;
    skipToContent: string;
  };
  hero: {
    roleKicker: string;
    headlineLead: string;
    headlineRest: string;
    description: string;
    ctaWork: string;
    circleCta: string;
    featuredLabel: string;
    portraitAlt: string;
    identities: string[];
    scrollDown: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    productsLabel: string;
    productsValue: string;
    interestsLabel: string;
    interestsValue: string;
    domainLabel: string;
    emailLabel: string;
    portraitLabel: string;
  };
  skills: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    honestyNote: string;
    categories: Record<SkillCategoryConfig['id'], { title: string; summary: string }>;
  };
  projects: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    filters: Record<ProjectFilterGroup, string>;
    viewProject: string;
    visitWebsite: string;
    featuresHeading: string;
    techHeading: string;
    statusLabel: string;
    categoryLabel: string;
    closeModal: string;
    conceptualPreviewLabel: string;
    emptyFilter: string;
    items: Record<ProjectConfig['id'], ProjectTranslation>;
  };
  focusAreas: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    note: string;
    items: Array<{
      index: string;
      title: string;
      description: string;
    }>;
  };
  journey: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    entries: Array<{
      step: string;
      title: string;
      detail: string;
    }>;
  };
  resume: {
    eyebrow: string;
    heading: string;
    description: string;
    downloadButton: string;
    downloadedNotice: string;
    previewSummaryButton: string;
    summaryModalTitle: string;
    printSummary: string;
    closeSummary: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    supportingText: string;
    directHeading: string;
    socialHeading: string;
    comingSoon: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      submittingButton: string;
      successTitle: string;
      successMessage: string;
      fallbackTitle: string;
      fallbackMessage: string;
      fallbackEmailButton: string;
      errors: {
        nameRequired: string;
        nameShort: string;
        emailRequired: string;
        emailInvalid: string;
        subjectRequired: string;
        subjectShort: string;
        messageRequired: string;
        messageShort: string;
      };
    };
  };
  blog: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    searchPlaceholder: string;
    searchAriaLabel: string;
    allCategories: string;
    readArticle: string;
    backToBlog: string;
    backToHome: string;
    publishedLabel: string;
    keywordsHeading: string;
    noResults: string;
    resetFilters: string;
    previousPost: string;
    nextPost: string;
    relatedProductCta: string;
    articlesCountSuffix: string;
  };
  footer: {
    tagline: string;
    rights: string;
    backToTop: string;
    locationLabel: string;
    locationValue: string;
    legalHeading: string;
    closePolicy: string;
    legal: Record<LegalPolicyId, string>;
  };
}

export const LANGUAGE_OPTIONS: Array<{
  code: LanguageCode;
  nativeLabel: string;
  shortLabel: string;
}> = [
  { code: 'en', nativeLabel: 'English', shortLabel: 'EN' },
  { code: 'bn', nativeLabel: 'বাংলা', shortLabel: 'বাংলা' },
  { code: 'hi', nativeLabel: 'हिन्दी', shortLabel: 'हिन्दी' },
];

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  en: {
    meta: {
      title: 'SKM PLAY TECH — Mobile Apps & Digital Products',
      description:
        'Explore Epaisa Task App, Mevvi — Make Friend Online, StitchBook, and QRStudio — mobile apps and web tools built by SKM PLAY TECH.',
    },
    nav: {
      home: 'Home',
      about: 'About',
      blog: 'Blog',
      skills: 'Tech Stack',
      projects: 'Products',
      experience: 'Product Roadmap',
      contact: 'Contact',
      letsTalk: "Let's Talk",
      toggleThemeLight: 'Switch to light mode',
      toggleThemeDark: 'Switch to black mode',
      languageLabel: 'Select language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      skipToContent: 'Skip to main content',
    },
    hero: {
      roleKicker: 'SKM PLAY TECH · MOBILE APPS & DIGITAL PRODUCTS',
      headlineLead: 'USEFUL',
      headlineRest: 'APPS & DIGITAL PRODUCTS.',
      description:
        'Apps and digital tools built by SKM PLAY TECH — including upcoming Epaisa Task App, Mevvi — Make Friend Online, StitchBook, and QRStudio.',
      ctaWork: 'Explore Products',
      circleCta: "LET'S TALK",
      featuredLabel: 'Featured Products',
      portraitAlt: 'SKM PLAY TECH studio visual',
      identities: ['SKM PLAY TECH', 'Mobile Apps', 'Web Tools', 'Digital Products'],
      scrollDown: 'Scroll to Products section',
    },
    about: {
      eyebrow: 'About SKM PLAY TECH',
      heading: 'Practical Apps Built for Daily Use.',
      paragraphs: [
        'SKM PLAY TECH builds and ships practical mobile apps and lightweight web tools—focused on solving everyday problems without bloated menus.',
        'Every product starts with a clear use case: earning rewards through daily tasks on Epaisa Task App, helping people make friends online through Mevvi, organizing shop orders in StitchBook, or generating quick QR codes in QRStudio.',
        'Our products are engineered hands-on using Flutter, Dart, Kotlin, Firebase, Android Studio, and modern web technologies, with regular improvements across each release.',
        'If you have feedback on any SKM PLAY TECH product or want to collaborate on a new app, reach out anytime.',
      ],
      productsLabel: 'Active Products',
      productsValue: 'Epaisa Task App · Mevvi — Make Friend Online · StitchBook · QRStudio',
      interestsLabel: 'Core Product Stack',
      interestsValue: 'Flutter · Dart · Kotlin · Android Studio · Firebase',
      domainLabel: 'Company',
      emailLabel: 'Email',
      portraitLabel: 'SKM PLAY TECH Studio',
    },
    skills: {
      eyebrow: 'Tech Behind the Products',
      heading: 'Tools Powering SKM PLAY TECH.',
      subtitle:
        'The languages, frameworks, editors, and software tools used to plan, build, and maintain SKM PLAY TECH apps.',
      honestyNote:
        'Technologies and software tools actively used across SKM PLAY TECH mobile apps and web utilities.',
      categories: {
        appDev: {
          title: 'App & Core Programming',
          summary: 'Building Android apps, backend flows, and core software logic.',
        },
        webDev: {
          title: 'Web Apps & Interfaces',
          summary: 'Creating responsive product landing pages and fast browser tools.',
        },
        tools: {
          title: 'Development & Utility Tools',
          summary: 'Daily IDEs, code editors, Android build workflows, and business utility tools.',
        },
        design: {
          title: 'Product UI & Planning',
          summary: 'Designing clear app flows, websites, QR layouts, and product roadmaps.',
        },
      },
    },
    projects: {
      eyebrow: 'SKM PLAY TECH Products',
      heading: 'Apps & Tools Built to Be Used.',
      subtitle:
        'Live applications and upcoming mobile & web products developed by SKM PLAY TECH.',
      filters: {
        all: 'All Products',
        mobile: 'Mobile Apps',
        'web-digital': 'Web Tools',
        concept: 'In Progress',
      },
      viewProject: 'Product Details',
      visitWebsite: 'Visit Live Website',
      featuresHeading: 'What It Does',
      techHeading: 'Built With',
      statusLabel: 'Status',
      categoryLabel: 'Type',
      closeModal: 'Close product details',
      conceptualPreviewLabel: 'Preview artwork — live app screenshots will be updated soon',
      emptyFilter: 'No products in this category yet.',
      items: {
        epaisa: {
          name: 'Epaisa Task App',
          category: 'Mobile Application',
          status: 'Coming Soon',
          shortDescription:
            'An upcoming task-based Android app where users complete quick daily activities, collect coins in a built-in wallet, and track referral rewards from one clean dashboard.',
          fullDescription:
            'Epaisa Task App is an upcoming mobile app by SKM PLAY TECH built to let users complete quick daily tasks, collect coins in a built-in wallet, and manage referral rewards smoothly from a single clean dashboard.',
          features: [
            'Task-based coin earning system',
            'Built-in coin wallet',
            'Referral rewards',
            'Clean user dashboard',
          ],
          coverNote: 'Preview visual for Epaisa Task App.',
        },
        mevvi: {
          name: 'Mevvi — Make Friend Online',
          category: 'Mobile App Product',
          status: 'Upcoming',
          shortDescription:
            'An online friendship and social connection app designed to help people meet new friends online with a clean, welcoming experience.',
          fullDescription:
            'Mevvi — Make Friend Online is designed around helping people discover and connect with new friends online through simple profiles and smooth chat flows—without cluttered feeds.',
          features: [
            'Online friend discovery flow',
            'Clean & friendly user profiles',
            'Simple mobile chat & social screens',
            'Fast, easy onboarding',
          ],
          coverNote: 'Preview visual for Mevvi — Make Friend Online.',
        },
        stitchbook: {
          name: 'StitchBook',
          category: 'Mobile App Concept',
          status: 'In Development',
          shortDescription:
            'A tailoring shop app built to replace paper notebooks with organized customer profiles, garment measurements, order tracking, and shop billing.',
          fullDescription:
            'StitchBook gives tailoring shops a straightforward digital register on mobile—keeping customer contacts, saved garment measurements, active order deadlines, and bills in one place.',
          features: [
            'Customer directory & contact records',
            'Saved garment measurements',
            'Order tracking & delivery dates',
            'Simple shop billing workflow',
          ],
          coverNote: 'Preview visual for StitchBook.',
        },
        qrstudio: {
          name: 'QRStudio',
          category: 'Mobile App',
          status: 'In Development',
          shortDescription:
            'A fast Android QR app for creating, styling, downloading, and scanning QR codes in seconds.',
          fullDescription:
            'QRStudio focuses on speed—generate QR codes for links or text, customize colors and styles, export ready-to-share images, and scan codes right from one simple mobile app.',
          features: [
            'Instant QR code generation',
            'Color & style customization',
            'One-click clean download',
            'Built-in QR code scanner',
          ],
          coverNote: 'Preview visual for QRStudio.',
        },
      },
    },
    focusAreas: {
      eyebrow: 'What SKM PLAY TECH Builds',
      heading: 'Product Categories.',
      subtitle:
        'The core types of apps, web tools, and digital solutions designed and shipped by SKM PLAY TECH.',
      note: 'Focused on practical products built for everyday use.',
      items: [
        {
          index: '01',
          title: 'Android & Flutter Apps',
          description: 'Fast, lightweight mobile apps built with Flutter, Dart, Kotlin, Firebase, and Android Studio.',
        },
        {
          index: '02',
          title: 'Social & Community Apps',
          description: 'Interactive apps like Epaisa Task App and Mevvi — Make Friend Online built for daily engagement.',
        },
        {
          index: '03',
          title: 'Small Business & Utility Tools',
          description: 'Practical digital tools like StitchBook and QRStudio designed to save time.',
        },
        {
          index: '04',
          title: 'Websites & Clean UI',
          description: 'Responsive web interfaces and clear screens built with HTML, CSS, JavaScript, and modern UI craft.',
        },
      ],
    },
    journey: {
      eyebrow: 'Product Roadmap',
      heading: 'How SKM PLAY TECH Products Evolved.',
      subtitle:
        'Key milestones from the first software releases to live and upcoming products under SKM PLAY TECH.',
      entries: [
        {
          step: '01',
          title: 'Designed Epaisa Task App.',
          detail: 'Built the task-based coin earning and wallet rewards experience (Coming Soon).',
        },
        {
          step: '02',
          title: 'Designed Mevvi — Make Friend Online.',
          detail: 'Created the product structure and interface concept for an approachable online friendship app.',
        },
        {
          step: '03',
          title: 'Planned StitchBook for Tailoring Shops.',
          detail: 'Mapped out digital customer records, measurement cards, order tracking, and billing workflows.',
        },
        {
          step: '04',
          title: 'Building QRStudio Mobile App.',
          detail: 'Developing a fast, no-clutter Android app to generate, customize, download, and scan QR codes.',
        },
        {
          step: '05',
          title: 'Growing the SKM PLAY TECH Ecosystem.',
          detail: 'Unifying ongoing apps, upcoming releases, and dedicated user support under SKM PLAY TECH.',
        },
      ],
    },
    resume: {
      eyebrow: 'Company Profile PDF',
      heading: 'Need a Product & Tech Overview?',
      description:
        'Download a clean PDF overview of SKM PLAY TECH products, capabilities, and technical stack.',
      downloadButton: 'Download PDF Profile',
      downloadedNotice: 'SKM_PLAY_TECH_Profile.pdf has been generated and downloaded.',
      previewSummaryButton: 'Quick Preview',
      summaryModalTitle: 'SKM PLAY TECH — Product & Tech Summary',
      printSummary: 'Download PDF',
      closeSummary: 'Close summary',
    },
    contact: {
      eyebrow: 'Contact SKM PLAY TECH',
      heading: 'Questions, Ideas, or Support?',
      supportingText:
        'Have feedback on Epaisa Task App, want to discuss Mevvi or a new app project? Send a message straight to our inbox or reach out on WhatsApp.',
      directHeading: 'Direct Contact',
      socialHeading: 'Social Channels',
      comingSoon: 'Coming Soon',
      form: {
        nameLabel: 'Your Name',
        namePlaceholder: 'Enter your name',
        emailLabel: 'Your Email',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'Product inquiry, feedback, or support',
        messageLabel: 'Message',
        messagePlaceholder: 'Write your message here...',
        submitButton: 'Send Message',
        submittingButton: 'Sending...',
        successTitle: 'Message sent to SKM PLAY TECH.',
        successMessage:
          'Your message has been delivered to skmplaytech@gmail.com. Our team will reply to your email soon.',
        fallbackTitle: 'Open your email app to finish sending.',
        fallbackMessage:
          'Direct delivery was blocked in this browser. Click below to send directly to skmplaytech@gmail.com.',
        fallbackEmailButton: 'Send via Email App',
        errors: {
          nameRequired: 'Please enter your name.',
          nameShort: 'Please enter at least 2 characters.',
          emailRequired: 'Please enter your email address.',
          emailInvalid: 'Please enter a valid email address.',
          subjectRequired: 'Please add a subject.',
          subjectShort: 'Subject should be at least 3 characters.',
          messageRequired: 'Please write your message.',
          messageShort: 'Please include at least 10 characters.',
        },
      },
    },
    blog: {
      eyebrow: 'SKM PLAY TECH Blog & Updates',
      heading: 'Product Guides, App Releases & Tech Notes.',
      subtitle:
        'Official articles from SKM PLAY TECH covering Epaisa Task App, Mevvi — Make Friend Online, StitchBook, QRStudio, and Android app development.',
      searchPlaceholder: 'Search apps, topics, or keywords...',
      searchAriaLabel: 'Search SKM PLAY TECH blog articles',
      allCategories: 'All Articles',
      readArticle: 'Read Article',
      backToBlog: 'All Blog Articles',
      backToHome: 'Back to Home',
      publishedLabel: 'Published',
      keywordsHeading: 'Related Search Topics',
      noResults: 'No articles matched your search. Clear the filter to view all SKM PLAY TECH guides.',
      resetFilters: 'Show All Articles',
      previousPost: 'Previous Article',
      nextPost: 'Next Article',
      relatedProductCta: 'Explore SKM PLAY TECH Products',
      articlesCountSuffix: 'articles',
    },
    footer: {
      tagline: 'SKM PLAY TECH — Mobile Apps & Digital Products.',
      rights: 'All rights reserved.',
      backToTop: 'Back to top',
      locationLabel: 'Location',
      locationValue: 'Nadia, West Bengal, India - 741257',
      legalHeading: 'Legal & Policies',
      closePolicy: 'Close',
      legal: {
        privacy: 'Privacy Policy',
        terms: 'Terms & Conditions',
        guidelines: 'Content & Community Guidelines',
        refund: 'Refund & Cancellations',
        accountDeletion: 'Account Deletion',
      },
    },
  },
  bn: {
    meta: {
      title: 'SKM PLAY TECH — মোবাইল অ্যাপ ও ডিজিটাল প্রোডাক্ট',
      description:
        'Epaisa Task App, Mevvi — Make Friend Online, StitchBook এবং QRStudio — SKM PLAY TECH-এর তৈরি প্রোডাক্টসমূহ।',
    },
    nav: {
      home: 'হোম',
      about: 'সম্পর্কে',
      blog: 'ব্লগ',
      skills: 'প্রযুক্তি',
      projects: 'প্রোডাক্ট',
      experience: 'রোডম্যাপ',
      contact: 'যোগাযোগ',
      letsTalk: 'কথা বলুন',
      toggleThemeLight: 'লাইট মোডে যান',
      toggleThemeDark: 'ব্ল্যাক মোডে যান',
      languageLabel: 'ভাষা নির্বাচন করুন',
      openMenu: 'মেনু খুলুন',
      closeMenu: 'মেনু বন্ধ করুন',
      skipToContent: 'মূল অংশে যান',
    },
    hero: {
      roleKicker: 'SKM PLAY TECH · মোবাইল অ্যাপ ও ডিজিটাল প্রোডাক্ট',
      headlineLead: 'কার্যকর',
      headlineRest: 'অ্যাপ ও ডিজিটাল প্রোডাক্ট।',
      description:
        'SKM PLAY TECH-এর তৈরি মোবাইল অ্যাপ — আসছে Epaisa Task App, Mevvi — Make Friend Online, StitchBook এবং QRStudio।',
      ctaWork: 'প্রোডাক্ট দেখুন',
      circleCta: 'কথা বলুন',
      featuredLabel: 'প্রধান প্রোডাক্ট',
      portraitAlt: 'SKM PLAY TECH স্টুডিও ছবি',
      identities: ['SKM PLAY TECH', 'মোবাইল অ্যাপ', 'ওয়েব টুলস', 'ডিজিটাল প্রোডাক্ট'],
      scrollDown: 'প্রোডাক্ট অংশে নিচে যান',
    },
    about: {
      eyebrow: 'SKM PLAY TECH সম্পর্কে',
      heading: 'দৈনন্দিন ব্যবহারের জন্য কার্যকর অ্যাপ।',
      paragraphs: [
        'SKM PLAY TECH সহজ ও কার্যকর মোবাইল অ্যাপ এবং ওয়েব টুল তৈরি করে—যেগুলো দৈনন্দিন বাস্তব কাজে লাগে।',
        'প্রতিটি প্রোডাক্টের লক্ষ্য স্পষ্ট: Epaisa Task App-এ দৈনিক টাস্ক ও কয়েন রিওয়ার্ড, Mevvi-তে অনলাইনে বন্ধু তৈরি, StitchBook-এ দর্জির দোকানের হিসাব এবং QRStudio-তে দ্রুত কিউআর কোড।',
        'Flutter, Dart, Kotlin, Firebase, Android Studio এবং আধুনিক ওয়েব টুল ব্যবহার করে প্রতিটি প্রোডাক্ট তৈরি ও উন্নত করা হচ্ছে।',
        'যেকোনো SKM PLAY TECH প্রোডাক্ট নিয়ে মতামত বা সাপোর্টের জন্য সরাসরি যোগাযোগ করতে পারেন।',
      ],
      productsLabel: 'সক্রিয় প্রোডাক্ট',
      productsValue: 'Epaisa Task App · Mevvi — Make Friend Online · StitchBook · QRStudio',
      interestsLabel: 'মূল প্রযুক্তি',
      interestsValue: 'Flutter · Dart · Kotlin · Android Studio · Firebase',
      domainLabel: 'কোম্পানি',
      emailLabel: 'ইমেল',
      portraitLabel: 'SKM PLAY TECH স্টুডিও',
    },
    skills: {
      eyebrow: 'প্রোডাক্টের পেছনের প্রযুক্তি',
      heading: 'SKM PLAY TECH-এ ব্যবহৃত টুলস।',
      subtitle: 'SKM PLAY TECH-এর অ্যাপ ও ওয়েব টুল তৈরি করতে যে প্রোগ্রামিং ভাষা এবং সফটওয়্যার ব্যবহার করা হয়।',
      honestyNote: 'SKM PLAY TECH মোবাইল অ্যাপ ও ওয়েব টুল তৈরিতে নিয়মিত ব্যবহৃত প্রযুক্তি।',
      categories: {
        appDev: {
          title: 'অ্যাপ ও কোর প্রোগ্রামিং',
          summary: 'অ্যান্ড্রয়েড অ্যাপ এবং মূল সফটওয়্যার লজিক তৈরি করা।',
        },
        webDev: {
          title: 'ওয়েব অ্যাপ ও ইন্টারফেস',
          summary: 'রেসপনসিভ প্রোডাক্ট পেজ এবং দ্রুত ব্রাউজার টুল তৈরি।',
        },
        tools: {
          title: 'ডেভেলপমেন্ট ও প্রোডাক্ট টুলস',
          summary: 'অ্যান্ড্রয়েড স্টুডিও, কোডিং এডিটর এবং ব্যবসায়িক ইউটিলিটি টুলস।',
        },
        design: {
          title: 'প্রোডাক্ট UI ও পরিকল্পনা',
          summary: 'সহজ অ্যাপ স্ক্রিন, ওয়েব লেআউট এবং কিউআর ডিজাইন।',
        },
      },
    },
    projects: {
      eyebrow: 'SKM PLAY TECH প্রোডাক্টসমূহ',
      heading: 'ব্যবহারের জন্য তৈরি অ্যাপ ও টুলস।',
      subtitle: 'SKM PLAY TECH-এর তৈরি লাইভ অ্যাপ এবং আগামী প্রোডাক্টসমূহ।',
      filters: {
        all: 'সব প্রোডাক্ট',
        mobile: 'মোবাইল অ্যাপ',
        'web-digital': 'ওয়েব টুলস',
        concept: 'কাজ চলছে',
      },
      viewProject: 'বিস্তারিত দেখুন',
      visitWebsite: 'লাইভ ওয়েবসাইট',
      featuresHeading: 'মূল ফিচার',
      techHeading: 'ব্যবহৃত প্রযুক্তি',
      statusLabel: 'অবস্থা',
      categoryLabel: 'ধরন',
      closeModal: 'বন্ধ করুন',
      conceptualPreviewLabel: 'প্রিভিউ ছবি — আসল অ্যাপ স্ক্রিনশট শীঘ্রই যুক্ত হবে',
      emptyFilter: 'এই বিভাগে এখনো কোনো প্রোডাক্ট নেই।',
      items: {
        epaisa: {
          name: 'ই-পয়সা টাস্ক অ্যাপ (Epaisa Task App)',
          category: 'মোবাইল অ্যাপ্লিকেশন',
          status: 'শীঘ্রই আসছে',
          shortDescription:
            'আসন্ন টাস্ক-ভিত্তিক অ্যান্ড্রয়েড অ্যাপ যেখানে সহজ দৈনিক কাজ সম্পন্ন করে বিল্ট-ইন ওয়ালেটে কয়েন আয় এবং রেফারেল বোনাস ট্র্যাক করা যাবে।',
          fullDescription:
            'Epaisa Task App SKM PLAY TECH-এর একটি আসন্ন মোবাইল অ্যাপ যেখানে ব্যবহারকারীরা দ্রুত দৈনিক টাস্ক সম্পন্ন করে ওয়ালেটে কয়েন জমাতে এবং একটি পরিচ্ছন্ন ড্যাশবোর্ড থেকে রেফারেল বোনাস পরিচালনা করতে পারবেন।',
          features: [
            'টাস্ক-ভিত্তিক কয়েন আয়',
            'বিল্ট-ইন কয়েন ওয়ালেট',
            'রেফারেল বোনাস',
            'সহজ ইউজার ড্যাশবোর্ড',
          ],
          coverNote: 'Epaisa Task App প্রিভিউ ছবি।',
        },
        mevvi: {
          name: 'মেভি — অনলাইনে বন্ধু তৈরি করুন (Mevvi — Make Friend Online)',
          category: 'মোবাইল অ্যাপ প্রোডাক্ট',
          status: 'শীঘ্রই আসছে',
          shortDescription:
            'অনলাইনে নতুন মানুষদের সাথে পরিচিত হয়ে বন্ধু তৈরি করার জন্য সহজ ও পরিচ্ছন্ন একটি সোশ্যাল অ্যাপ।',
          fullDescription:
            'Mevvi — Make Friend Online এমন একটি অ্যাপ যেখানে কোনো ঝামেলা ছাড়াই নতুন বন্ধু খুঁজে কথা বলা যাবে।',
          features: [
            'অনলাইনে নতুন বন্ধু খুঁজে পাওয়া',
            'পরিষ্কার ইউজার প্রোফাইল',
            'সহজ মোবাইল চ্যাট স্ক্রিন',
            'দ্রুত অ্যাকাউন্ট শুরু',
          ],
          coverNote: 'Mevvi — Make Friend Online প্রিভিউ ছবি।',
        },
        stitchbook: {
          name: 'স্টিচবুক (StitchBook)',
          category: 'মোবাইল অ্যাপ কনসেপ্ট',
          status: 'উন্নয়নশীল',
          shortDescription:
            'দর্জির দোকানের কাস্টমারের নাম, কাপড়ের মাপ, অর্ডার আর বিল সহজে রাখার মোবাইল অ্যাপ।',
          fullDescription:
            'StitchBook দর্জির দোকানের খাতা-কলমের বদলে ফোনেই গ্রাহকের মাপ, অর্ডার ও বিল রাখার সহজ ব্যবস্থা তৈরি করবে।',
          features: [
            'কাস্টমারের তথ্য সংরক্ষণ',
            'পোশাকের মাপ সেভ রাখা',
            'অর্ডার ও ডেলিভারি ট্র্যাকিং',
            'দোকানের সহজ বিলিং',
          ],
          coverNote: 'StitchBook প্রিভিউ ছবি।',
        },
        qrstudio: {
          name: 'কিউআর স্টুডিও (QRStudio)',
          category: 'মোবাইল অ্যাপ',
          status: 'উন্নয়নশীল',
          shortDescription:
            'দ্রুত কিউআর কোড বানানো, রঙ সাজানো, ডাউনলোড করা এবং স্ক্যান করার সহজ মোবাইল অ্যাপ।',
          fullDescription:
            'QRStudio মোবাইল অ্যাপ দিয়ে যেকোনো লিংক বা টেক্সটের কিউআর কোড মুহূর্তেই বানিয়ে ডাউনলোড ও স্ক্যান করা যাবে।',
          features: [
            'দ্রুত কিউআর কোড তৈরি',
            'রঙ ও স্টাইল পরিবর্তন',
            'এক ক্লিকে ডাউনলোড',
            'বিল্ট-ইন কিউআর স্ক্যানার',
          ],
          coverNote: 'QRStudio প্রিভিউ ছবি।',
        },
      },
    },
    focusAreas: {
      eyebrow: 'SKM PLAY TECH কী তৈরি করে',
      heading: 'প্রোডাক্ট বিভাগসমূহ।',
      subtitle: 'SKM PLAY TECH যে ধরনের মোবাইল অ্যাপ এবং ওয়েব টুল তৈরি করছে।',
      note: 'দৈনন্দিন ব্যবহারের উপযোগী প্রোডাক্ট নির্মাণে মনোযোগ।',
      items: [
        {
          index: '01',
          title: 'অ্যান্ড্রয়েড ও Flutter অ্যাপ',
          description: 'Flutter, Dart, Kotlin, Firebase ও Android Studio দিয়ে দ্রুত ও হালকা মোবাইল অ্যাপ।',
        },
        {
          index: '02',
          title: 'সোশ্যাল ও কমিউনিটি অ্যাপ',
          description: 'Epaisa Task App এবং Mevvi — Make Friend Online-এর মতো ইন্টারেক্টিভ অ্যাপ।',
        },
        {
          index: '03',
          title: 'ব্যবসা ও ইউটিলিটি টুলস',
          description: 'StitchBook এবং QRStudio-এর মতো সময় বাঁচানো ডিজিটাল টুলস।',
        },
        {
          index: '04',
          title: 'ওয়েবসাইট ও পরিচ্ছন্ন UI',
          description: 'HTML, CSS ও JavaScript দিয়ে সহজ ও আধুনিক ওয়েব ইন্টারফেস।',
        },
      ],
    },
    journey: {
      eyebrow: 'প্রোডাক্ট রোডম্যাপ',
      heading: 'SKM PLAY TECH প্রোডাক্টের পথচলা।',
      subtitle: 'লাইভ অ্যাপ থেকে আগামী প্রোডাক্টগুলোর মূল ধাপসমূহ।',
      entries: [
        {
          step: '01',
          title: 'Epaisa Task App ডিজাইন ও ডেভেলপমেন্ট।',
          detail: 'টাস্ক-ভিত্তিক কয়েন আয় ও ওয়ালেট রিওয়ার্ড অ্যাপ তৈরি করা হয়েছে (শীঘ্রই আসছে)।',
        },
        {
          step: '02',
          title: 'Mevvi — Make Friend Online ডিজাইন।',
          detail: 'অনলাইনে বন্ধু তৈরির সহজ ও আধুনিক সোশ্যাল অ্যাপ কনসেপ্ট তৈরি।',
        },
        {
          step: '03',
          title: 'দর্জির দোকানের জন্য StitchBook পরিকল্পনা।',
          detail: 'গ্রাহকের তথ্য, মাপ, অর্ডার এবং বিলিং-এর সম্পূর্ণ মোবাইল ফ্লো তৈরি।',
        },
        {
          step: '04',
          title: 'QRStudio মোবাইল অ্যাপ নির্মাণ।',
          detail: 'দ্রুত কিউআর কোড তৈরি, ডাউনলোড ও স্ক্যান করার মোবাইল অ্যাপ তৈরি চলছে।',
        },
        {
          step: '05',
          title: 'SKM PLAY TECH প্ল্যাটফর্মে সব প্রোডাক্ট।',
          detail: 'চলমান ও আগামী অ্যাপগুলোকে SKM PLAY TECH-এর অধীনে একত্রিত করা হচ্ছে।',
        },
      ],
    },
    resume: {
      eyebrow: 'কোম্পানি প্রোফাইল PDF',
      heading: 'প্রোডাক্ট ও প্রযুক্তির পিডিএফ দরকার?',
      description: 'SKM PLAY TECH-এর সব প্রোডাক্ট ও প্রযুক্তিগত বিবরণের পরিচ্ছন্ন PDF ডাউনলোড করুন।',
      downloadButton: 'PDF প্রোফাইল ডাউনলোড',
      downloadedNotice: 'SKM_PLAY_TECH_Profile.pdf ডাউনলোড হয়ে গেছে।',
      previewSummaryButton: 'সংক্ষিপ্ত প্রিভিউ',
      summaryModalTitle: 'SKM PLAY TECH — প্রোডাক্ট ও প্রযুক্তি সারসংক্ষেপ',
      printSummary: 'PDF ডাউনলোড',
      closeSummary: 'বন্ধ করুন',
    },
    contact: {
      eyebrow: 'SKM PLAY TECH যোগাযোগ',
      heading: 'প্রশ্ন, মতামত বা সাপোর্ট?',
      supportingText:
        'Epaisa Task App, Mevvi বা যেকোনো নতুন প্রোডাক্ট নিয়ে কথা বলতে সরাসরি এখান থেকে বার্তা পাঠান অথবা হোয়াটসঅ্যাপে যোগাযোগ করুন।',
      directHeading: 'সরাসরি যোগাযোগ',
      socialHeading: 'সোশ্যাল চ্যানেল',
      comingSoon: 'শীঘ্রই আসছে',
      form: {
        nameLabel: 'আপনার নাম',
        namePlaceholder: 'নাম লিখুন',
        emailLabel: 'আপনার ইমেল',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'বিষয়',
        subjectPlaceholder: 'প্রোডাক্ট প্রশ্ন, মতামত বা সাপোর্ট',
        messageLabel: 'বার্তা',
        messagePlaceholder: 'আপনার বার্তা লিখুন...',
        submitButton: 'বার্তা পাঠান',
        submittingButton: 'পাঠানো হচ্ছে...',
        successTitle: 'SKM PLAY TECH-এ বার্তা পৌঁছে গেছে।',
        successMessage: 'আপনার বার্তা skmplaytech@gmail.com-এ পাঠানো হয়েছে। দ্রুত উত্তর দেওয়া হবে।',
        fallbackTitle: 'ইমেল অ্যাপ দিয়ে পাঠান।',
        fallbackMessage: 'নিচের বাটনে ক্লিক করে সরাসরি skmplaytech@gmail.com-এ বার্তা পাঠান।',
        fallbackEmailButton: 'ইমেল অ্যাপ খুলুন',
        errors: {
          nameRequired: 'অনুগ্রহ করে আপনার নাম লিখুন।',
          nameShort: 'নাম কমপক্ষে ২ অক্ষরের হতে হবে।',
          emailRequired: 'অনুগ্রহ করে আপনার ইমেল লিখুন।',
          emailInvalid: 'সঠিক ইমেল ঠিকানা দিন।',
          subjectRequired: 'অনুগ্রহ করে বিষয় লিখুন।',
          subjectShort: 'বিষয় কমপক্ষে ৩ অক্ষরের হতে হবে।',
          messageRequired: 'অনুগ্রহ করে বার্তা লিখুন।',
          messageShort: 'বার্তা কমপক্ষে ১০ অক্ষরের হতে হবে।',
        },
      },
    },
    blog: {
      eyebrow: 'SKM PLAY TECH ব্লগ ও আপডেট',
      heading: 'অ্যাপ গাইড, প্রোডাক্ট আপডেট ও টেক নোটস।',
      subtitle:
        'Epaisa Task App, Mevvi — Make Friend Online, StitchBook, QRStudio এবং অ্যান্ড্রয়েড অ্যাপ ডেভেলপমেন্ট নিয়ে SKM PLAY TECH-এর অফিসিয়াল ব্লগ।',
      searchPlaceholder: 'কীওয়ার্ড বা অ্যাপের নাম খুঁজুন (যেমন Mevvi, Epaisa, QRStudio)...',
      searchAriaLabel: 'ব্লগ আর্টিকেল খুঁজুন',
      allCategories: 'সব আর্টিকেল',
      readArticle: 'সম্পূর্ণ পড়ুন',
      backToBlog: 'সব ব্লগ আর্টিকেল',
      backToHome: 'হোমে ফিরে যান',
      publishedLabel: 'প্রকাশিত',
      keywordsHeading: 'সম্পর্কিত সার্চ বিষয়সমূহ',
      noResults: 'এই কীওয়ার্ডে কোনো আর্টিকেল পাওয়া যায়নি। সব আর্টিকেল দেখতে ফিল্টার রিসেট করুন।',
      resetFilters: 'সব আর্টিকেল দেখুন',
      previousPost: 'আগের আর্টিকেল',
      nextPost: 'পরবর্তী আর্টিকেল',
      relatedProductCta: 'SKM PLAY TECH প্রোডাক্ট দেখুন',
      articlesCountSuffix: 'টি আর্টিকেল',
    },
    footer: {
      tagline: 'SKM PLAY TECH — মোবাইল অ্যাপ ও ডিজিটাল প্রোডাক্ট।',
      rights: 'সর্বস্বত্ব সংরক্ষিত।',
      backToTop: 'উপরে ফিরে যান',
      locationLabel: 'অবস্থান',
      locationValue: 'নদিয়া, পশ্চিমবঙ্গ, ভারত - 741257',
      legalHeading: 'নীতিমালা ও শর্তাবলী',
      closePolicy: 'বন্ধ করুন',
      legal: {
        privacy: 'Privacy Policy',
        terms: 'Terms & Conditions',
        guidelines: 'Content & Community Guidelines',
        refund: 'Refund & Cancellations',
        accountDeletion: 'Account Deletion',
      },
    },
  },
  hi: {
    meta: {
      title: 'SKM PLAY TECH — मोबाइल ऐप्स और डिजिटल प्रोडक्ट्स',
      description:
        'Epaisa Task App, Mevvi — Make Friend Online, StitchBook और QRStudio — SKM PLAY TECH द्वारा बनाए गए प्रोडक्ट्स।',
    },
    nav: {
      home: 'होम',
      about: 'परिचय',
      blog: 'ब्लॉग',
      skills: 'टेक स्टैक',
      projects: 'प्रोडक्ट्स',
      experience: 'रोडमैप',
      contact: 'संपर्क',
      letsTalk: 'बात करें',
      toggleThemeLight: 'लाइट मोड में बदलें',
      toggleThemeDark: 'ब्लैक मोड में बदलें',
      languageLabel: 'भाषा चुनें',
      openMenu: 'मेनू खोलें',
      closeMenu: 'मेनू बंद करें',
      skipToContent: 'मुख्य सामग्री पर जाएं',
    },
    hero: {
      roleKicker: 'SKM PLAY TECH · मोबाइल ऐप्स और डिजिटल प्रोडक्ट्स',
      headlineLead: 'उपयोगी',
      headlineRest: 'ऐप्स और डिजिटल प्रोडक्ट्स।',
      description:
        'SKM PLAY TECH द्वारा बनाए गए मोबाइल प्रोडक्ट्स — आगामी Epaisa Task App, Mevvi — Make Friend Online, StitchBook और QRStudio।',
      ctaWork: 'प्रोडक्ट्स देखें',
      circleCta: 'बात करें',
      featuredLabel: 'प्रमुख प्रोडक्ट्स',
      portraitAlt: 'SKM PLAY TECH स्टूडियो इमेज',
      identities: ['SKM PLAY TECH', 'मोबाइल ऐप्स', 'वेब टूल्स', 'डिजिटल प्रोडक्ट्स'],
      scrollDown: 'प्रोडक्ट्स हिस्से पर जाएं',
    },
    about: {
      eyebrow: 'SKM PLAY TECH के बारे में',
      heading: 'रोज़मर्रा के काम के लिए उपयोगी ऐप्स।',
      paragraphs: [
        'SKM PLAY TECH ऐसे मोबाइल ऐप्स और हल्के वेब टूल्स बनाता है जो रोज़मर्रा की असली ज़रूरतों को आसान बनाएं।',
        'हर प्रोडक्ट का साफ मकसद है: Epaisa Task App से रोज़ाना टास्क व कॉइन रिवॉर्ड्स, Mevvi से ऑनलाइन दोस्त बनाना, StitchBook से दर्जी की दुकान का रिकॉर्ड, और QRStudio से तेज़ क्यूआर कोड।',
        'ये सभी प्रोडक्ट्स Flutter, Dart, Kotlin, Firebase, Android Studio और आधुनिक वेब तकनीक से बनाए और लगातार बेहतर किए जा रहे हैं।',
        'किसी भी SKM PLAY TECH ऐप पर सुझाव देने या सपोर्ट के लिए कभी भी संपर्क करें।',
      ],
      productsLabel: 'सक्रिय प्रोडक्ट्स',
      productsValue: 'Epaisa Task App · Mevvi — Make Friend Online · StitchBook · QRStudio',
      interestsLabel: 'मुख्य तकनीक',
      interestsValue: 'Flutter · Dart · Kotlin · Android Studio · Firebase',
      domainLabel: 'कंपनी',
      emailLabel: 'ईमेल',
      portraitLabel: 'SKM PLAY TECH स्टूडियो',
    },
    skills: {
      eyebrow: 'प्रोडक्ट्स की तकनीक',
      heading: 'SKM PLAY TECH के टूल्स और टेक।',
      subtitle: 'वे भाषाएं, कोडिंग टूल्स और सॉफ्टवेयर जिनसे SKM PLAY TECH के ऐप्स और वेब टूल्स तैयार होते हैं।',
      honestyNote: 'SKM PLAY TECH ऐप्स और वेब टूल्स में नियमित इस्तेमाल होने वाली तकनीकें।',
      categories: {
        appDev: {
          title: 'ऐप और कोर प्रोग्रामिंग',
          summary: 'एंड्रॉइड ऐप्स और मुख्य सॉफ्टवेयर लॉजिक तैयार करना।',
        },
        webDev: {
          title: 'वेब ऐप्स और इंटरफेस',
          summary: 'रेस्पॉन्सिव प्रोडक्ट पेजेज़ और तेज़ ब्राउज़र टूल्स बनाना।',
        },
        tools: {
          title: 'डेवलपमेंट और प्रोडक्ट टूल्स',
          summary: 'एंड्रॉइड स्टूडियो, कोडिंग एडिटर और बिज़नेस यूटिलिटी टूल्स।',
        },
        design: {
          title: 'प्रोडक्ट UI और प्लानिंग',
          summary: 'साफ मोबाइल स्क्रीन, वेबसाइट लेआउट और क्यूआर डिज़ाइन।',
        },
      },
    },
    projects: {
      eyebrow: 'SKM PLAY TECH प्रोडक्ट्स',
      heading: 'असली काम के ऐप्स और टूल्स।',
      subtitle: 'SKM PLAY TECH द्वारा बनाए गए लाइव और आगामी मोबाइल व वेब प्रोडक्ट्स।',
      filters: {
        all: 'सभी प्रोडक्ट्स',
        mobile: 'मोबाइल ऐप्स',
        'web-digital': 'वेब टूल्स',
        concept: 'काम जारी है',
      },
      viewProject: 'प्रोडक्ट डिटेल्स',
      visitWebsite: 'लाइव वेबसाइट देखें',
      featuresHeading: 'मुख्य फीचर्स',
      techHeading: 'इस्तेमाल की गई तकनीक',
      statusLabel: 'स्थिति',
      categoryLabel: 'प्रकार',
      closeModal: 'बंद करें',
      conceptualPreviewLabel: 'प्रीव्यू इमेज — असली ऐप स्क्रीनशॉट जल्द जोड़े जाएंगे',
      emptyFilter: 'इस हिस्से में अभी कोई प्रोडक्ट नहीं है।',
      items: {
        epaisa: {
          name: 'ई-पैसा टास्क ऐप (Epaisa Task App)',
          category: 'मोबाइल एप्लिकेशन',
          status: 'जल्द आ रहा है',
          shortDescription:
            'एक आगामी टास्क-आधारित एंड्रॉइड ऐप जहाँ यूज़र्स आसान दैनिक टास्क पूरे करके बिल्ट-इन वॉलेट में कॉइन कमा सकेंगे और रेफरल रिवॉर्ड्स ट्रैक कर सकेंगे।',
          fullDescription:
            'Epaisa Task App SKM PLAY TECH का एक आगामी मोबाइल ऐप है जहाँ यूज़र्स तेज़ दैनिक टास्क पूरे करके बिल्ट-इन वॉलेट में कॉइन जमा कर सकेंगे और एक साफ डैशबोर्ड से अपने रेफरल रिवॉर्ड्स संभाल सकेंगे।',
          features: [
            'टास्क से कॉइन कमाना',
            'बिल्ट-इन कॉइन वॉलेट',
            'रेफरल रिवॉर्ड्स',
            'आसान यूज़र डैशबोर्ड',
          ],
          coverNote: 'Epaisa Task App प्रीव्यू इमेज।',
        },
        mevvi: {
          name: 'मेवी — ऑनलाइन दोस्त बनाएं (Mevvi — Make Friend Online)',
          category: 'मोबाइल ऐप प्रोडक्ट',
          status: 'जल्द आ रहा है',
          shortDescription:
            'ऑनलाइन नए लोगों से जुड़ने और दोस्त बनाने के लिए एक साफ और आसान सोशल ऐप।',
          fullDescription:
            'Mevvi — Make Friend Online को बिना उलझे नए दोस्त ढूँढने और बात करने के आसान अनुभव के लिए बनाया जा रहा है।',
          features: [
            'ऑनलाइन नए दोस्त ढूँढना',
            'साफ यूज़र प्रोफ़ाइल',
            'आसान मोबाइल चैट स्क्रीन',
            'तेज़ और सरल शुरुआत',
          ],
          coverNote: 'Mevvi — Make Friend Online प्रीव्यू इमेज।',
        },
        stitchbook: {
          name: 'स्टिचबुक (StitchBook)',
          category: 'मोबाइल ऐप कॉन्सेप्ट',
          status: 'काम जारी है',
          shortDescription:
            'दर्जी की दुकानों के लिए ग्राहक के नाम, कपड़ों का माप, ऑर्डर और बिल सेव रखने का मोबाइल ऐप।',
          fullDescription:
            'StitchBook दर्जी की दुकानों में कागज़ की कॉपी की जगह फोन में ही ग्राहक रिकॉर्ड, माप, ऑर्डर और बिल संभालने के लिए बनाया जा रहा है।',
          features: [
            'ग्राहक जानकारी लिस्ट',
            'कपड़ों का माप सेव करना',
            'ऑर्डर और डिलीवरी ट्रैकिंग',
            'दुकान का आसान बिल',
          ],
          coverNote: 'StitchBook प्रीव्यू इमेज।',
        },
        qrstudio: {
          name: 'क्यूआर स्टूडियो (QRStudio)',
          category: 'मोबाइल ऐप',
          status: 'काम जारी है',
          shortDescription:
            'जल्दी से क्यूआर कोड बनाने, रंग बदलने, डाउनलोड करने और स्कैन करने का आसान मोबाइल ऐप।',
          fullDescription:
            'QRStudio किसी भी लिंक या टेक्स्ट के लिए तुरंत क्यूआर कोड बनाने, डाउनलोड करने और स्कैन करने के लिए एक हल्का मोबाइल ऐप है।',
          features: [
            'तेज़ क्यूआर कोड जनरेटर',
            'रंग और स्टाइल विकल्प',
            'एक क्लिक में डाउनलोड',
            'बिल्ट-इन क्यूआर स्कैनर',
          ],
          coverNote: 'QRStudio प्रीव्यू इमेज।',
        },
      },
    },
    focusAreas: {
      eyebrow: 'SKM PLAY TECH क्या बनाता है',
      heading: 'प्रोडक्ट श्रेणियाँ।',
      subtitle: 'वे मुख्य ऐप्स और डिजिटल टूल्स जिन्हें SKM PLAY TECH डिज़ाइन और तैयार कर रहा है।',
      note: 'रोज़मर्रा के काम आने वाले प्रोडक्ट्स पर पूरा फोकस।',
      items: [
        {
          index: '01',
          title: 'एंड्रॉइड और Flutter ऐप्स',
          description: 'Flutter, Dart, Kotlin, Firebase और Android Studio से तेज़ और हल्के मोबाइल ऐप्स।',
        },
        {
          index: '02',
          title: 'सोशल और कम्युनिटी ऐप्स',
          description: 'Epaisa Task App और Mevvi — Make Friend Online जैसे इंटरैक्टिव ऐप्स।',
        },
        {
          index: '03',
          title: 'बिज़नेस और यूटिलिटी टूल्स',
          description: 'StitchBook और QRStudio जैसे समय बचाने वाले डिजिटल टूल्स।',
        },
        {
          index: '04',
          title: 'वेबसाइट्स और साफ UI',
          description: 'HTML, CSS और JavaScript से आसान और आधुनिक वेब इंटरफेस।',
        },
      ],
    },
    journey: {
      eyebrow: 'प्रोडक्ट रोडमैप',
      heading: 'SKM PLAY TECH प्रोडक्ट्स का सफर।',
      subtitle: 'लाइव ऐप से लेकर आगामी प्रोजेक्ट्स तक के मुख्य पड़ाव।',
      entries: [
        {
          step: '01',
          title: 'Epaisa Task App डिज़ाइन और विकास।',
          detail: 'टास्क-आधारित कॉइन कमाई और वॉलेट रिवॉर्ड ऐप तैयार किया गया (जल्द आ रहा है)।',
        },
        {
          step: '02',
          title: 'Mevvi — Make Friend Online डिज़ाइन।',
          detail: 'ऑनलाइन दोस्त बनाने के आसान और साफ सोशल ऐप का स्ट्रक्चर तैयार किया।',
        },
        {
          step: '03',
          title: 'दर्जी की दुकानों के लिए StitchBook प्लान।',
          detail: 'ग्राहक रिकॉर्ड, कपड़ों के माप, ऑर्डर ट्रैकिंग और बिलिंग का मोबाइल फ्लो तैयार किया।',
        },
        {
          step: '04',
          title: 'QRStudio मोबाइल ऐप पर काम।',
          detail: 'तेज़ क्यूआर कोड बनाने, स्टाइल करने, डाउनलोड और स्कैन करने का मोबाइल ऐप बनाया जा रहा है।',
        },
        {
          step: '05',
          title: 'SKM PLAY TECH के तहत सभी प्रोडक्ट्स।',
          detail: 'सभी लाइव ऐप्स, आगामी रिलीज़ और यूज़र सपोर्ट को SKM PLAY TECH के तहत एक साथ लाया गया।',
        },
      ],
    },
    resume: {
      eyebrow: 'कंपनी प्रोफ़ाइल PDF',
      heading: 'प्रोडक्ट्स और टेक का PDF चाहिए?',
      description: 'SKM PLAY TECH के सभी प्रोडक्ट्स और तकनीकी विवरण का साफ PDF डाउनलोड करें।',
      downloadButton: 'PDF प्रोफ़ाइल डाउनलोड करें',
      downloadedNotice: 'SKM_PLAY_TECH_Profile.pdf डाउनलोड हो गया है।',
      previewSummaryButton: 'त्वरित प्रीव्यू',
      summaryModalTitle: 'SKM PLAY TECH — प्रोडक्ट्स व टेक सारांश',
      printSummary: 'PDF डाउनलोड',
      closeSummary: 'बंद करें',
    },
    contact: {
      eyebrow: 'SKM PLAY TECH संपर्क',
      heading: 'सवाल, सुझाव या सपोर्ट?',
      supportingText:
        'Epaisa Task App, Mevvi या किसी नए ऐप प्रोजेक्ट के लिए यहीं से संदेश भेजें—सीधे हमारे ईमेल पर आएगा—या व्हाट्सएप पर मैसेज करें।',
      directHeading: 'सीधा संपर्क',
      socialHeading: 'सोशल चैनल',
      comingSoon: 'जल्द आ रहा है',
      form: {
        nameLabel: 'आपका नाम',
        namePlaceholder: 'अपना नाम लिखें',
        emailLabel: 'आपका ईमेल',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'विषय',
        subjectPlaceholder: 'प्रोडक्ट पूछताछ, सुझाव या सपोर्ट',
        messageLabel: 'संदेश',
        messagePlaceholder: 'अपना संदेश यहाँ लिखें...',
        submitButton: 'संदेश भेजें',
        submittingButton: 'भेजा जा रहा है...',
        successTitle: 'SKM PLAY TECH को संदेश मिल गया है।',
        successMessage: 'आपका संदेश skmplaytech@gmail.com पर सफलतापूर्वक भेज दिया गया है। हमारी टीम जल्द जवाब देगी।',
        fallbackTitle: 'ईमेल ऐप से भेजें।',
        fallbackMessage: 'नीचे क्लिक करके सीधे skmplaytech@gmail.com पर संदेश भेजें।',
        fallbackEmailButton: 'ईमेल ऐप खोलें',
        errors: {
          nameRequired: 'कृपया अपना नाम लिखें।',
          nameShort: 'नाम कम से कम 2 अक्षरों का होना चाहिए।',
          emailRequired: 'कृपया अपना ईमेल लिखें।',
          emailInvalid: 'सही ईमेल पता लिखें।',
          subjectRequired: 'कृपया विषय लिखें।',
          subjectShort: 'विषय कम से कम 3 अक्षरों का होना चाहिए।',
          messageRequired: 'कृपया अपना संदेश लिखें।',
          messageShort: 'संदेश कम से कम 10 अक्षरों का होना चाहिए।',
        },
      },
    },
    blog: {
      eyebrow: 'SKM PLAY TECH ब्लॉग और अपडेट्स',
      heading: 'प्रोडक्ट गाइड्स, ऐप अपडेट्स और टेक नोट्स।',
      subtitle:
        'Epaisa Task App, Mevvi — Make Friend Online, StitchBook, QRStudio और एंड्रॉइड ऐप डेवलपमेंट पर SKM PLAY TECH के आधिकारिक लेख।',
      searchPlaceholder: 'कीवर्ड या ऐप खोजें (जैसे Mevvi, Epaisa, QRStudio)...',
      searchAriaLabel: 'ब्लॉग लेख खोजें',
      allCategories: 'सभी लेख',
      readArticle: 'पूरा लेख पढ़ें',
      backToBlog: 'सभी ब्लॉग लेख',
      backToHome: 'होम पर वापस जाएं',
      publishedLabel: 'प्रकाशित',
      keywordsHeading: 'संबंधित सर्च विषय',
      noResults: 'आपकी खोज से कोई लेख नहीं मिला। सभी लेख देखने के लिए फ़िल्टर रीसेट करें।',
      resetFilters: 'सभी लेख दिखाएं',
      previousPost: 'पिछला लेख',
      nextPost: 'अगला लेख',
      relatedProductCta: 'SKM PLAY TECH प्रोडक्ट्स देखें',
      articlesCountSuffix: 'लेख',
    },
    footer: {
      tagline: 'SKM PLAY TECH — मोबाइल ऐप्स और डिजिटल प्रोडक्ट्स।',
      rights: 'सर्वाधिकार सुरक्षित।',
      backToTop: 'ऊपर जाएं',
      locationLabel: 'स्थान',
      locationValue: 'नादिया, पश्चिम बंगाल, भारत - 741257',
      legalHeading: 'नीतियाँ और शर्तें',
      closePolicy: 'बंद करें',
      legal: {
        privacy: 'Privacy Policy',
        terms: 'Terms & Conditions',
        guidelines: 'Content & Community Guidelines',
        refund: 'Refund & Cancellations',
        accountDeletion: 'Account Deletion',
      },
    },
  },
};

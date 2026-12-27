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
        'Explore ParentStat, Epaisa Task App, Mevvi — Make Friend Online, StitchBook, and QRStudio — mobile apps and web tools built by SKM PLAY TECH.',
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
        'Apps and digital tools built by SKM PLAY TECH — including ParentStat, upcoming Epaisa Task App, Mevvi — Make Friend Online, StitchBook, and QRStudio.',
      ctaWork: 'Explore Products',
      circleCta: "LET'S TALK",
      featuredLabel: 'Featured Products',
      portraitAlt: 'SKM PLAY TECH studio visual',
      identities: ['SKM PLAY TECH', 'Mobile Apps', 'Web Tools', 'Digital Products'],
      scrollDown: 'Scroll to Products section',
    },
    about: {
      eyebrow: 'About SKM PLAY TECH',
      heading: 'Engineering Practical Android Software.',
      paragraphs: [
        'SKM PLAY TECH is an independent Android software and digital product studio based in Nadia, West Bengal, India, dedicated to engineering practical, reliable mobile applications for everyday users and growing businesses. Rather than producing bloated software cluttered with unnecessary menus, intrusive overlays, or heavy background scripts, our company focuses on purposeful Android applications that solve real daily needs cleanly and fast. From initial product architecture to interface design, backend engineering, and store readiness, every stage of development is executed in-house with a clear focus on speed, stability, and usability across both entry-level and flagship Android smartphones. Every application begins with real user observation so screens feel natural right from first launch. Our mission is straightforward: build dependable mobile software that anyone can open, understand within seconds, and trust in daily life.',
        'As an Android-first software company, SKM PLAY TECH designs and develops multiple categories of mobile software tailored for real-world adoption. First, we build lightweight utility applications that streamline everyday smartphone tasks with minimal storage footprint, clean visual controls, and responsive offline-friendly performance. Second, we engineer digital business and productivity software aimed at small shops, local entrepreneurs, and independent service providers looking to modernize daily record-keeping and workflow organization without complex enterprise systems. Third, we develop structured social and community engagement platforms focused on respectful interaction, clear safety controls, and smooth mobile messaging. Alongside native and cross-platform Android applications, we also craft clean web portals, product documentation hubs, and browser-based companion tools that support our mobile software ecosystem under unified visual design standards.',
        'Every software system at SKM PLAY TECH is built hands-on using modern mobile and cloud engineering practices. Our primary development workflow pairs Flutter, Dart, and Kotlin inside Android Studio and VS Code to achieve smooth frame rates, adaptable layouts across diverse screen sizes, and dependable native Android compatibility. On the backend, we integrate Firebase authentication, real-time cloud synchronization, and structured database security rules so user accounts, preferences, and operational records remain fast and protected. Before any release reaches users, our studio runs careful functional verification across dark and light themes, low-bandwidth conditions, accessibility contrast ratios, and multilingual readability spanning English, Bengali, and Hindi—ensuring our Android software feels thoughtful and approachable for regional Indian users as well as international audiences.',
        'At SKM PLAY TECH, building trustworthy Android software extends well beyond writing application code. Our company places equal priority on transparent privacy documentation, clear community and billing terms, straightforward user-controlled account deletion workflows, and ongoing post-launch maintenance. We actively maintain public legal and product support portals at skmplaytech.bond so users, business partners, and app-store review teams can verify our standards anytime. We continually test performance benchmarks, reduce APK bloat, refine typography, and listen closely to user needs so software remains effortless to operate over years of daily usage. Whether you are exploring our mobile software categories, seeking reliable Android application engineering, or wanting to share feedback with our studio, SKM PLAY TECH welcomes direct communication via email at skmplaytech@gmail.com and remains committed to delivering clean, high-utility Android applications built for the long run.',
      ],
      productsLabel: 'Software Categories',
      productsValue: 'Android Utility Apps · Business & Workflow Software · Social Platforms · Web Tools',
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
        parentstat: {
          name: 'ParentStat',
          category: 'Native Android App',
          status: 'In Development',
          shortDescription:
            'A transparent two-phone parental monitoring Android app built with Kotlin and Jetpack Compose to track WhatsApp/WhatsApp Business open-close activity and live internet status — even when Last Seen is hidden.',
          fullDescription:
            'ParentStat pairs a Parent phone and Child phone explicitly using Google Sign-In (Jetpack Credential Manager) and CameraX + ZXing QR pairing with atomic Firestore WriteBatch claims and auto-reconnect. Parent Mode delivers 4 tabs (Monitor with interactive Clock Activity Canvas and Internet Status Card, Timeline, Profiles with bedtime/daily limits, and Settings with Pro plans and Telegram-style app icon picker). Child Mode includes a Material-You Calculator locked behind a Parent PIN, auto-detected Android 16/17/18 manufacturer background guides, UsageStatsManager + ConnectivityManager monitoring, and a persistent "Protected by ParentStat" foreground notification.',
          features: [
            'Transparent 2-phone QR pairing & auto-reconnect',
            'Live WhatsApp / WhatsApp Business & Internet monitor',
            'Interactive 12h/24h Clock Canvas & unified Timeline',
            'Protected Calculator screen & Parent PIN controls',
            'Telegram-style 5-icon ParentStat picker (Save & Restart)',
            'Android 16/17/18 brand guides & strict Firestore rules',
          ],
          coverNote: 'Preview visual for ParentStat.',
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
        'ParentStat, Epaisa Task App, Mevvi — Make Friend Online, StitchBook এবং QRStudio — SKM PLAY TECH-এর তৈরি প্রোডাক্টসমূহ।',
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
        'SKM PLAY TECH-এর তৈরি মোবাইল অ্যাপ — ParentStat, আসছে Epaisa Task App, Mevvi — Make Friend Online, StitchBook এবং QRStudio।',
      ctaWork: 'প্রোডাক্ট দেখুন',
      circleCta: 'কথা বলুন',
      featuredLabel: 'প্রধান প্রোডাক্ট',
      portraitAlt: 'SKM PLAY TECH স্টুডিও ছবি',
      identities: ['SKM PLAY TECH', 'মোবাইল অ্যাপ', 'ওয়েব টুলস', 'ডিজিটাল প্রোডাক্ট'],
      scrollDown: 'প্রোডাক্ট অংশে নিচে যান',
    },
    about: {
      eyebrow: 'SKM PLAY TECH সম্পর্কে',
      heading: 'বাস্তব উপযোগী অ্যান্ড্রয়েড সফটওয়্যার নির্মাণ।',
      paragraphs: [
        'SKM PLAY TECH হলো ভারতের পশ্চিমবঙ্গের নদীয়ায় অবস্থিত একটি স্বাধীন অ্যান্ড্রয়েড সফটওয়্যার ও মোবাইল অ্যাপ্লিকেশন ডেভেলপমেন্ট স্টুডিও, যা সাধারণ ব্যবহারকারী এবং ছোট ব্যবসার দৈনন্দিন কাজের জন্য নির্ভরযোগ্য মোবাইল সফটওয়্যার তৈরি করে। অপ্রয়োজনীয় জটিল মেনু, বিরক্তিকর পপ-আপ বা ভারী ব্যাকগ্রাউন্ড প্রসেসের বদলে আমাদের কোম্পানি পরিষ্কার ডিজাইন, দ্রুত গতি এবং সহজ ব্যবহারযোগ্যতাকে সর্বোচ্চ গুরুত্ব দেয়। প্রাথমিক সফটওয়্যার পরিকল্পনা ও ওয়্যারফ্রেম তৈরি থেকে শুরু করে ইউজার ইন্টারফেস ডিজাইন, ব্যাকএন্ড আর্কিটেকচার এবং গুগল প্লে স্টোর রিলিজ প্রস্তুতি পর্যন্ত প্রতিটি ধাপ আমাদের স্টুডিও নিজস্ব তত্ত্বাবধানে সম্পন্ন করে, যাতে কম র‍্যামের বাজেট ফোন থেকে শুরু করে আধুনিক সব অ্যান্ড্রয়েড স্মার্টফোনেই অ্যাপ নির্বিঘ্নে চলে। আমাদের মূল লক্ষ্য একটাই: এমন কার্যকর ও বিশ্বাসযোগ্য মোবাইল সফটওয়্যার তৈরি করা যা যেকোনো বয়সের মানুষ মুহূর্তের মধ্যে বুঝে দৈনন্দিন জীবনে নিশ্চিন্তে ব্যবহার করতে পারেন।',
        'একটি অ্যান্ড্রয়েড-কেন্দ্রিক সফটওয়্যার কোম্পানি হিসেবে SKM PLAY TECH বাস্তব জীবনের চাহিদা অনুযায়ী বিভিন্ন ধরনের মোবাইল অ্যাপ্লিকেশন ও ডিজিটাল সিস্টেম তৈরি করে। প্রথমত, আমরা হালকা, দ্রুতগতির এবং কম স্টোরেজ ব্যবহারকারী ইউটিলিটি অ্যাপ তৈরি করি যা দুর্বল ইন্টারনেট বা অফলাইন অবস্থাতেও দৈনন্দিন ডিজিটাল কাজ সহজ করে তোলে। দ্বিতীয়ত, স্থানীয় দোকানদার, ক্ষুদ্র ব্যবসায়ী, উদ্যোক্তা এবং স্বাধীন পরিষেবা প্রদানকারীদের জন্য আমরা ব্যবসায়িক ও কর্মপ্রবাহ পরিচালনার অ্যান্ড্রয়েড সফটওয়্যার তৈরি করি যাতে খাতা-কলমের বদলে সহজে ডিজিটাল হিসাব, গ্রাহক তথ্য ও রেকর্ড পরিচালনা করা যায়। তৃতীয়ত, সুস্থ অনলাইন যোগাযোগ, স্পষ্ট সেফটি নিয়মকানুন, মডারেশন ব্যবস্থা এবং সহজ মোবাইল মেসেজিং অভিজ্ঞতার জন্য আমরা নিরাপদ সোশ্যাল ও কমিউনিটি প্ল্যাটফর্ম ডিজাইন করি। এর পাশাপাশি পুরো মোবাইল ইকোসিস্টেমকে সহায়তা করতে আধুনিক রেসপনসিভ ওয়েব পোর্টাল, ডকুমেন্টেশন হাব ও দ্রুত ব্রাউজার টুলসও নিয়মিত তৈরি ও পরিচালনা করা হয়।',
        'SKM PLAY TECH-এর প্রতিটি সফটওয়্যার আধুনিক মোবাইল ও ক্লাউড ইঞ্জিনিয়ারিং পদ্ধতিতে হাতে-কলমে তৈরি করা হয়। আমাদের মূল ডেভেলপমেন্ট ওয়ার্কফ্লোতে Android Studio ও VS Code-এর মাধ্যমে Flutter, Dart এবং Kotlin ব্যবহার করা হয়, যাতে বিভিন্ন স্ক্রিন সাইজে নিখুঁত লেআউট, মসৃণ অ্যানিমেশন, দ্রুত ফ্রেম রেট এবং শক্তিশালী নেটিভ অ্যান্ড্রয়েড সামঞ্জস্য বজায় থাকে। ব্যাকএন্ড পর্যায়ে আমরা Firebase অথেনটিকেশন, রিয়েল-টাইম ক্লাউড ডেটা সিঙ্ক এবং সুরক্ষিত ডেটাবেস সিকিউরিটি রুলস যুক্ত করি যাতে ব্যবহারকারীর অ্যাকাউন্ট ও ডেটা সর্বদা সুরক্ষিত থাকে। প্রতিটি সফটওয়্যার প্রকাশের আগে ডার্ক ও লাইট থিম, কম ইন্টারনেট গতি, লেখার স্পষ্টতা, কনট্রাস্ট এবং ইংরেজি, বাংলা ও হিন্দি ভাষায় নির্ভুল পাঠযোগ্যতা পুঙ্খানুপুঙ্খভাবে পরীক্ষা করা হয়, যাতে ভারতের আঞ্চলিক ব্যবহারকারী ও বিশ্বব্যাপী অ্যান্ড্রয়েড দর্শক উভয়ের জন্যই অভিজ্ঞতা আরামদায়ক হয়।',
        'SKM PLAY TECH-এর কাছে বিশ্বস্ত অ্যান্ড্রয়েড সফটওয়্যার তৈরি করার অর্থ কেবল কোড লেখা নয়; বরং দীর্ঘমেয়াদী ব্যবহারকারীর আস্থা, নিরাপত্তা ও স্বচ্ছতা নিশ্চিত করাও সমান গুরুত্বপূর্ণ। আমাদের কোম্পানি স্বচ্ছ প্রাইভেসি নীতিমালা, স্পষ্ট কমিউনিটি ও বিলিং নিয়ম, সহজ ও ব্যবহারকারী-নিয়ন্ত্রিত অ্যাকাউন্ট ডিলিট সুবিধা এবং রিলিজ-পরবর্তী নিয়মিত রক্ষণাবেক্ষণকে সর্বোচ্চ অগ্রাধিকার দেয়। ব্যবহারকারী, ব্যবসায়িক অংশীদার ও অ্যাপ-স্টোর রিভিউ টিম যাতে যেকোনো সময় আমাদের মানদণ্ড যাচাই করতে পারেন, সেজন্য skmplaytech.bond-এ পূর্ণাঙ্গ পাবলিক তথ্য ও সাপোর্ট পেজ রাখা হয়েছে। পাশাপাশি প্রতিটি সফটওয়্যারের APK সাইজ হালকা রাখা, অপ্রয়োজনীয় পারমিশন এড়িয়ে চলা, এবং ব্যবহারকারীর বাস্তব মতামত অনুযায়ী নিয়মিত ফিচার ও গতি উন্নত করা আমাদের কাজের অন্যতম ভিত্তি। দীর্ঘমেয়াদী সফটওয়্যার সাপোর্ট এবং নির্ভরযোগ্য মোবাইল অভিজ্ঞতাই আমাদের কোম্পানির প্রধান পরিচয় ও প্রতিশ্রুতি। আপনি আমাদের সফটওয়্যার বিভাগ সম্পর্কে জানতে চাইলে, ব্যবসায়িক অংশীদারিত্ব নিয়ে কথা বলতে চাইলে, অথবা নতুন কোনো অ্যাপ আইডিয়া নিয়ে আলোচনা করতে চাইলে সরাসরি skmplaytech@gmail.com ইমেল ঠিকানায় আমাদের স্টুডিওর সঙ্গে যোগাযোগ করতে পারেন।',
      ],
      productsLabel: 'সফটওয়্যার বিভাগ',
      productsValue: 'অ্যান্ড্রয়েড ইউটিলিটি অ্যাপ · ব্যবসা ও ওয়ার্কফ্লো সফটওয়্যার · সোশ্যাল প্ল্যাটফর্ম · ওয়েব টুলস',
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
        parentstat: {
          name: 'ParentStat',
          category: 'নেটিভ অ্যান্ড্রয়েড অ্যাপ',
          status: 'উন্নয়নশীল',
          shortDescription:
            'Kotlin ও Jetpack Compose দিয়ে তৈরি স্বচ্ছ টু-ফোন প্যারেন্টাল মনিটরিং অ্যাপ — WhatsApp/WhatsApp Business অ্যাক্টিভিটি ও লাইভ ইন্টারনেট স্ট্যাটাস ট্র্যাক করার জন্য (Last Seen লুকানো থাকলেও)।',
          fullDescription:
            'ParentStat Google Sign-In (Credential Manager), Cloud Firestore এবং CameraX + ZXing QR পেয়ারিং দিয়ে প্যারেন্ট ও চাইল্ড ফোন যুক্ত করে। প্যারেন্ট মোডে রয়েছে ৪টি ট্যাব (Monitor, Timeline, Profiles, Settings), ১২/২৪ ঘণ্টার Clock Activity Canvas, ও ইন্টারনেট স্ট্যাটাস কার্ড। চাইল্ড মোডে রয়েছে Parent PIN-সুরক্ষিত ক্যালকুলেটর স্ক্রিন, Android 16/17/18 ব্র্যান্ড গাইড, টেলিগ্রাম-স্টাইল ৫টি অ্যাপ আইকন পিকার এবং স্থায়ী "Protected by ParentStat" নোটিফিকেশন।',
          features: [
            'স্বচ্ছ টু-ফোন QR পেয়ারিং ও অটো-রিকানেক্ট',
            'লাইভ WhatsApp / Business ও ইন্টারনেট মনিটর',
            '১২/২৪ ঘণ্টার ক্লক ক্যানভাস ও টাইমলাইন',
            'প্যারেন্ট পিন-সুরক্ষিত ক্যালকুলেটর ভিউ',
            'টেলিগ্রাম-স্টাইল ৫টি ParentStat আইকন পিকার',
            'Android 16/17/18 গাইড ও Firestore নিরাপত্তা',
          ],
          coverNote: 'ParentStat প্রিভিউ ছবি।',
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
        'ParentStat, Epaisa Task App, Mevvi — Make Friend Online, StitchBook और QRStudio — SKM PLAY TECH द्वारा बनाए गए प्रोडक्ट्स।',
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
        'SKM PLAY TECH द्वारा बनाए गए मोबाइल प्रोडक्ट्स — ParentStat, आगामी Epaisa Task App, Mevvi — Make Friend Online, StitchBook और QRStudio।',
      ctaWork: 'प्रोडक्ट्स देखें',
      circleCta: 'बात करें',
      featuredLabel: 'प्रमुख प्रोडक्ट्स',
      portraitAlt: 'SKM PLAY TECH स्टूडियो इमेज',
      identities: ['SKM PLAY TECH', 'मोबाइल ऐप्स', 'वेब टूल्स', 'डिजिटल प्रोडक्ट्स'],
      scrollDown: 'प्रोडक्ट्स हिस्से पर जाएं',
    },
    about: {
      eyebrow: 'SKM PLAY TECH के बारे में',
      heading: 'भरोसेमंद एंड्रॉइड सॉफ्टवेयर का निर्माण।',
      paragraphs: [
        'SKM PLAY TECH भारत के पश्चिम बंगाल के नदिया जिले में स्थित एक स्वतंत्र एंड्रॉइड सॉफ्टवेयर और मोबाइल ऐप डेवलपमेंट स्टूडियो है, जो रोज़मर्रा के उपयोगकर्ताओं और बढ़ते व्यवसायों के लिए व्यावहारिक व भरोसेमंद मोबाइल एप्लिकेशन तैयार करता है। बेवजह के भारी मेनू, उलझाने वाले पॉप-अप या धीमे बैकग्राउंड कोड के बजाय हमारी कंपनी साफ इंटरफेस, तेज़ रफ़्तार और आसान उपयोग पर पूरा ध्यान देती है। शुरुआती आर्किटेक्चर से लेकर UI डिज़ाइन, बैकएंड इंजीनियरिंग और ऐप-स्टोर तैयारी तक हर चरण हमारी टीम द्वारा इन-हाउस पूरा किया जाता है ताकि बजट से लेकर फ्लैगशिप एंड्रॉइड स्मार्टफोन्स तक हर डिवाइस पर सॉफ्टवेयर स्मूद चले। हर एप्लिकेशन को वास्तविक यूज़र अनुभव को ध्यान में रखकर डिज़ाइन किया जाता है। हमारा लक्ष्य बिल्कुल साफ है: ऐसा उपयोगी मोबाइल सॉफ्टवेयर बनाना जिसे कोई भी व्यक्ति कुछ ही सेकंड में समझ सके और रोज़ाना भरोसे के साथ इस्तेमाल करे।',
        'एक एंड्रॉइड-फोकस्ड सॉफ्टवेयर कंपनी के रूप में SKM PLAY TECH वास्तविक ज़रूरतों के हिसाब से कई प्रमुख श्रेणियों के मोबाइल सॉफ्टवेयर बनाती है। सबसे पहले, हम हल्के और तेज़ यूटिलिटी ऐप्स विकसित करते हैं जो कम स्टोरेज और धीमे नेटवर्क पर भी रोज़मर्रा के डिजिटल कामों को आसान बनाते हैं। दूसरे, हम छोटे दुकानदारों, स्थानीय उद्यमियों और स्वतंत्र सेवा प्रदाताओं के लिए बिज़नेस व प्रोडक्टिविटी सॉफ्टवेयर बनाते हैं ताकि वे भारी सिस्टम के बिना अपने रोज़ाना के रिकॉर्ड और कामकाज को डिजिटल तरीके से व्यवस्थित कर सकें। तीसरे, हम साफ-सुथरे सोशल व कम्युनिटी प्लेटफ़ॉर्म डिज़ाइन करते हैं जिनमें सुरक्षित बातचीत, स्पष्ट मॉडरेशन नियम और सरल मोबाइल मैसेजिंग पर जोर होता है। इसके अलावा मोबाइल इकोसिस्टम को सहारा देने के लिए हम आधुनिक वेब पोर्टल, डॉक्यूमेंटेशन हब और हल्के ब्राउज़र टूल्स भी तैयार करते हैं।',
        'SKM PLAY TECH में हर सॉफ्टवेयर सिस्टम आधुनिक मोबाइल और क्लाउड इंजीनियरिंग मानकों के साथ तैयार किया जाता है। हमारे मुख्य डेवलपमेंट वर्कफ़्लो में Android Studio और VS Code के अंदर Flutter, Dart और Kotlin का उपयोग होता है ताकि अलग-अलग स्क्रीन साइज़ पर सटीक लेआउट, तेज़ प्रदर्शन और मजबूत नेटिव एंड्रॉइड कम्पैटिबिलिटी मिल सके। बैकएंड स्तर पर हम Firebase ऑथेंटिकेशन, रियल-टाइम क्लाउड सिंकिंग और सुरक्षित डेटाबेस रूल्स जोड़ते हैं जिससे यूज़र अकाउंट और रिकॉर्ड सुरक्षित रहें। हर रिलीज़ से पहले हमारी टीम डार्क और लाइट थीम, धीमे नेटवर्क, विज़ुअल कॉन्ट्रास्ट तथा अंग्रेजी, बंगाली और हिंदी भाषाओं की पठनीयता की गहन जांच करती है ताकि भारत के क्षेत्रीय यूज़र्स और ग्लोबल एंड्रॉइड यूज़र्स दोनों को सहज अनुभव मिले।',
        'SKM PLAY TECH के लिए भरोसेमंद एंड्रॉइड सॉफ्टवेयर बनाने का मतलब सिर्फ कोड लिखना नहीं है, बल्कि पारदर्शिता और यूज़र कंट्रोल को भी उतनी ही प्राथमिकता देना है। हमारी कंपनी स्पष्ट प्राइवेसी नीतियों, साफ कम्युनिटी व बिलिंग नियमों, सरल अकाउंट डिलीट प्रक्रिया और लॉन्च के बाद लगातार मेंटेनेंस पर विशेष ध्यान देती है। यूज़र्स, पार्टनर्स और ऐप-स्टोर रिव्यू टीमें किसी भी समय skmplaytech.bond पर हमारे सार्वजनिक मानक और सपोर्ट पेज देख सकती हैं। साथ ही, हम ऐप के साइज को हल्का रखने और नियमित अपडेट देने पर भी पूरा ध्यान देते हैं। यदि आप हमारी सॉफ्टवेयर श्रेणियों के बारे में अधिक जानना चाहते हैं, किसी एंड्रॉइड प्रोजेक्ट पर सहयोग करना चाहते हैं या सुझाव देना चाहते हैं, तो आप सीधे skmplaytech@gmail.com पर ईमेल के ज़रिए हमारी टीम से संपर्क कर सकते हैं।',
      ],
      productsLabel: 'सॉफ्टवेयर श्रेणियाँ',
      productsValue: 'एंड्रॉइड यूटिलिटी ऐप्स · बिज़नेस व वर्कफ़्लो सॉफ्टवेयर · सोशल प्लेटफ़ॉर्म · वेब टूल्स',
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
        parentstat: {
          name: 'ParentStat',
          category: 'नेटिव एंड्रॉइड ऐप',
          status: 'काम जारी है',
          shortDescription:
            'Kotlin और Jetpack Compose से बना पारदर्शी टू-फोन पैरेंटल मॉनिटरिंग एंड्रॉइड ऐप — Last Seen छुपा होने पर भी WhatsApp/WhatsApp Business एक्टिविटी और लाइव इंटरनेट स्टेटस देखने के लिए।',
          fullDescription:
            'ParentStat Google Sign-In (Credential Manager), Cloud Firestore और CameraX + ZXing QR पेयरिंग के ज़रिए पैरेंट व चाइल्ड फोन को सुरक्षित रूप से जोड़ता है। पैरेंट मोड में 4 टैब (Monitor, Timeline, Profiles, Settings), 12h/24h Clock Activity Canvas और Child Internet Status Card मिलते हैं। चाइल्ड मोड में Parent PIN-सुरक्षित कैलकुलेटर स्क्रीन, Android 16/17/18 मैन्युफैक्चरर गाइड्स, Telegram-स्टाइल 5 ऐप आइकन पिकर और लगातार दिखने वाली "Protected by ParentStat" नोटिफिकेशन मिलती है।',
          features: [
            'पारदर्शी 2-फोन QR पेयरिंग और ऑटो-रीकनेक्ट',
            'लाइव WhatsApp / Business व इंटरनेट मॉनिटर',
            '12h/24h क्लॉक कैनवास और यूनिफाइड टाइमलाइन',
            'Parent PIN-सुरक्षित कैलकुलेटर स्क्रीन',
            'Telegram-स्टाइल 5 ParentStat आइकन पिकर',
            'Android 16/17/18 गाइड व सुरक्षित Firestore नियम',
          ],
          coverNote: 'ParentStat प्रीव्यू इमेज।',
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

export interface BlogPostSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category: 'Studio & Apps' | 'Product Guide' | 'Social & Safety' | 'Business & Utility';
  publishedDate: string;
  publishedIso: string;
  readTime: string;
  excerpt: string;
  keywords: string[];
  relatedPath?: string;
  relatedLabel?: string;
  sections: BlogPostSection[];
}

export const BLOG_META = {
  path: '/blog',
  seoTitle: 'SKM PLAY TECH Blog — Android Apps, Mevvi, Epaisa, StitchBook & QRStudio',
  seoDescription:
    'Read official guides, product updates, and app architecture articles from SKM PLAY TECH (skmplaytech.bond) covering Epaisa Task App, Mevvi, StitchBook, and QRStudio.',
} as const;

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: 'skmplaytech-android-apps-india',
    title: 'SKM PLAY TECH (skmplaytech): Building Practical Android & Flutter Apps in India',
    seoTitle: 'SKM PLAY TECH (skmplaytech) — Official Android & Flutter App Studio',
    seoDescription:
      'Learn how SKM PLAY TECH (skmplaytech) designs and ships practical Android mobile apps like Epaisa Task App, Mevvi, StitchBook, and QRStudio from Nadia, West Bengal.',
    category: 'Studio & Apps',
    publishedDate: 'December 17, 2026',
    publishedIso: '2026-12-17',
    readTime: '4 min read',
    excerpt:
      'An inside look at SKM PLAY TECH (skmplaytech.bond) — our Android and Flutter product ecosystem built for everyday utility, speed, and clean design.',
    keywords: [
      'skmplaytech',
      'SKM PLAY TECH',
      'skmplaytech.bond',
      'SKM PLAY TECH apps',
      'Android app studio India',
      'Flutter apps Nadia West Bengal',
    ],
    relatedPath: '/#projects',
    relatedLabel: 'View all SKM PLAY TECH apps',
    sections: [
      {
        heading: 'What SKM PLAY TECH Builds',
        paragraphs: [
          'SKM PLAY TECH (searchable online as skmplaytech) is an independent mobile application and digital product studio based in Nadia, West Bengal, India. Every application under SKM PLAY TECH is built around a single principle: solve one real everyday task cleanly without slow menus or confusing screens.',
          'Rather than shipping bloated templates, our team builds focused Android experiences using Flutter, Dart, Firebase, Android Studio, Python, and C++.',
        ],
      },
      {
        heading: 'Core Products in the SKM PLAY TECH Ecosystem',
        paragraphs: [
          'Our product lineup spans task rewards, online friendship discovery, small-business shop tools, and instant mobile utilities:',
        ],
        bullets: [
          'Epaisa Task App (epaisataskapp.in): A live task-based Android application with an in-app coin wallet, daily task tracking, and referral rewards.',
          'Mevvi — Make Friend Online: An upcoming Android social and friendship discovery app built around clean profiles and respectful conversations.',
          'StitchBook: A dedicated mobile register for tailoring shops to organize customer measurements, delivery dates, and billing.',
          'QRStudio: A fast Android QR code generator, customizer, and built-in QR scanner built in Flutter.',
        ],
      },
      {
        heading: 'Official Contact & Verification Details',
        paragraphs: [
          'Users, partners, and app-store reviewers looking for official SKM PLAY TECH information can reach our team directly at skmplaytech@gmail.com or via skmplaytech.bond. Complete app compliance documents for Mevvi are also published publicly in our Mevvi Legal Center.',
        ],
      },
    ],
  },
  {
    slug: 'epaisa-task-app-guide',
    title: 'Epaisa Task App: How Daily Tasks, Coin Wallet & Referral Rewards Work',
    seoTitle: 'Epaisa Task App Guide — Coin Wallet & Daily Tasks | SKM PLAY TECH',
    seoDescription:
      'Complete overview of Epaisa Task App by SKM PLAY TECH — discover how task-based coin earning, the built-in wallet, and referral rewards operate.',
    category: 'Product Guide',
    publishedDate: 'December 17, 2026',
    publishedIso: '2026-12-17',
    readTime: '4 min read',
    excerpt:
      'Discover how Epaisa Task App organizes simple daily activities, built-in coin wallet tracking, and referral rewards inside a single lightweight Android dashboard.',
    keywords: [
      'Epaisa Task App',
      'epaisataskapp.in',
      'Epaisa app SKM PLAY TECH',
      'daily task coin app',
      'task rewards Android app',
    ],
    relatedPath: '/#projects',
    relatedLabel: 'See Epaisa Task App details',
    sections: [
      {
        heading: 'Designed for Clear Daily Progress',
        paragraphs: [
          'Epaisa Task App is SKM PLAY TECH’s live Android product designed to make completing small daily activities effortless. Many task apps overwhelm users with cluttered banners and unclear reward balances. Epaisa keeps every active task, earned coin total, and referral summary in one readable dashboard.',
        ],
      },
      {
        heading: 'Key Features Inside Epaisa Task App',
        paragraphs: [
          'Each feature inside Epaisa is powered by Flutter and Firebase for responsive updates and straightforward account tracking:',
        ],
        bullets: [
          'Task-based coin earning: Browse clearly described daily activities with transparent coin values before starting.',
          'Built-in coin wallet: View updated coin totals and activity history directly inside the wallet screen.',
          'Referral rewards: Share an invite link with friends and track verified referral bonuses cleanly.',
          'Official web companion: Learn more at epaisataskapp.in or contact skmplaytech@gmail.com for product help.',
        ],
      },
    ],
  },
  {
    slug: 'mevvi-make-friend-online-guide',
    title: 'Mevvi — Make Friend Online: Clean Profiles, Safety Rules & Account Controls',
    seoTitle: 'Mevvi — Make Friend Online App Overview & Safety | SKM PLAY TECH',
    seoDescription:
      'Explore Mevvi (Make Friend Online) by SKM PLAY TECH — learn about friendly discovery, community safety guidelines, Firebase security, and account deletion rights.',
    category: 'Social & Safety',
    publishedDate: 'December 17, 2026',
    publishedIso: '2026-12-17',
    readTime: '5 min read',
    excerpt:
      'How Mevvi — Make Friend Online prioritizes comfortable conversations, clear community rules, and transparent privacy and account deletion controls.',
    keywords: [
      'Mevvi',
      'Mevvi Make Friend Online',
      'Mevvi app',
      'make friends online app India',
      'Mevvi privacy policy',
      'Mevvi account deletion',
    ],
    relatedPath: '/mevvi-legal',
    relatedLabel: 'Open Mevvi Legal & Product Center',
    sections: [
      {
        heading: 'Building a Comfortable Friendship & Dating Space',
        paragraphs: [
          'Mevvi — Make Friend Online is an upcoming Android application by SKM PLAY TECH built to help adults connect with genuine friends across the world without noisy social feeds.',
          'From day one, Mevvi pairs simple onboarding and clean profile screens with strict community safety guidelines and fast blocking or reporting tools.',
        ],
      },
      {
        heading: 'Transparent Policies & User Control',
        paragraphs: [
          'Before launch, SKM PLAY TECH published complete legal documentation for Mevvi on skmplaytech.bond so users and reviewers can verify every data, billing, and safety practice:',
        ],
        bullets: [
          'Privacy Policy (/privacy-policy): Explains what account data is collected, how Firebase secures records, and your privacy rights.',
          'Content & Community Guidelines (/community-guidelines): Protects users against harassment, impersonation, spam, and harmful conduct.',
          'Account Deletion (/account-deletion): Includes both a 7-step in-app deletion guide and a direct website deletion request form routed to skmplaytech@gmail.com.',
        ],
      },
    ],
  },
  {
    slug: 'stitchbook-tailoring-shop-app',
    title: 'StitchBook: Replacing Paper Registers in Tailoring Shops with Mobile Records',
    seoTitle: 'StitchBook Tailor Measurement & Order App | SKM PLAY TECH',
    seoDescription:
      'Learn how StitchBook by SKM PLAY TECH helps tailoring shops store customer measurements, track garment orders, and manage shop billing on Android.',
    category: 'Business & Utility',
    publishedDate: 'December 17, 2026',
    publishedIso: '2026-12-17',
    readTime: '3 min read',
    excerpt:
      'Why local tailoring businesses need a fast mobile register for customer measurements, delivery deadlines, and simple shop billing instead of paper notebooks.',
    keywords: [
      'StitchBook',
      'tailor measurement app',
      'tailoring shop billing app',
      'StitchBook SKM PLAY TECH',
      'boutique order tracking app',
    ],
    relatedPath: '/#projects',
    relatedLabel: 'Explore StitchBook concept',
    sections: [
      {
        heading: 'Solving Real Tailoring Shop Paperwork',
        paragraphs: [
          'Across India, thousands of tailoring shops and boutiques still track customer names, blouse or shirt measurements, fabric notes, and delivery dates inside physical notebooks. Finding an older customer’s saved measurements during busy festival seasons wastes valuable time.',
          'StitchBook is being built by SKM PLAY TECH to replace cluttered paper registers with a clean Flutter Android app tailored for quick daily entry.',
        ],
      },
      {
        heading: 'Planned Core Workflows in StitchBook',
        paragraphs: [
          'Every screen in StitchBook focuses on speed for shop owners and staff:',
        ],
        bullets: [
          'Searchable customer directory with phone numbers and visit history.',
          'Structured garment measurement cards saved per customer profile.',
          'Order status and delivery date reminders so no deadline is missed.',
          'Clear shop billing summaries for advance payments and final balance.',
        ],
      },
    ],
  },
  {
    slug: 'qrstudio-android-qr-code-app',
    title: 'QRStudio Mobile App: Fast Android QR Code Generator, Styling & Scanner',
    seoTitle: 'QRStudio Mobile App — Android QR Generator & Scanner | SKM PLAY TECH',
    seoDescription:
      'Explore QRStudio by SKM PLAY TECH — a lightweight Android mobile app built with Flutter and Dart to generate, customize, download, and scan QR codes fast.',
    category: 'Business & Utility',
    publishedDate: 'December 17, 2026',
    publishedIso: '2026-12-17',
    readTime: '3 min read',
    excerpt:
      'How QRStudio combines instant QR creation, clean color styling, one-tap export, and a built-in scanner inside one lightweight Flutter Android app.',
    keywords: [
      'QRStudio',
      'QRStudio app',
      'QR code generator Android app',
      'QR scanner Flutter app',
      'SKM PLAY TECH QRStudio',
    ],
    relatedPath: '/#projects',
    relatedLabel: 'View QRStudio details',
    sections: [
      {
        heading: 'Why We Built QRStudio as a Native-Feel Mobile App',
        paragraphs: [
          'Whether sharing a shop payment link, website URL, Wi-Fi login, or contact card, small businesses and creators frequently need a crisp QR code right from their phone. Many existing QR apps bury basic exports behind heavy ads or slow multi-step screens.',
          'QRStudio is an Android mobile app engineered by SKM PLAY TECH with Flutter and Dart so generating and scanning QR codes takes just seconds.',
        ],
      },
      {
        heading: 'What QRStudio Offers',
        paragraphs: [
          'QRStudio brings both creation and scanning together in a clean monochrome-friendly interface:',
        ],
        bullets: [
          'Instant QR code generation for website URLs, plain text, and contact links.',
          'Color and style customization while preserving reliable scan contrast.',
          'One-click clean image download ready for print, posters, or WhatsApp sharing.',
          'Built-in camera QR code scanner so you only need one lightweight app.',
        ],
      },
    ],
  },
] as const;

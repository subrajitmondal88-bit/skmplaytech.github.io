export type LanguageCode = 'en' | 'bn' | 'hi';
export type ThemeMode = 'dark' | 'light';
export type ProjectFilterGroup = 'all' | 'mobile' | 'web-digital' | 'concept';
export type LegalPolicyId = 'privacy' | 'terms' | 'guidelines' | 'refund' | 'accountDeletion';

export interface SocialLinkConfig {
  id: 'email' | 'whatsapp' | 'instagram' | 'linkedin' | 'github' | 'facebook';
  label: string;
  value?: string;
  href: string;
  configured: boolean;
}

export interface SkillCategoryConfig {
  id: 'appDev' | 'webDev' | 'tools' | 'design';
  index: string;
  items: string[];
}

export interface ProjectConfig {
  id: 'epaisa' | 'mevvi' | 'stitchbook' | 'qrstudio' | 'parentstat';
  index: string;
  filterGroup: Exclude<ProjectFilterGroup, 'all'>;
  coverImage: string;
  isConceptualCover: boolean;
  technologies: string[];
  liveUrl?: string;
  liveUrlConfirmed?: boolean;
}

export const PORTFOLIO_CONFIG = {
  site: {
    brandName: 'SKM PLAY TECH',
    monogram: 'SKM',
    domain: 'skmplaytech.bond',
    websiteUrl: 'https://skmplaytech.bond',
    location: 'Nadia, West Bengal, India - 741257',
  },

  company: {
    name: 'SKM PLAY TECH',
    displayNameUpper: 'SKM PLAY TECH',
  },

  resume: {
    fileName: 'SKM_PLAY_TECH_Profile.pdf',
  },

  contact: {
    email: 'skmplaytech@gmail.com',
    whatsappNumber: '+91 96095 66782',
    whatsappUrl: 'https://wa.me/919609566782',
    /**
     * Direct email delivery endpoint via FormSubmit AJAX for skmplaytech@gmail.com
     */
    formEndpoint: 'https://formsubmit.co/ajax/skmplaytech@gmail.com',
  },

  legalPolicyIds: [
    'privacy',
    'terms',
    'guidelines',
    'refund',
    'accountDeletion',
  ] as LegalPolicyId[],

  socialLinks: [
    {
      id: 'email',
      label: 'Email',
      value: 'skmplaytech@gmail.com',
      href: 'mailto:skmplaytech@gmail.com',
      configured: true,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: '+91 96095 66782',
      href: 'https://wa.me/919609566782',
      configured: true,
    },
    { id: 'instagram', label: 'Instagram', href: '', configured: false },
    { id: 'linkedin', label: 'LinkedIn', href: '', configured: false },
    { id: 'github', label: 'GitHub', href: '', configured: false },
    { id: 'facebook', label: 'Facebook', href: '', configured: false },
  ] as SocialLinkConfig[],

  skills: [
    {
      id: 'appDev',
      index: '01',
      items: ['Flutter', 'Dart', 'Kotlin', 'Firebase', 'Android App Development'],
    },
    {
      id: 'webDev',
      index: '02',
      items: ['HTML', 'CSS', 'JavaScript', 'Responsive Web Design'],
    },
    {
      id: 'tools',
      index: '03',
      items: ['Android Studio', 'VS Code', 'Tally'],
    },
    {
      id: 'design',
      index: '04',
      items: [
        'UI/UX Design',
        'Website Design',
        'Mobile App Interface Design',
        'QR Code Design',
        'Digital Branding',
        'Project Planning',
      ],
    },
  ] as SkillCategoryConfig[],

  projects: [
    {
      id: 'epaisa',
      index: '01',
      filterGroup: 'mobile',
      coverImage: '/src/assets/images/project_epaisa_cover_1797103847090.jpg',
      isConceptualCover: true,
      technologies: ['Flutter', 'Dart', 'Kotlin', 'Firebase', 'Android Studio'],
    },
    {
      id: 'mevvi',
      index: '02',
      filterGroup: 'mobile',
      coverImage: '/src/assets/images/project_mevvi_cover_1797103848100.jpg',
      isConceptualCover: true,
      technologies: ['Flutter', 'Mobile UI/UX', 'Social App Concept'],
    },
    {
      id: 'stitchbook',
      index: '03',
      filterGroup: 'concept',
      coverImage: '/src/assets/images/project_stitchbook_cover_1797103846738.jpg',
      isConceptualCover: true,
      technologies: ['Flutter', 'Mobile UI/UX', 'Product Planning'],
    },
    {
      id: 'qrstudio',
      index: '04',
      filterGroup: 'mobile',
      coverImage: '/src/assets/images/project_qrstudio_cover_1797103849038.jpg',
      isConceptualCover: true,
      technologies: ['Flutter', 'Dart', 'Kotlin', 'Android Studio', 'QR Code Design'],
    },
    {
      id: 'parentstat',
      index: '05',
      filterGroup: 'mobile',
      coverImage: '/src/assets/images/project_parentstat_cover_1798206420005.jpg',
      isConceptualCover: true,
      technologies: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Firebase', 'Cloud Firestore', 'CameraX'],
    },
  ] as ProjectConfig[],
} as const;

import type {
  LanguageCode,
  ProjectConfig,
  ProjectFilterGroup,
  ThemeMode,
} from '../config/portfolioConfig';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFieldErrorKey =
  | 'nameRequired'
  | 'nameShort'
  | 'emailRequired'
  | 'emailInvalid'
  | 'subjectRequired'
  | 'subjectShort'
  | 'messageRequired'
  | 'messageShort';

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, ContactFieldErrorKey>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = 'nameRequired';
  } else if (name.length < 2) {
    errors.name = 'nameShort';
  }

  if (!email) {
    errors.email = 'emailRequired';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'emailInvalid';
  }

  if (!subject) {
    errors.subject = 'subjectRequired';
  } else if (subject.length < 3) {
    errors.subject = 'subjectShort';
  }

  if (!message) {
    errors.message = 'messageRequired';
  } else if (message.length < 10) {
    errors.message = 'messageShort';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function filterProjects(
  projects: readonly ProjectConfig[],
  group: ProjectFilterGroup
): ProjectConfig[] {
  if (group === 'all') {
    return [...projects];
  }
  return projects.filter((project) => project.filterGroup === group);
}

export function resolveInitialTheme(storedValue: string | null | undefined): ThemeMode {
  if (storedValue === 'light' || storedValue === 'dark') {
    return storedValue;
  }
  return 'dark';
}

export function resolveInitialLanguage(storedValue: string | null | undefined): LanguageCode {
  if (storedValue === 'en' || storedValue === 'bn' || storedValue === 'hi') {
    return storedValue;
  }
  return 'en';
}

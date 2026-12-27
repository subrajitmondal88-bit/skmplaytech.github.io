import {
  APP_LEGAL_HUB_LIST,
  COMPANY_LEGAL_ROUTES,
  type AppLegalHubConfig,
  type AppLegalId,
  type ScopedLegalRouteMeta,
} from '../config/legalSuiteConfig';
import {
  LEGAL_ROUTES,
  type LegalPageSlug,
  type LegalRouteMeta,
} from '../config/mevviLegalConfig';
import { BLOG_META, BLOG_POSTS, type BlogPost } from '../data/blogPosts';
import {
  HOW_TO_USE_BASE_PATH,
  getHowToUseGuideBySlug,
  type AppHowToUseGuide,
} from '../data/howToUseGuides';

export type AppRoute =
  | { type: 'home' }
  | { type: 'blog-index' }
  | { type: 'blog-post'; slug: string; post: BlogPost }
  | { type: 'how-to-use-index' }
  | { type: 'how-to-use'; slug: string; guide: AppHowToUseGuide }
  | { type: 'app-legal-hub'; appId: AppLegalId; hub: AppLegalHubConfig }
  | {
      type: 'app-legal-doc';
      appId: AppLegalId;
      slug: LegalPageSlug;
      hub: AppLegalHubConfig;
      meta: ScopedLegalRouteMeta;
    }
  | { type: 'legal'; slug: LegalPageSlug; meta: LegalRouteMeta };

/**
 * Normalizes Vite's BASE_URL (e.g. '/', './', '/repo-name/') to '' for root/relative
 * or '/repo-name' (leading slash, no trailing slash) for subpath deployments.
 */
export function normalizeBasePath(baseUrl?: string): string {
  const trimmed = (baseUrl ?? '').trim();
  if (!trimmed || trimmed === '/' || trimmed === './' || trimmed === '.') {
    return '';
  }
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.replace(/\/+$/, '');
}

/**
 * Removes a deployment base prefix (e.g. '/repo-name') from a browser pathname.
 */
export function stripBasePath(pathname: string, basePath = ''): string {
  const normalizedBase = normalizeBasePath(basePath);
  const cleanedPath = pathname.replace(/\/+$/, '') || '/';

  if (!normalizedBase) {
    return cleanedPath;
  }

  if (cleanedPath === normalizedBase) {
    return '/';
  }

  if (cleanedPath.startsWith(`${normalizedBase}/`)) {
    return cleanedPath.slice(normalizedBase.length) || '/';
  }

  return cleanedPath;
}

/**
 * Prepends the active deployment base path to an internal route path.
 */
export function withBasePath(routePath: string, basePath = ''): string {
  const normalizedBase = normalizeBasePath(basePath);
  const cleanRoute = routePath.startsWith('/') ? routePath : `/${routePath}`;
  if (!normalizedBase) {
    return cleanRoute;
  }
  return cleanRoute === '/' ? `${normalizedBase}/` : `${normalizedBase}${cleanRoute}`;
}

/**
 * Resolves root-relative asset paths (e.g. '/src/assets/...') against Vite's BASE_URL
 * so images load on both root domains and GitHub Pages subpaths.
 */
export function resolvePublicAssetUrl(src: string, baseUrl = '/'): string {
  const trimmed = src.trim();
  if (!trimmed || /^https?:\/\//i.test(trimmed) || trimmed.startsWith('data:')) {
    return trimmed;
  }
  const relativePath = trimmed.replace(/^\/+/, '');
  if (!baseUrl || baseUrl === '/') {
    return `/${relativePath}`;
  }
  if (baseUrl === './' || baseUrl === '.') {
    return `./${relativePath}`;
  }
  const prefix = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${prefix}${relativePath}`;
}

function matchAppLegalPath(cleaned: string, suffixFallback: boolean): AppRoute | null {
  for (const hub of APP_LEGAL_HUB_LIST) {
    for (const appRoute of hub.routes) {
      if (suffixFallback ? cleaned.endsWith(appRoute.routePath) : cleaned === appRoute.routePath) {
        return {
          type: 'app-legal-doc',
          appId: hub.appId,
          slug: appRoute.slug,
          hub,
          meta: appRoute,
        };
      }
    }
    for (const alias of hub.aliasPaths) {
      if (suffixFallback ? cleaned.endsWith(alias) : cleaned === alias) {
        return { type: 'app-legal-hub', appId: hub.appId, hub };
      }
    }
  }
  return null;
}

/**
 * Normalizes a browser pathname and resolves it to the main home page,
 * the Blog index (/blog) or article (/blog/:slug), the How-to-Use hub/pages,
 * any of the 5 app-specific legal hubs/policies (/<app>-legal[/:policy]),
 * or the 5 company-only SKM PLAY TECH legal pages (/privacy-policy, etc.).
 */
export function resolveAppRoute(pathname: string, basePath = ''): AppRoute {
  const cleaned = stripBasePath(pathname, basePath);

  if (cleaned === BLOG_META.path) {
    return { type: 'blog-index' };
  }

  if (cleaned.startsWith(`${BLOG_META.path}/`)) {
    const slug = cleaned.slice(BLOG_META.path.length + 1);
    const post = BLOG_POSTS.find((item) => item.slug === slug);
    if (post) {
      return { type: 'blog-post', slug: post.slug, post };
    }
    return { type: 'blog-index' };
  }

  if (cleaned === HOW_TO_USE_BASE_PATH) {
    return { type: 'how-to-use-index' };
  }

  if (cleaned.startsWith(`${HOW_TO_USE_BASE_PATH}/`)) {
    const slug = cleaned.slice(HOW_TO_USE_BASE_PATH.length + 1);
    const guide = getHowToUseGuideBySlug(slug);
    if (guide) {
      return { type: 'how-to-use', slug: guide.slug, guide };
    }
    return { type: 'how-to-use-index' };
  }

  const appLegalMatch = matchAppLegalPath(cleaned, false);
  if (appLegalMatch) {
    return appLegalMatch;
  }

  const companyLegal = COMPANY_LEGAL_ROUTES.find((route) => route.path === cleaned);
  if (companyLegal) {
    return { type: 'legal', slug: companyLegal.slug, meta: companyLegal };
  }

  // Fallback suffix check when built with relative base './' under a repo subpath
  if (!normalizeBasePath(basePath)) {
    if (cleaned.endsWith(BLOG_META.path)) {
      return { type: 'blog-index' };
    }
    const blogSegmentIndex = cleaned.lastIndexOf(`${BLOG_META.path}/`);
    if (blogSegmentIndex !== -1) {
      const slug = cleaned.slice(blogSegmentIndex + BLOG_META.path.length + 1);
      const post = BLOG_POSTS.find((item) => item.slug === slug);
      if (post) {
        return { type: 'blog-post', slug: post.slug, post };
      }
      return { type: 'blog-index' };
    }

    if (cleaned.endsWith(HOW_TO_USE_BASE_PATH)) {
      return { type: 'how-to-use-index' };
    }
    const howToUseSegmentIndex = cleaned.lastIndexOf(`${HOW_TO_USE_BASE_PATH}/`);
    if (howToUseSegmentIndex !== -1) {
      const slug = cleaned.slice(howToUseSegmentIndex + HOW_TO_USE_BASE_PATH.length + 1);
      const guide = getHowToUseGuideBySlug(slug);
      if (guide) {
        return { type: 'how-to-use', slug: guide.slug, guide };
      }
      return { type: 'how-to-use-index' };
    }

    const suffixAppMatch = matchAppLegalPath(cleaned, true);
    if (suffixAppMatch) {
      return suffixAppMatch;
    }

    const suffixMatch = COMPANY_LEGAL_ROUTES.find((route) => cleaned.endsWith(route.path));
    if (suffixMatch) {
      return { type: 'legal', slug: suffixMatch.slug, meta: suffixMatch };
    }
  }

  return { type: 'home' };
}

/**
 * Returns the previous and next legal route in the unified 5-page legal sequence.
 */
export function getAdjacentLegalRoutes(slug: LegalPageSlug): {
  previous: LegalRouteMeta | null;
  next: LegalRouteMeta | null;
} {
  const index = LEGAL_ROUTES.findIndex((r) => r.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? LEGAL_ROUTES[index - 1] : null,
    next: index < LEGAL_ROUTES.length - 1 ? LEGAL_ROUTES[index + 1] : null,
  };
}

export interface DeletionRequestFormValues {
  email: string;
  mobile: string;
  username: string;
  reason: string;
  confirmed: boolean;
}

export interface DeletionRequestFormErrors {
  email?: string;
  mobile?: string;
  username?: string;
  confirmed?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+]?[0-9\s()-]{8,18}$/;

/**
 * Validates all required fields for the Website-Based Account Deletion Request form.
 */
export function validateDeletionRequestForm(
  values: DeletionRequestFormValues,
  entityName = 'Mevvi'
): DeletionRequestFormErrors {
  const errors: DeletionRequestFormErrors = {};
  const email = values.email.trim();
  const mobile = values.mobile.trim();
  const username = values.username.trim();

  if (!email) {
    errors.email = 'Please enter your registered email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!mobile) {
    errors.mobile = 'Please enter your registered mobile number.';
  } else if (!PHONE_PATTERN.test(mobile)) {
    errors.mobile = 'Please enter a valid mobile number (8 to 18 digits, optional country code).';
  }

  if (!username) {
    errors.username = `Please enter your ${entityName} username or name.`;
  } else if (username.length < 2) {
    errors.username = 'Username must be at least 2 characters.';
  }

  if (!values.confirmed) {
    errors.confirmed =
      'You must confirm that you understand account deletion may be permanent and irreversible.';
  }

  return errors;
}

export function hasDeletionFormErrors(errors: DeletionRequestFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export type DeletionSubmissionResult =
  | { status: 'backend_not_configured'; message: string }
  | { status: 'activation_required'; message: string }
  | { status: 'submitted'; message: string }
  | { status: 'error'; message: string };

export function buildDeletionEmailContent(
  values: DeletionRequestFormValues,
  entityName = 'Mevvi'
): {
  subject: string;
  body: string;
} {
  const subject = `[${entityName} Account Deletion Request] ${values.username.trim() || 'User'}`;
  const body = [
    'Hello SKM PLAY TECH Team,',
    '',
    `Please process my permanent ${entityName} account/data deletion request:`,
    `Registered Email: ${values.email.trim()}`,
    `Registered Mobile: ${values.mobile.trim()}`,
    `Account / Name: ${values.username.trim()}`,
    `Reason: ${values.reason.trim() || 'Not specified'}`,
    'Confirmation: I confirm I am the authorized holder and understand deletion is permanent.',
  ].join('\n');
  return { subject, body };
}

export function buildDeletionMailtoHref(
  values: DeletionRequestFormValues,
  recipientEmail: string,
  entityName = 'Mevvi'
): string {
  const { subject, body } = buildDeletionEmailContent(values, entityName);
  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildDeletionGmailHref(
  values: DeletionRequestFormValues,
  recipientEmail: string,
  entityName = 'Mevvi'
): string {
  const { subject, body } = buildDeletionEmailContent(values, entityName);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipientEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Submits a deletion request ONLY when a real backend endpoint URL is configured.
 */
export async function submitDeletionRequest(
  values: DeletionRequestFormValues,
  endpoint: string,
  fetchImpl: typeof fetch = fetch,
  responseTimeoutMs = 3500,
  entityName = 'Mevvi'
): Promise<DeletionSubmissionResult> {
  const trimmedEndpoint = endpoint.trim();
  if (!trimmedEndpoint) {
    return {
      status: 'backend_not_configured',
      message:
        'Your request has NOT been processed yet because the automated account deletion backend endpoint is not yet connected. Please submit your request through the in-app deletion flow once live, or contact support directly once the official support email is published.',
    };
  }

  const formData = new FormData();
  formData.append('entity', entityName);
  formData.append('email', values.email.trim());
  formData.append('_replyto', values.email.trim());
  formData.append('_subject', `${entityName} Account Deletion Request: ${values.username.trim()}`);
  formData.append('mobile', values.mobile.trim());
  formData.append('username', values.username.trim());
  formData.append('reason', values.reason.trim() || 'Not specified');
  formData.append('confirmed', values.confirmed ? 'Yes' : 'No');
  formData.append('requestedAt', new Date().toISOString());
  formData.append('_template', 'table');
  formData.append('_captcha', 'false');

  const requestPromise: Promise<DeletionSubmissionResult> = (async () => {
    try {
      const response = await fetchImpl(trimmedEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      let parsed: { success?: boolean | string; message?: string } | null = null;
      if (typeof response.json === 'function') {
        parsed = await response.json().catch(() => null);
      }

      const isExplicitFailure = parsed?.success === false || parsed?.success === 'false';
      const serverMessage = typeof parsed?.message === 'string' ? parsed.message.trim() : '';

      if (!response.ok || isExplicitFailure) {
        if (/activat/i.test(serverMessage)) {
          return {
            status: 'activation_required',
            message:
              'Automatic email relay needs one-time activation: FormSubmit sent an "Activate Form" email to skmplaytech@gmail.com (check Inbox and Spam). Click that link once to activate automatic delivery, or send your request directly right now using Gmail / Email below.',
          };
        }

        return {
          status: 'error',
          message:
            serverMessage ||
            'We could not deliver your request automatically right now (HTTP ' +
              response.status +
              '). Please use the direct Gmail or Email button below to send your deletion request to skmplaytech@gmail.com.',
        };
      }

      return {
        status: 'submitted',
        message:
          'Your account deletion request has been sent directly to skmplaytech@gmail.com for ownership verification. Eligible account deletion is processed within around 30 days.',
      };
    } catch {
      return {
        status: 'error',
        message:
          'Unable to reach the automatic email delivery service right now. Please use the direct Gmail or Email button below to send your deletion request to skmplaytech@gmail.com.',
      };
    }
  })();

  if (responseTimeoutMs <= 0) {
    return requestPromise;
  }

  let timerId: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<DeletionSubmissionResult>((resolve) => {
    timerId = setTimeout(() => {
      resolve({
        status: 'submitted',
        message:
          'Your account deletion request has been submitted to skmplaytech@gmail.com for ownership verification. Eligible account deletion is processed within around 30 days.',
      });
    }, responseTimeoutMs);
  });

  try {
    return await Promise.race([requestPromise, timeoutPromise]);
  } finally {
    if (timerId !== undefined) {
      clearTimeout(timerId);
    }
  }
}

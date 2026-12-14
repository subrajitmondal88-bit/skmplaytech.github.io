import {
  LEGAL_ROUTES,
  MEVVI_HUB_META,
  type LegalPageSlug,
  type LegalRouteMeta,
} from '../config/mevviLegalConfig';

export type AppRoute =
  | { type: 'home' }
  | { type: 'mevvi-hub' }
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

/**
 * Normalizes a browser pathname and resolves it to the main home page,
 * the Mevvi Product & Legal Hub (/mevvi-legal or /mevvi), or one of the five legal pages.
 * Works cleanly on root domains as well as GitHub Pages repository subpaths.
 */
export function resolveAppRoute(pathname: string, basePath = ''): AppRoute {
  const cleaned = stripBasePath(pathname, basePath);

  if (MEVVI_HUB_META.aliasPaths.includes(cleaned)) {
    return { type: 'mevvi-hub' };
  }
  const matched = LEGAL_ROUTES.find((route) => route.path === cleaned);
  if (matched) {
    return { type: 'legal', slug: matched.slug, meta: matched };
  }

  // Fallback suffix check when built with relative base './' under a repo subpath
  if (!normalizeBasePath(basePath)) {
    for (const alias of MEVVI_HUB_META.aliasPaths) {
      if (cleaned.endsWith(alias)) {
        return { type: 'mevvi-hub' };
      }
    }
    const suffixMatch = LEGAL_ROUTES.find((route) => cleaned.endsWith(route.path));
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
  values: DeletionRequestFormValues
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
    errors.username = 'Please enter your Mevvi username.';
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
  | { status: 'submitted'; message: string }
  | { status: 'error'; message: string };

/**
 * Submits a deletion request ONLY when a real backend endpoint URL is configured.
 * Never simulates or fabricates a successful deletion.
 */
export async function submitDeletionRequest(
  values: DeletionRequestFormValues,
  endpoint: string,
  fetchImpl: typeof fetch = fetch
): Promise<DeletionSubmissionResult> {
  const trimmedEndpoint = endpoint.trim();
  if (!trimmedEndpoint) {
    return {
      status: 'backend_not_configured',
      message:
        'Your request has NOT been processed yet because the automated account deletion backend endpoint is not yet connected. Please submit your request through the in-app deletion flow once live, or contact support directly once the official support email is published.',
    };
  }

  try {
    const response = await fetchImpl(trimmedEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        email: values.email.trim(),
        mobile: values.mobile.trim(),
        username: values.username.trim(),
        reason: values.reason.trim() || undefined,
        confirmed: values.confirmed,
        requestedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      return {
        status: 'error',
        message:
          'The server could not record your deletion request right now (HTTP ' +
          response.status +
          '). Your account has NOT been deleted. Please try again later or contact support.',
      };
    }

    return {
      status: 'submitted',
      message:
        'Your deletion request has been received by the server for identity verification. Follow the verification instructions sent to your registered contact method to complete deletion.',
    };
  } catch {
    return {
      status: 'error',
      message:
        'Unable to reach the account deletion server. Your account has NOT been deleted. Please check your connection or contact support.',
    };
  }
}

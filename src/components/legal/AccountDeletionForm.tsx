import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, Info, Loader2, Mail, Send } from 'lucide-react';
import { MEVVI_LEGAL_CONFIG } from '../../config/mevviLegalConfig';
import {
  buildDeletionGmailHref,
  buildDeletionMailtoHref,
  hasDeletionFormErrors,
  submitDeletionRequest,
  validateDeletionRequestForm,
  type DeletionRequestFormErrors,
  type DeletionRequestFormValues,
  type DeletionSubmissionResult,
} from '../../utils/legalLogic';

const INITIAL_VALUES: DeletionRequestFormValues = {
  email: '',
  mobile: '',
  username: '',
  reason: '',
  confirmed: false,
};

interface AccountDeletionFormProps {
  entityName?: string;
  supportEmail?: string;
  endpoint?: string;
  usernameLabel?: string;
  usernamePlaceholder?: string;
}

export function AccountDeletionForm({
  entityName = MEVVI_LEGAL_CONFIG.appName,
  supportEmail = MEVVI_LEGAL_CONFIG.supportEmail,
  endpoint = MEVVI_LEGAL_CONFIG.deletionRequestEndpoint,
  usernameLabel = 'Username',
  usernamePlaceholder,
}: AccountDeletionFormProps) {
  const [values, setValues] = useState<DeletionRequestFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<DeletionRequestFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<DeletionSubmissionResult | null>(null);
  const [fallbackMailtoHref, setFallbackMailtoHref] = useState<string>('');
  const [fallbackGmailHref, setFallbackGmailHref] = useState<string>('');

  const resolvedPlaceholder = usernamePlaceholder ?? `Your ${entityName} username or name`;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResult(null);

    const validationErrors = validateDeletionRequestForm(values, entityName);
    setErrors(validationErrors);
    if (hasDeletionFormErrors(validationErrors)) {
      return;
    }

    const submittedValues: DeletionRequestFormValues = { ...values };
    setFallbackMailtoHref(buildDeletionMailtoHref(submittedValues, supportEmail, entityName));
    setFallbackGmailHref(buildDeletionGmailHref(submittedValues, supportEmail, entityName));
    setIsSubmitting(true);

    try {
      const submissionResult = await submitDeletionRequest(
        submittedValues,
        endpoint,
        fetch,
        3500,
        entityName
      );
      setResult(submissionResult);
      if (submissionResult.status === 'submitted') {
        setValues(INITIAL_VALUES);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const clearFieldError = (field: keyof DeletionRequestFormErrors) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  return (
    <div className="mt-6 rounded-xl border border-[#E5E5E5] dark:border-[#262626] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-5 sm:p-7">
      <div className="mb-6 border-b border-[#E5E5E5] dark:border-[#222222] pb-4">
        <h3 className="font-display text-lg font-semibold text-black dark:text-white">
          Website-Based Account Deletion Request
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
          Provide the exact details associated with your {entityName} account or inquiry. Your
          request is sent directly to{' '}
          <span className="font-medium text-black dark:text-white">{supportEmail}</span> so our
          verification team can confirm ownership.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="deletion-email"
              className="block text-sm font-medium text-black dark:text-white"
            >
              Registered email address <span aria-hidden="true">*</span>
            </label>
            <input
              id="deletion-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={values.email}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, email: e.target.value }));
                clearFieldError('email');
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'deletion-email-error' : undefined}
              placeholder="name@example.com"
              className="mt-2 block w-full rounded-lg border border-[#D4D4D4] dark:border-[#333333] bg-white dark:bg-black px-3.5 py-2.5 text-sm text-black dark:text-white placeholder:text-[#737373] focus:border-black dark:focus:border-white focus:outline-none"
            />
            {errors.email && (
              <p
                id="deletion-email-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-black dark:text-white"
              >
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="deletion-mobile"
              className="block text-sm font-medium text-black dark:text-white"
            >
              Registered mobile number <span aria-hidden="true">*</span>
            </label>
            <input
              id="deletion-mobile"
              name="mobile"
              type="tel"
              autoComplete="tel"
              required
              value={values.mobile}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, mobile: e.target.value }));
                clearFieldError('mobile');
              }}
              aria-invalid={Boolean(errors.mobile)}
              aria-describedby={errors.mobile ? 'deletion-mobile-error' : undefined}
              placeholder="+91 98765 43210"
              className="mt-2 block w-full rounded-lg border border-[#D4D4D4] dark:border-[#333333] bg-white dark:bg-black px-3.5 py-2.5 text-sm text-black dark:text-white placeholder:text-[#737373] focus:border-black dark:focus:border-white focus:outline-none"
            />
            {errors.mobile && (
              <p
                id="deletion-mobile-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-black dark:text-white"
              >
                {errors.mobile}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="deletion-username"
            className="block text-sm font-medium text-black dark:text-white"
          >
            {usernameLabel} <span aria-hidden="true">*</span>
          </label>
          <input
            id="deletion-username"
            name="username"
            type="text"
            autoComplete="username"
            required
            value={values.username}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, username: e.target.value }));
              clearFieldError('username');
            }}
            aria-invalid={Boolean(errors.username)}
            aria-describedby={errors.username ? 'deletion-username-error' : undefined}
            placeholder={resolvedPlaceholder}
            className="mt-2 block w-full rounded-lg border border-[#D4D4D4] dark:border-[#333333] bg-white dark:bg-black px-3.5 py-2.5 text-sm text-black dark:text-white placeholder:text-[#737373] focus:border-black dark:focus:border-white focus:outline-none"
          />
          {errors.username && (
            <p
              id="deletion-username-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-black dark:text-white"
            >
              {errors.username}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="deletion-reason"
            className="block text-sm font-medium text-black dark:text-white"
          >
            Optional reason for deletion
          </label>
          <textarea
            id="deletion-reason"
            name="reason"
            rows={3}
            value={values.reason}
            onChange={(e) => setValues((prev) => ({ ...prev, reason: e.target.value }))}
            placeholder={`Optional: tell us why you are deleting your ${entityName} record`}
            className="mt-2 block w-full rounded-lg border border-[#D4D4D4] dark:border-[#333333] bg-white dark:bg-black px-3.5 py-2.5 text-sm text-black dark:text-white placeholder:text-[#737373] focus:border-black dark:focus:border-white focus:outline-none"
          />
        </div>

        <div className="rounded-lg border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-black p-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              id="deletion-confirmed"
              name="confirmed"
              type="checkbox"
              checked={values.confirmed}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, confirmed: e.target.checked }));
                clearFieldError('confirmed');
              }}
              aria-invalid={Boolean(errors.confirmed)}
              aria-describedby={errors.confirmed ? 'deletion-confirmed-error' : undefined}
              className="mt-1 h-4 w-4 shrink-0 rounded border-[#737373] accent-black dark:accent-white"
            />
            <span className="text-sm leading-relaxed text-[#262626] dark:text-[#D4D4D4]">
              I confirm that I am the authorized holder of this {entityName} account or record and
              understand that deletion is permanent and irreversible once completed.
            </span>
          </label>
          {errors.confirmed && (
            <p
              id="deletion-confirmed-error"
              role="alert"
              className="mt-2 pl-7 text-xs font-medium text-black dark:text-white"
            >
              {errors.confirmed}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-black dark:bg-white px-5 py-2.5 text-sm font-semibold text-white dark:text-black hover:opacity-85 disabled:opacity-50 transition-opacity cursor-pointer"
          >
            {isSubmitting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Send className="h-4 w-4" aria-hidden="true" />
            )}
            {isSubmitting ? 'Sending...' : 'Submit deletion request'}
          </button>

          {result && (
            <button
              type="button"
              onClick={() => {
                setValues(INITIAL_VALUES);
                setErrors({});
                setResult(null);
              }}
              className="inline-flex items-center justify-center rounded-lg border border-[#D4D4D4] dark:border-[#333333] px-4 py-2.5 text-sm font-medium text-[#404040] dark:text-[#D4D4D4] hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white transition-colors cursor-pointer"
            >
              Reset form
            </button>
          )}
        </div>

        {result && (
          <div
            role={
              result.status === 'error' || result.status === 'activation_required'
                ? 'alert'
                : 'status'
            }
            aria-live="polite"
            className="rounded-lg border border-black dark:border-white bg-white dark:bg-black p-4 space-y-3"
          >
            <div className="flex items-start gap-3">
              {result.status === 'submitted' ? (
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-black dark:text-white"
                  aria-hidden="true"
                />
              ) : result.status === 'backend_not_configured' ? (
                <Info
                  className="mt-0.5 h-5 w-5 shrink-0 text-black dark:text-white"
                  aria-hidden="true"
                />
              ) : (
                <AlertCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-black dark:text-white"
                  aria-hidden="true"
                />
              )}
              <div className="space-y-1.5">
                <p className="text-sm font-semibold text-black dark:text-white">
                  {result.status === 'submitted'
                    ? 'Submit Success'
                    : result.status === 'activation_required'
                      ? 'One-Time Inbox Activation Required'
                      : result.status === 'backend_not_configured'
                        ? 'Backend endpoint not configured'
                        : 'Send directly via Gmail or Email'}
                </p>
                <p className="text-sm leading-relaxed text-[#404040] dark:text-[#C7C7C7]">
                  {result.message}
                </p>
              </div>
            </div>

            {(result.status === 'error' || result.status === 'activation_required') &&
              (fallbackGmailHref || fallbackMailtoHref) && (
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  {fallbackGmailHref && (
                    <a
                      href={fallbackGmailHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-black text-white dark:bg-white dark:text-black px-4 py-2 text-xs font-semibold hover:opacity-85 transition-opacity"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Send via Gmail ({supportEmail})</span>
                    </a>
                  )}
                  {fallbackMailtoHref && (
                    <a
                      href={fallbackMailtoHref}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#D4D4D4] dark:border-[#333333] px-4 py-2 text-xs font-semibold text-black dark:text-white hover:border-black dark:hover:border-white transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open Email App</span>
                    </a>
                  )}
                </div>
              )}
          </div>
        )}
      </form>
    </div>
  );
}

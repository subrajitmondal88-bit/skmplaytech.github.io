import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import type { TranslationDictionary } from '../i18n/translations';
import {
  hasValidationErrors,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolioLogic';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  t: TranslationDictionary;
}

const SOCIAL_ICON_MAP = {
  email: Mail,
  whatsapp: MessageCircle,
  instagram: Instagram,
  linkedin: Linkedin,
  github: Github,
  facebook: Facebook,
} as const;

type SubmitState = 'idle' | 'submitting' | 'success' | 'fallback';

export function ContactSection({ t }: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [fallbackMailtoHref, setFallbackMailtoHref] = useState<string>('');

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitState !== 'idle') {
      setSubmitState('idle');
    }
  };

  const buildMailtoLink = (formValues: ContactFormValues) => {
    const subject = encodeURIComponent(`[SKM PLAY TECH] ${formValues.subject.trim()}`);
    const body = encodeURIComponent(
      `Name: ${formValues.name.trim()}\nEmail: ${formValues.email.trim()}\n\nMessage:\n${formValues.message.trim()}`
    );
    return `mailto:${PORTFOLIO_CONFIG.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);

    if (hasValidationErrors(validationErrors)) {
      return;
    }

    const mailtoHref = buildMailtoLink(values);
    setFallbackMailtoHref(mailtoHref);
    setSubmitState('submitting');

    try {
      const formData = new FormData();
      formData.append('name', values.name.trim());
      formData.append('email', values.email.trim());
      formData.append('_replyto', values.email.trim());
      formData.append('_subject', `SKM PLAY TECH Contact: ${values.subject.trim()}`);
      formData.append('subject', values.subject.trim());
      formData.append('message', values.message.trim());
      formData.append('_template', 'table');
      formData.append('_captcha', 'false');

      let timerId: ReturnType<typeof setTimeout> | undefined;
      const responsePromise = fetch(PORTFOLIO_CONFIG.contact.formEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      }).then(async (response) => {
        const parsed = (await response.json().catch(() => null)) as {
          success?: boolean | string;
        } | null;
        const isExplicitFailure = parsed?.success === false || parsed?.success === 'false';
        if (!response.ok || isExplicitFailure) {
          throw new Error('Delivery endpoint did not confirm delivery');
        }
        return 'confirmed' as const;
      });

      const timeoutPromise = new Promise<'timed_out'>((resolve) => {
        timerId = setTimeout(() => resolve('timed_out'), 3500);
      });

      try {
        await Promise.race([responsePromise, timeoutPromise]);
      } finally {
        if (timerId !== undefined) {
          clearTimeout(timerId);
        }
      }

      // Suppress unhandled rejection if background request fails after timeout
      responsePromise.catch(() => undefined);

      setSubmitState('success');
      setValues({ name: '', email: '', subject: '', message: '' });
    } catch {
      setSubmitState('fallback');
    }
  };

  const activeChannels = PORTFOLIO_CONFIG.socialLinks.filter((item) => item.configured);
  const comingSoonChannels = PORTFOLIO_CONFIG.socialLinks.filter((item) => !item.configured);

  return (
    <section
      id="contact"
      className="border-b border-[#E5E5E5] dark:border-[#222222] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Email + WhatsApp + Coming Soon Socials */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#525252] dark:text-[#A3A3A3]">
                <span aria-hidden="true" className="h-2 w-2 rounded-xs bg-black dark:bg-white shrink-0" />
                <span>{t.contact.eyebrow}</span>
              </div>
              <h2 className="mt-3 font-condensed text-4xl font-bold uppercase tracking-[-0.01em] text-black dark:text-white sm:text-5xl [text-wrap:balance]">
                {t.contact.heading}
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                {t.contact.supportingText}
              </p>

              {/* Direct Active Channels: Email & WhatsApp */}
              <div className="mt-8 space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#737373] dark:text-[#A3A3A3]">
                  {t.contact.directHeading}
                </h3>
                {activeChannels.map((channel) => {
                  const Icon = SOCIAL_ICON_MAP[channel.id];
                  const isExternal = channel.id !== 'email';
                  return (
                    <a
                      key={channel.id}
                      href={channel.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="flex min-h-[54px] items-center justify-between gap-3 rounded-xl border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] px-4 py-3 hover:-translate-y-0.5 hover:border-black dark:hover:border-white transition-all duration-200 group"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-black text-white dark:bg-white dark:text-black">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs text-[#737373] dark:text-[#A3A3A3]">
                            {channel.label}
                          </span>
                          <span className="block truncate text-sm font-semibold text-black dark:text-white">
                            {channel.value}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#737373] group-hover:text-black dark:group-hover:text-white transition-colors"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Social Profiles — Coming Soon */}
            <div className="border-t border-[#E5E5E5] dark:border-[#222222] pt-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#737373] dark:text-[#A3A3A3]">
                {t.contact.socialHeading}
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {comingSoonChannels.map((social) => {
                  const Icon = SOCIAL_ICON_MAP[social.id];
                  return (
                    <li
                      key={social.id}
                      className="flex min-h-[44px] items-center justify-between rounded-lg border border-[#E5E5E5] dark:border-[#262626] bg-[#FAFAFA] dark:bg-[#0A0A0A] px-3.5 py-2.5 text-sm"
                    >
                      <span className="inline-flex items-center gap-2.5 font-medium text-[#525252] dark:text-[#A3A3A3]">
                        <Icon className="h-4 w-4 opacity-70" aria-hidden="true" />
                        <span>{social.label}</span>
                      </span>
                      <span className="text-xs text-[#737373] dark:text-[#737373]">
                        {t.contact.comingSoon}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          {/* Right Column: Validated Direct-to-Inbox Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] p-6 sm:p-9 space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#171717] dark:text-[#E5E5E5]"
                  >
                    {t.contact.form.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    placeholder={t.contact.form.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="mt-2 block w-full min-h-[46px] rounded-lg border border-[#E5E5E5] dark:border-[#262626] bg-[#FAFAFA] dark:bg-black px-4 py-2.5 text-sm text-black dark:text-white placeholder:text-[#A3A3A3] dark:placeholder:text-[#525252] focus:border-black dark:focus:border-white focus:outline-none transition-colors"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-black dark:text-white"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.contact.form.errors[errors.name]}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#171717] dark:text-[#E5E5E5]"
                  >
                    {t.contact.form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder={t.contact.form.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="mt-2 block w-full min-h-[46px] rounded-lg border border-[#E5E5E5] dark:border-[#262626] bg-[#FAFAFA] dark:bg-black px-4 py-2.5 text-sm text-black dark:text-white placeholder:text-[#A3A3A3] dark:placeholder:text-[#525252] focus:border-black dark:focus:border-white focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-black dark:text-white"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.contact.form.errors[errors.email]}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[#171717] dark:text-[#E5E5E5]"
                >
                  {t.contact.form.subjectLabel}
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  placeholder={t.contact.form.subjectPlaceholder}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className="mt-2 block w-full min-h-[46px] rounded-lg border border-[#E5E5E5] dark:border-[#262626] bg-[#FAFAFA] dark:bg-black px-4 py-2.5 text-sm text-black dark:text-white placeholder:text-[#A3A3A3] dark:placeholder:text-[#525252] focus:border-black dark:focus:border-white focus:outline-none transition-colors"
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-black dark:text-white"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.contact.form.errors[errors.subject]}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#171717] dark:text-[#E5E5E5]"
                >
                  {t.contact.form.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  placeholder={t.contact.form.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="mt-2 block w-full rounded-lg border border-[#E5E5E5] dark:border-[#262626] bg-[#FAFAFA] dark:bg-black px-4 py-3 text-sm text-black dark:text-white placeholder:text-[#A3A3A3] dark:placeholder:text-[#525252] focus:border-black dark:focus:border-white focus:outline-none transition-colors resize-y"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-black dark:text-white"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.contact.form.errors[errors.message]}</span>
                  </p>
                )}
              </div>

              {submitState === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-lg border border-black/30 dark:border-white/30 bg-[#F5F5F5] dark:bg-[#141414] p-4 text-xs sm:text-sm text-black dark:text-white"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">{t.contact.form.successTitle}</p>
                    <p className="mt-1 opacity-85">{t.contact.form.successMessage}</p>
                  </div>
                </div>
              )}

              {submitState === 'fallback' && (
                <div
                  role="status"
                  className="rounded-lg border border-[#E5E5E5] dark:border-[#262626] bg-[#FAFAFA] dark:bg-black p-4 text-xs sm:text-sm space-y-3"
                >
                  <div>
                    <p className="font-semibold text-black dark:text-white">
                      {t.contact.form.fallbackTitle}
                    </p>
                    <p className="mt-1 text-[#525252] dark:text-[#A3A3A3]">
                      {t.contact.form.fallbackMessage}
                    </p>
                  </div>
                  <a
                    href={fallbackMailtoHref}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-black text-white dark:bg-white dark:text-black px-4 py-2 text-xs font-semibold hover:opacity-85 transition-opacity"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.contact.form.fallbackEmailButton}</span>
                  </a>
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-black text-white dark:bg-white dark:text-black px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.06em] hover:opacity-85 hover:-translate-y-0.5 disabled:opacity-60 transition-all cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {submitState === 'submitting'
                      ? t.contact.form.submittingButton
                      : t.contact.form.submitButton}
                  </span>
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

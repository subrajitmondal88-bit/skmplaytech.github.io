import type { LegalPageDocument, LegalPageSlug } from '../../config/mevviLegalConfig';
import { ACCOUNT_DELETION_DOCUMENT } from './accountDeletion';
import { COMMUNITY_GUIDELINES_DOCUMENT } from './communityGuidelines';
import { PRIVACY_POLICY_DOCUMENT } from './privacyPolicy';
import { REFUND_AND_CANCELLATION_DOCUMENT } from './refundAndCancellation';
import { TERMS_AND_CONDITIONS_DOCUMENT } from './termsAndConditions';

export const MEVVI_LEGAL_DOCUMENTS: Record<LegalPageSlug, LegalPageDocument> = {
  'privacy-policy': PRIVACY_POLICY_DOCUMENT,
  'terms-and-conditions': TERMS_AND_CONDITIONS_DOCUMENT,
  'community-guidelines': COMMUNITY_GUIDELINES_DOCUMENT,
  'refund-and-cancellation': REFUND_AND_CANCELLATION_DOCUMENT,
  'account-deletion': ACCOUNT_DELETION_DOCUMENT,
};

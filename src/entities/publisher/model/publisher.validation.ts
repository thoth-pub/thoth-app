import z from 'zod';

import { ERRORS, FORM_FIELDS } from '@/src/shared/constants';
import {
  contactTypeValidation,
  getRequiredStringValidation,
  optionalStringValidation,
  optionalUrlValidation,
} from '@/src/shared/utils';

const {
  PUBLISHER_CONTACT,
  PUBLISHER_REPORT,
  PUBLISHER_STATEMENT,
  PUBLISHER_NAME,
  PUBLISHER_SHORTNAME,
  PUBLISHER_URL,
  PUBLISHER_ZITADEL_ID,
  PUBLISHER_METRICS_DASHBOARD_URL,
} = FORM_FIELDS;

export const publisherContactValidationSchema = z.object({
  [PUBLISHER_CONTACT.name]: contactTypeValidation,
});

export const publisherReportValidationSchema = z.object({
  [PUBLISHER_REPORT.name]: optionalStringValidation,
});

export const publisherStatementValidationSchema = z.object({
  [PUBLISHER_STATEMENT.name]: optionalStringValidation,
});

export const publisherNameValidationSchema = z.object({
  [PUBLISHER_NAME.name]: getRequiredStringValidation(),
});

export const publisherShortnameValidationSchema = z.object({
  [PUBLISHER_SHORTNAME.name]: optionalStringValidation,
});

export const publisherUrlValidationSchema = z.object({
  [PUBLISHER_URL.name]: optionalUrlValidation,
});

export const publisherZitadelIdValidationSchema = z.object({
  [PUBLISHER_ZITADEL_ID.name]: optionalStringValidation,
});

/** The longest metrics dashboard URL the Thoth API stores, in characters. */
export const METRICS_DASHBOARD_URL_MAX_CHARS = 2048;

const HTTPS_PREFIX = 'https://';

/**
 * Whether Thoth staff may save `value` as a publisher's metrics dashboard URL (thoth-app#355).
 *
 * The first four checks are the Thoth API's own rule, `validate_metrics_dashboard_url` in
 * `thoth-api/src/model/publisher/mod.rs` (thoth-pub/thoth#1061), in the same order: at most
 * {@link METRICS_DASHBOARD_URL_MAX_CHARS} characters, no whitespace or control character, a lower-case
 * `https://` in front, and a host part (the text up to the first `/`) that is not empty and holds no
 * `@`, `?` or `#`. The API stores the value exactly as given, so nothing here normalises it, and the API
 * stays the authority: this copy only saves a round trip.
 *
 * The last two checks are the app's own and only ever refuse more. The form's text field puts the scheme
 * it shows (`https://`, until an `http://` address is entered) in front of anything typed that does not
 * itself start with `https://` or `http://`, so a pasted `Https://example.org` or `ftp://example.org`
 * arrives as `https://Https://example.org` or `https://ftp://example.org`, whose host parts `Https:` and
 * `ftp:` pass the API's rule: a host part may therefore not end with a colon. And the Metrics page links
 * an address only when the browser parses it as an https URL, so an address the browser cannot parse is
 * refused here instead of being stored and then silently not linked.
 */
export const isMetricsDashboardUrl = (value: string): boolean => {
  if ([...value].length > METRICS_DASHBOARD_URL_MAX_CHARS) return false;
  if (/[\p{White_Space}\p{Cc}]/u.test(value)) return false;
  if (!value.startsWith(HTTPS_PREFIX)) return false;

  const [hostPart] = value.slice(HTTPS_PREFIX.length).split('/');

  if (hostPart.length === 0 || /[@?#]/.test(hostPart)) return false;

  if (hostPart.endsWith(':')) return false;

  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
};

// An empty field is valid: it clears the address.
export const publisherMetricsDashboardUrlValidationSchema = z.object({
  [PUBLISHER_METRICS_DASHBOARD_URL.name]: z.string().refine((value) => value === '' || isMetricsDashboardUrl(value), {
    message: ERRORS.METRICS_DASHBOARD_URL_NOT_VALID,
  }),
});

export const newPublisherValidationSchema = z.object({
  [PUBLISHER_NAME.name]: getRequiredStringValidation(),
});

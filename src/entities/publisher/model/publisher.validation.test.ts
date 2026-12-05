import { describe, expect, it } from 'vitest';

import { ERRORS, FORM_FIELDS } from '@/src/shared/constants';

import {
  isMetricsDashboardUrl,
  METRICS_DASHBOARD_URL_MAX_CHARS,
  publisherMetricsDashboardUrlValidationSchema,
} from './publisher.validation';

const { PUBLISHER_METRICS_DASHBOARD_URL } = FORM_FIELDS;

const validate = (value: unknown) =>
  publisherMetricsDashboardUrlValidationSchema.safeParse({ [PUBLISHER_METRICS_DASHBOARD_URL.name]: value });

// thoth-app#355. The accept and reject cases below are the Thoth API's own, copied from the tests of
// `validate_metrics_dashboard_url` (thoth-pub/thoth, `thoth-api/src/model/publisher/tests.rs`, module
// `metrics_dashboard_url`), so that a change to the API's rule shows up here as a difference to copy.
describe('isMetricsDashboardUrl', () => {
  describe("the API's rule", () => {
    it.each([
      'https://metrics.example.org',
      'https://metrics.example.org/',
      'https://metrics.example.org:8443/dash?x=1#top',
      'https://metrics.example.org/a/b',
      'https://münchen.example/dash',
    ])('accepts %s', (address) => {
      expect(isMetricsDashboardUrl(address)).toBe(true);
    });

    it.each([
      '',
      'http://metrics.example.org',
      'HTTPS://metrics.example.org',
      'ftp://metrics.example.org',
      'metrics.example.org',
      '//metrics.example.org',
      'https://',
      'https:///path',
      'https://user@metrics.example.org',
      'https://user:pw@metrics.example.org/',
      'https://metrics.example.org?x=1',
      'https://metrics.example.org#top',
    ])('rejects "%s"', (address) => {
      expect(isMetricsDashboardUrl(address)).toBe(false);
    });

    it.each([
      ['a leading space', ' https://metrics.example.org'],
      ['a trailing space', 'https://metrics.example.org '],
      ['a space in the host', 'https://metrics .example.org'],
      ['a space in the path', 'https://metrics.example.org/a b'],
      ['a line feed', 'https://metrics.example.org/\n'],
      ['a tab', 'https://metrics.example.org/\t'],
      ['a control character', 'https://metrics.example.org/\u0007'],
    ])('rejects %s', (_case, address) => {
      expect(isMetricsDashboardUrl(address)).toBe(false);
    });

    it.each([
      ['a no-break space', 'https://metrics.example.org/a\u00a0b'],
      ['an ideographic space', 'https://metrics.example.org/a\u3000b'],
      ['a line separator', 'https://metrics.example.org/a\u2028b'],
      ['a C1 control character', 'https://metrics.example.org/a\u0085b'],
    ])('rejects %s, which the API counts as whitespace or a control character', (_case, address) => {
      expect(isMetricsDashboardUrl(address)).toBe(false);
    });

    it('accepts an address of exactly the longest length and rejects one character more', () => {
      const prefix = 'https://example.org/';
      const longest = prefix + 'a'.repeat(METRICS_DASHBOARD_URL_MAX_CHARS - prefix.length);

      expect(longest).toHaveLength(2048);
      expect(isMetricsDashboardUrl(longest)).toBe(true);
      expect(isMetricsDashboardUrl(`${longest}a`)).toBe(false);
    });

    it('counts the length in characters, as the API does, not in UTF-16 units', () => {
      // One character outside the Basic Multilingual Plane is two UTF-16 units in JavaScript.
      const prefix = 'https://example.org/';
      const character = '\u{1F4C8}';
      const longest = prefix + character.repeat(METRICS_DASHBOARD_URL_MAX_CHARS - prefix.length);

      expect(longest.length).toBeGreaterThan(METRICS_DASHBOARD_URL_MAX_CHARS);
      expect(isMetricsDashboardUrl(longest)).toBe(true);
      expect(isMetricsDashboardUrl(longest + character)).toBe(false);
    });
  });

  describe("the app's own two checks, which only refuse more", () => {
    // The form's text field puts `https://` in front of anything typed that does not start with
    // `https://` or `http://`, so these are what a pasted address with another or a capitalised
    // scheme arrives as. The API's rule alone would accept each of them.
    it.each([
      'https://Https://metrics.example.org',
      'https://ftp://metrics.example.org',
      'https://metrics.example.org:',
    ])('rejects %s, whose host part ends with a colon', (address) => {
      expect(isMetricsDashboardUrl(address)).toBe(false);
    });

    // The Metrics page links nothing the browser cannot parse as an https address.
    it.each(['https://:8443/dash', 'https://metrics.example.org:99999/', 'https://metrics.example.org:port/'])(
      'rejects %s, which the browser cannot parse',
      (address) => {
        expect(isMetricsDashboardUrl(address)).toBe(false);
      },
    );

    it('still accepts a host with a port', () => {
      expect(isMetricsDashboardUrl('https://metrics.example.org:8443')).toBe(true);
      expect(isMetricsDashboardUrl('https://metrics.example.org:8443/')).toBe(true);
    });
  });
});

describe('publisherMetricsDashboardUrlValidationSchema', () => {
  it('accepts an empty field, which clears the address', () => {
    expect(validate('').success).toBe(true);
  });

  it('accepts an address the rule accepts and leaves it exactly as given', () => {
    const address = 'https://metrics.example.org:8443/dash?x=1#top';
    const result = validate(address);

    expect(result.success).toBe(true);
    expect(result.data).toEqual({ [PUBLISHER_METRICS_DASHBOARD_URL.name]: address });
  });

  it.each(['http://metrics.example.org', 'https://Https://metrics.example.org', ' ', 'https://'])(
    'rejects "%s" with the one translated message',
    (address) => {
      const result = validate(address);

      expect(result.success).toBe(false);
      expect(result.error?.issues).toHaveLength(1);
      expect(result.error?.issues[0].message).toBe(ERRORS.METRICS_DASHBOARD_URL_NOT_VALID);
      expect(result.error?.issues[0].path).toEqual([PUBLISHER_METRICS_DASHBOARD_URL.name]);
    },
  );

  it('uses a message key the text field translates', () => {
    // FormTextField translates a validation message only when it starts with `errors.`.
    expect(ERRORS.METRICS_DASHBOARD_URL_NOT_VALID).toBe('errors.metricsDashboardUrlNotValid');
  });

  it('rejects a missing value instead of treating it as empty', () => {
    expect(validate(undefined).success).toBe(false);
  });
});

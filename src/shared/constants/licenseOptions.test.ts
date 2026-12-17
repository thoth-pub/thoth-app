import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { licenseOptions } from './licenseOptions';

/**
 * `tests/fixtures/supported_urls.txt` of thoth-pub/cc-license at 0.3.0, copied unchanged: every
 * tool in Creative Commons' own index that the crate parses.
 */
const crateSupportedUrls = readFileSync(join(__dirname, '__fixtures__', 'cc-license-0.3.0-supported-urls.txt'), 'utf8')
  .split('\n')
  .filter(Boolean);

/** Accepted by the crate for compatibility although Creative Commons published it as `by-nd-nc`. */
const CRATE_COMPATIBILITY_URLS = ['https://creativecommons.org/licenses/by-nc-nd/1.0/'];

const offered = licenseOptions.map(({ value }) => value).filter(Boolean);

describe('licenseOptions', () => {
  it('offers exactly the licences cc_license accepts', () => {
    expect(crateSupportedUrls).toHaveLength(604);
    expect([...offered].sort()).toEqual([...crateSupportedUrls, ...CRATE_COMPATIBILITY_URLS].sort());
  });

  it('offers All Rights Reserved as the one empty choice', () => {
    expect(licenseOptions.filter(({ value }) => value === '')).toEqual([
      { label: 'All Rights Reserved', value: '', group: '' },
    ]);
  });

  it('has no duplicate values or labels', () => {
    expect(new Set(licenseOptions.map(({ value }) => value)).size).toBe(licenseOptions.length);
    expect(new Set(licenseOptions.map(({ label }) => label)).size).toBe(licenseOptions.length);
  });

  it('keeps the current licences, the public domain tools and the generic versions first', () => {
    expect(licenseOptions.slice(0, 10)).toEqual([
      { label: 'CC BY', value: 'https://creativecommons.org/licenses/by/4.0/', group: '' },
      { label: 'CC BY-SA', value: 'https://creativecommons.org/licenses/by-sa/4.0/', group: '' },
      { label: 'CC BY-ND', value: 'https://creativecommons.org/licenses/by-nd/4.0/', group: '' },
      { label: 'CC BY-NC', value: 'https://creativecommons.org/licenses/by-nc/4.0/', group: '' },
      { label: 'CC BY-NC-SA', value: 'https://creativecommons.org/licenses/by-nc-sa/4.0/', group: '' },
      { label: 'CC BY-NC-ND', value: 'https://creativecommons.org/licenses/by-nc-nd/4.0/', group: '' },
      { label: 'CC0', value: 'https://creativecommons.org/publicdomain/zero/1.0/', group: '' },
      { label: 'Public Domain', value: 'https://creativecommons.org/publicdomain/mark/1.0/', group: '' },
      { label: 'All Rights Reserved', value: '', group: '' },
      { label: 'CC BY 1.0', value: 'https://creativecommons.org/licenses/by/1.0/', group: 'Legacy Licenses' },
    ]);
  });

  it('labels ports with their version and jurisdiction', () => {
    expect(licenseOptions).toContainEqual({
      label: 'CC BY-NC-ND 3.0 ES',
      value: 'https://creativecommons.org/licenses/by-nc-nd/3.0/es/',
      group: 'Legacy Licenses',
    });
    expect(licenseOptions).toContainEqual({
      label: 'CC BY 2.5 SCOTLAND',
      value: 'https://creativecommons.org/licenses/by/2.5/scotland/',
      group: 'Legacy Licenses',
    });
  });

  it('does not offer ports Creative Commons never published', () => {
    for (const url of [
      'https://creativecommons.org/licenses/by/2.5/de/',
      'https://creativecommons.org/licenses/by/3.0/gb/',
      'https://creativecommons.org/licenses/by/3.0/ar/',
      'https://creativecommons.org/licenses/by-nc-nd/1.0/nl/',
      'https://creativecommons.org/licenses/by/4.0/de/',
    ]) {
      expect(offered).not.toContain(url);
    }
  });
});

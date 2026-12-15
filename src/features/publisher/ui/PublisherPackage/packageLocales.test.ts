import { describe, expect, it } from 'vitest';

import packageDe from '@/src/shared/i18n/locales/de/package.json';
import packageEn from '@/src/shared/i18n/locales/en/package.json';
import packageEs from '@/src/shared/i18n/locales/es/package.json';
import packagePt from '@/src/shared/i18n/locales/pt/package.json';

import { PACKAGES } from './packages';

type Copy = string | Copy[] | { [key: string]: Copy };

const LOCALES: [string, Copy][] = [
  ['en', packageEn],
  ['de', packageDe],
  ['es', packageEs],
  ['pt', packagePt],
];

/** Every string in a locale file, under its dotted key path (`oasis.features.0`). */
const flatten = (copy: Copy, prefix = ''): [string, string][] => {
  if (typeof copy === 'string') return [[prefix, copy]];

  const entries: [string, Copy][] = Array.isArray(copy)
    ? copy.map((item, index) => [String(index), item])
    : Object.entries(copy);

  return entries.flatMap(([key, value]) => flatten(value, prefix ? `${prefix}.${key}` : key));
};

const placeholdersOf = (text: string) => (text.match(/\{\{\w+\}\}/g) ?? []).sort();

const english = new Map(flatten(packageEn));

describe('package panel copy', () => {
  it.each(LOCALES)('%s has exactly the keys of the English file', (_locale, copy) => {
    expect(
      flatten(copy)
        .map(([key]) => key)
        .sort(),
    ).toEqual([...english.keys()].sort());
  });

  it.each(LOCALES)('%s leaves no string empty or untrimmed', (_locale, copy) => {
    for (const [key, text] of flatten(copy)) {
      expect(text.trim(), key).not.toBe('');
      expect(text, key).toBe(text.trim());
    }
  });

  it.each(LOCALES)('%s keeps the placeholders of the English file', (_locale, copy) => {
    for (const [key, text] of flatten(copy)) {
      expect(placeholdersOf(text), key).toEqual(placeholdersOf(english.get(key) ?? ''));
    }
  });

  // The panel reads `features.0` to `features.<featureCount - 1>`, so the count in
  // `packages.ts` and the lists in every language have to agree.
  it.each(LOCALES)('%s lists as many features for each package as the panel reads', (_locale, copy) => {
    for (const { key, featureCount } of PACKAGES) {
      const features = (copy as Record<string, { features: string[] }>)[key].features;

      expect(features, key).toHaveLength(featureCount);
    }
  });

  // Each package above the lowest opens its list with what it builds on.
  it.each(LOCALES)('%s names what each package builds on, and nothing for the lowest', (_locale, copy) => {
    const [lowest, ...others] = PACKAGES;
    const entries = copy as Record<string, { inherits?: string }>;

    expect(entries[lowest.key].inherits).toBeUndefined();

    for (const [index, { key }] of others.entries()) {
      // The packages it builds on, by their brand names, which stay in English.
      for (const included of PACKAGES.slice(0, index + 1)) {
        expect(entries[key].inherits, key).toContain(included.shortName);
      }
    }
  });

  // Prices live on thoth.pub and change there: the app never states one.
  it.each(LOCALES)('%s states no price', (_locale, copy) => {
    for (const [key, text] of flatten(copy)) {
      expect(text, key).not.toMatch(/[€£$¥]|\b(EUR|GBP|USD)\b/);
    }
  });
});

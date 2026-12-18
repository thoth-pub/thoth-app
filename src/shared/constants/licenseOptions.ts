/**
 * The licences a work can carry: every Creative Commons tool that the `cc_license` crate
 * (thoth-pub/cc-license) recognises, in its canonical URL form, plus the empty "All Rights
 * Reserved" choice. The Thoth API accepts nothing else.
 *
 * `cc_license` is the authority. The tables below mirror `src/jurisdiction.rs` of the crate at
 * 0.3.0, and `licenseOptions.test.ts` fails if this list and the crate's own list of supported
 * URLs (`__fixtures__/cc-license-0.3.0-supported-urls.txt`) differ. Do not add a licence here
 * that the crate does not accept.
 */

const CC = 'https://creativecommons.org';

const RIGHTS = [
  { path: 'by', label: 'CC BY' },
  { path: 'by-sa', label: 'CC BY-SA' },
  { path: 'by-nd', label: 'CC BY-ND' },
  { path: 'by-nc', label: 'CC BY-NC' },
  { path: 'by-nc-sa', label: 'CC BY-NC-SA' },
  { path: 'by-nc-nd', label: 'CC BY-NC-ND' },
] as const;

/** Versions with a generic (unported) form, in the order they are offered after 4.0. */
const EARLIER_VERSIONS = ['1.0', '2.0', '2.5', '3.0'] as const;

/**
 * The jurisdictions Creative Commons ported each version to. 4.0 was never ported, and 2.1
 * exists only as ports.
 */
const PORTS: ReadonlyArray<{ version: string; jurisdictions: readonly string[] }> = [
  { version: '1.0', jurisdictions: ['fi', 'il', 'nl'] },
  {
    version: '2.0',
    // prettier-ignore
    jurisdictions: [
      'at', 'au', 'be', 'br', 'ca', 'cl', 'de', 'es', 'fr', 'hr', 'it', 'jp', 'kr', 'nl', 'pl', 'tw', 'uk', 'za',
    ],
  },
  { version: '2.1', jurisdictions: ['au', 'ca', 'es', 'jp'] },
  {
    version: '2.5',
    // prettier-ignore
    jurisdictions: [
      'ar', 'au', 'bg', 'br', 'ca', 'ch', 'cn', 'co', 'dk', 'es', 'hr', 'hu', 'il', 'in', 'it', 'mk', 'mt', 'mx',
      'my', 'nl', 'pe', 'pl', 'pt', 'scotland', 'se', 'si', 'tw', 'za',
    ],
  },
  {
    version: '3.0',
    // prettier-ignore
    jurisdictions: [
      'am', 'at', 'au', 'az', 'br', 'ca', 'ch', 'cl', 'cn', 'cr', 'cz', 'de', 'ec', 'ee', 'eg', 'es', 'fr', 'ge',
      'gr', 'gt', 'hk', 'hr', 'ie', 'igo', 'it', 'lu', 'nl', 'no', 'nz', 'ph', 'pl', 'pr', 'pt', 'ro', 'rs', 'sg',
      'th', 'tw', 'ug', 'us', 've', 'vn', 'za',
    ],
  },
];

/**
 * Creative Commons published the 1.0 Attribution-NoDerivs-NonCommercial licence as `by-nd-nc`
 * and ported it under that name only, so `by-nc-nd` has no 1.0 ports.
 */
const hasPorts = (rightsPath: string, version: string) => !(rightsPath === 'by-nc-nd' && version === '1.0');

type LicenseChoice = { label: string; value: string };

const current: LicenseChoice[] = RIGHTS.map(({ path, label }) => ({ label, value: `${CC}/licenses/${path}/4.0/` }));

const publicDomainAndNone: LicenseChoice[] = [
  { label: 'CC0', value: `${CC}/publicdomain/zero/1.0/` },
  { label: 'Public Domain', value: `${CC}/publicdomain/mark/1.0/` },
  { label: 'All Rights Reserved', value: '' },
];

const earlier: LicenseChoice[] = EARLIER_VERSIONS.flatMap((version) =>
  RIGHTS.map(({ path, label }) => ({ label: `${label} ${version}`, value: `${CC}/licenses/${path}/${version}/` })),
);

const ported: LicenseChoice[] = PORTS.flatMap(({ version, jurisdictions }) =>
  jurisdictions.flatMap((jurisdiction) =>
    RIGHTS.filter(({ path }) => hasPorts(path, version)).map(({ path, label }) => ({
      label: `${label} ${version} ${jurisdiction.toUpperCase()}`,
      value: `${CC}/licenses/${path}/${version}/${jurisdiction}/`,
    })),
  ),
);

const LEGACY_GROUP = 'Legacy Licenses';

/** The current licences, the public domain tools and All Rights Reserved come first, ungrouped. */
export const licenseOptions = [
  ...[...current, ...publicDomainAndNone].map((option) => ({ ...option, group: '' })),
  ...[...earlier, ...ported].map((option) => ({ ...option, group: LEGACY_GROUP })),
];

import { ThothPackage } from '@/gql/graphql';
import { THOTH_WEBSITE_URL } from '@/src/shared/constants/thothWebsite';

// APP-PKG-MENU-01 (thoth-app#346): what the menu and the package panel show for
// each Thoth package.
//
// This is presentation only - the names, colours and logos of the package cards
// on thoth.pub - and never an entitlement table. Nothing here decides what a
// publisher may do: capabilities stay with the Thoth API, and the Publisher page
// keeps showing the publisher's real capabilities and platforms.

export type PackageKey = 'oasis' | 'obelisk' | 'sphinx' | 'pyramid';

type PackageImage = { src: string; width: number; height: number };

export type PackageInfo = {
  /** Translation key prefix, thoth.pub slug and analytics label. A code constant, never user data. */
  key: PackageKey;
  /** Package names are brand names, so they stay in English in every language. */
  name: string;
  shortName: string;
  /** The icon alone, for the menu. */
  mark: PackageImage;
  /** The icon with the package name, for the panel. */
  lockup: PackageImage;
  /** The package's colours on thoth.pub. */
  tint: string;
  tintHover: string;
  border: string;
  /** How many `features` entries the package has in each `package` locale file. */
  featureCount: number;
  /** The package's page on thoth.pub. */
  url: string;
};

const packageUrl = (key: PackageKey) => `${THOTH_WEBSITE_URL}/packages/${key}`;

// Lowest to highest: each package includes the ones before it.
export const PACKAGES: readonly PackageInfo[] = [
  {
    key: 'oasis',
    name: 'Thoth Oasis',
    shortName: 'Oasis',
    mark: { src: '/package-logos/oasis-mark.png', width: 369, height: 401 },
    lockup: { src: '/package-logos/oasis-lockup.png', width: 632, height: 401 },
    tint: '#e5f5e9',
    tintHover: '#d8efde',
    border: '#52a46a',
    featureCount: 4,
    url: packageUrl('oasis'),
  },
  {
    key: 'obelisk',
    name: 'Thoth Obelisk',
    shortName: 'Obelisk',
    mark: { src: '/package-logos/obelisk-mark.png', width: 105, height: 410 },
    lockup: { src: '/package-logos/obelisk-lockup.png', width: 518, height: 410 },
    tint: '#fff0f4',
    tintHover: '#ffe3ea',
    border: '#f195a8',
    featureCount: 5,
    url: packageUrl('obelisk'),
  },
  {
    key: 'sphinx',
    name: 'Thoth Sphinx',
    shortName: 'Sphinx',
    mark: { src: '/package-logos/sphinx-mark.png', width: 323, height: 404 },
    lockup: { src: '/package-logos/sphinx-lockup.png', width: 693, height: 404 },
    tint: '#eef8fc',
    tintHover: '#dff1f9',
    border: '#60afd2',
    featureCount: 5,
    url: packageUrl('sphinx'),
  },
  {
    key: 'pyramid',
    name: 'Thoth Pyramid',
    shortName: 'Pyramid',
    mark: { src: '/package-logos/pyramid-mark.png', width: 456, height: 408 },
    lockup: { src: '/package-logos/pyramid-lockup.png', width: 897, height: 408 },
    tint: '#fff8df',
    tintHover: '#fff1c4',
    border: '#ffdd75',
    featureCount: 5,
    url: packageUrl('pyramid'),
  },
];

// Typed against the generated enum, so a package added to the schema fails the
// type check here until it is given an entry.
const PACKAGE_KEYS: Record<ThothPackage, PackageKey> = {
  [ThothPackage.Oasis]: 'oasis',
  [ThothPackage.Obelisk]: 'obelisk',
  [ThothPackage.Sphinx]: 'sphinx',
  [ThothPackage.Pyramid]: 'pyramid',
};

/**
 * The display entry for a package code, or `undefined` for a code this build does not know (an API newer than the
 * app). The caller then shows nothing instead of guessing a package.
 */
export const getPackageInfo = (code: string | null | undefined): PackageInfo | undefined => {
  if (!code || !Object.hasOwn(PACKAGE_KEYS, code)) return undefined;

  const key = PACKAGE_KEYS[code as ThothPackage];

  return PACKAGES.find((entry) => entry.key === key);
};

/** The packages above the given one, lowest first. */
export const getHigherPackages = (info: PackageInfo): PackageInfo[] => PACKAGES.slice(PACKAGES.indexOf(info) + 1);

/** The package the given one builds on, or `undefined` for the lowest. */
export const getPreviousPackage = (info: PackageInfo): PackageInfo | undefined => {
  const index = PACKAGES.indexOf(info);

  return index > 0 ? PACKAGES[index - 1] : undefined;
};

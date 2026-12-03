import { readFileSync } from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

import { ThothPackage } from '@/gql/graphql';

import { getHigherPackages, getPackageInfo, getPreviousPackage, type PackageInfo, PACKAGES } from './packages';

const infoFor = (code: ThothPackage): PackageInfo => {
  const info = getPackageInfo(code);

  if (!info) throw new Error(`No display entry for ${code}`);

  return info;
};

const keysOf = (entries: readonly PackageInfo[]) => entries.map((entry) => entry.key);

/** The pixel size a PNG declares in its header (IHDR: width at byte 16, height at byte 20). */
const pngSize = (publicPath: string) => {
  const file = readFileSync(path.join(process.cwd(), 'public', publicPath));

  return { width: file.readUInt32BE(16), height: file.readUInt32BE(20) };
};

describe('packages', () => {
  it('lists the four packages from lowest to highest', () => {
    expect(keysOf(PACKAGES)).toEqual(['oasis', 'obelisk', 'sphinx', 'pyramid']);
  });

  it('has a display entry for every package the API can return', () => {
    for (const code of Object.values(ThothPackage)) {
      expect(getPackageInfo(code), code).toBeDefined();
    }

    expect(new Set(Object.values(ThothPackage).map((code) => infoFor(code).key)).size).toBe(PACKAGES.length);
  });

  it.each([
    [ThothPackage.Oasis, 'oasis', 'Thoth Oasis'],
    [ThothPackage.Obelisk, 'obelisk', 'Thoth Obelisk'],
    [ThothPackage.Sphinx, 'sphinx', 'Thoth Sphinx'],
    [ThothPackage.Pyramid, 'pyramid', 'Thoth Pyramid'],
  ] as const)('maps %s to its own entry', (code, key, name) => {
    expect(infoFor(code)).toMatchObject({ key, name, url: `https://thoth.pub/packages/${key}` });
  });

  // An API newer than the app, or no answer at all, must never be shown as some
  // package: the caller renders nothing for `undefined`.
  it.each([[undefined], [null], [''], ['PLATINUM'], ['oasis'], ['toString'], ['constructor'], ['__proto__']])(
    'has no entry for %j',
    (code) => {
      expect(getPackageInfo(code)).toBeUndefined();
    },
  );

  it.each([
    [ThothPackage.Oasis, ['obelisk', 'sphinx', 'pyramid']],
    [ThothPackage.Obelisk, ['sphinx', 'pyramid']],
    [ThothPackage.Sphinx, ['pyramid']],
    [ThothPackage.Pyramid, []],
  ] as const)('lists only the packages above %s, lowest first', (code, higher) => {
    expect(keysOf(getHigherPackages(infoFor(code)))).toEqual(higher);
  });

  it.each([
    [ThothPackage.Oasis, undefined],
    [ThothPackage.Obelisk, 'oasis'],
    [ThothPackage.Sphinx, 'obelisk'],
    [ThothPackage.Pyramid, 'sphinx'],
  ] as const)('knows which package %s builds on', (code, previous) => {
    expect(getPreviousPackage(infoFor(code))?.key).toBe(previous);
  });

  // `next/image` reserves space from the declared size, so a wrong one would
  // distort the logo.
  it.each(PACKAGES.flatMap((entry) => [entry.mark, entry.lockup]).map((image) => [image.src, image] as const))(
    'declares the real size of %s',
    (src, image) => {
      expect(src).toMatch(/^\/package-logos\/[a-z]+-(mark|lockup)\.png$/);
      expect(pngSize(src)).toEqual({ width: image.width, height: image.height });
    },
  );
});

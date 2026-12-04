/**
 * The destinations of the two menus, with the Metrics switch in both positions
 * (APP-METRICS-HOLD-01, thoth-app#350).
 *
 * `PAGES` is built once, when `./pages` is first read. Each test therefore sets
 * the switch, clears the module registry and reads `./pages` again, so neither
 * position depends on the value `./featureSwitches` holds today.
 */

import { afterEach, describe, expect, it, vi } from 'vitest';

const readPages = async (isMetricsPageEnabled: boolean) => {
  vi.resetModules();
  vi.doMock('./featureSwitches', () => ({ IS_METRICS_PAGE_ENABLED: isMetricsPageEnabled }));

  return import('./pages');
};

const destinations = (pages: readonly { name: string; href: string }[]) => pages.map(({ name, href }) => [name, href]);

const ALWAYS_SHOWN = [
  ['dashboard', '/dashboard'],
  ['books', '/works'],
  ['series', '/series'],
  ['sets', '/sets'],
  ['publisher', '/publisher'],
];

afterEach(() => {
  vi.doUnmock('./featureSwitches');
  vi.resetModules();
});

describe('PAGES, the destinations of the publisher menu', () => {
  it('has no Metrics destination while the Metrics page is switched off', async () => {
    const { PAGES } = await readPages(false);

    expect(destinations(PAGES)).toEqual(ALWAYS_SHOWN);
    expect(PAGES.some(({ isNew }) => isNew)).toBe(false);
  });

  it('ends with the Metrics destination, tagged as new, while the Metrics page is switched on', async () => {
    const { PAGES } = await readPages(true);

    expect(destinations(PAGES)).toEqual([...ALWAYS_SHOWN, ['metrics', '/metrics']]);
    expect(PAGES.filter(({ isNew }) => isNew).map(({ name }) => name)).toEqual(['metrics']);
  });

  it('gives every destination an icon in both positions', async () => {
    for (const isMetricsPageEnabled of [false, true]) {
      const { PAGES } = await readPages(isMetricsPageEnabled);

      expect(PAGES.every(({ icon }) => Boolean(icon))).toBe(true);
    }
  });
});

describe('ADMIN_PAGES, the destinations of the Admin menu', () => {
  it.each([[false], [true]])('never has a Metrics destination (Metrics page switched on: %s)', async (isOn) => {
    const { ADMIN_PAGES } = await readPages(isOn);

    expect(destinations(ADMIN_PAGES)).toEqual([
      ['adminHome', '/admin'],
      ['publishers', '/admin/publishers'],
      ['contributors', '/admin/contributors'],
    ]);
  });
});

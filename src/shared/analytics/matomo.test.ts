import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const load = async (url: string, siteId: string) => {
  vi.resetModules();
  vi.stubEnv('NEXT_PUBLIC_MATOMO_URL', url);
  vi.stubEnv('NEXT_PUBLIC_MATOMO_SITE_ID', siteId);

  return import('./matomo');
};

const CONFIG = [
  ['disableCookies'],
  ['enableHeartBeatTimer'],
  ['setTrackerUrl', '//analytics.thoth.pub/matomo.php'],
  ['setSiteId', '13'],
];

describe('matomo', () => {
  beforeEach(() => {
    window._paq = undefined;
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('parses the host and the site id', async () => {
    const { parseMatomoUrl, parseSiteId } = await load('', '');

    expect(parseMatomoUrl('https://analytics.thoth.pub/')).toBe('analytics.thoth.pub');
    expect(parseMatomoUrl('analytics.thoth.pub/matomo')).toBe('analytics.thoth.pub/matomo');
    expect(parseMatomoUrl('not a host')).toBe('');
    expect(parseMatomoUrl(undefined)).toBe('');
    expect(parseSiteId('13')).toBe('13');
    expect(parseSiteId('abc')).toBe('');
  });

  it('does nothing when Matomo is not configured', async () => {
    const { trackEvent, isMatomoEnabled } = await load('', '');

    trackEvent('Auth', 'sign_in');

    expect(isMatomoEnabled()).toBe(false);
    expect(window._paq).toBeUndefined();
  });

  it('queues events, leaving out a missing name and value', async () => {
    const { trackEvent } = await load('analytics.thoth.pub', '13');

    trackEvent('Auth', 'sign_out');
    trackEvent('Import', 'start', 'csv', 5);
    trackEvent('Import', 'x', undefined, 2);

    expect(window._paq).toEqual([
      ...CONFIG,
      ['trackEvent', 'Auth', 'sign_out'],
      ['trackEvent', 'Import', 'start', 'csv', 5],
      ['trackEvent', 'Import', 'x', '', 2],
    ]);
  });

  it('sends page views with a normalised url and the previous one as referrer', async () => {
    const { trackPageView } = await load('analytics.thoth.pub', '13');

    trackPageView('/works/3f2504e0-4f89-41d3-9a0c-0305e82c3301?x=1', 'Thoth');
    trackPageView('/dashboard', 'Thoth');

    const commands = (window._paq ?? []).slice(CONFIG.length);

    expect(commands[0]).toEqual(['setCustomUrl', `${window.location.origin}/works/:id`]);
    expect(commands.filter((c) => c[0] === 'trackPageView')).toHaveLength(2);
    expect(commands).toContainEqual(['setReferrerUrl', `${window.location.origin}/works/:id`]);
  });

  it('sets the role and the release dimensions', async () => {
    vi.stubEnv('NEXT_PUBLIC_APP_RELEASE', 'abc1234');
    const { setRole, setRelease, ROLE_DIMENSION_ID, RELEASE_DIMENSION_ID } = await load('analytics.thoth.pub', '13');

    setRole('editor');
    setRole(null);
    setRelease();

    expect(window._paq?.slice(CONFIG.length)).toEqual([
      ['setCustomDimension', ROLE_DIMENSION_ID, 'editor'],
      ['deleteCustomDimension', ROLE_DIMENSION_ID],
      ['setCustomDimension', RELEASE_DIMENSION_ID, 'abc1234'],
    ]);
  });

  it('sets the user and the publisher dimension, and clears them', async () => {
    const { setUserId, setPublisher, resetUserId, PUBLISHER_DIMENSION_ID } = await load('analytics.thoth.pub', '13');

    setUserId('');
    setUserId('user-1');
    setPublisher('Open Book Publishers');
    setPublisher(null);
    resetUserId();

    expect(window._paq).toEqual([
      ...CONFIG,
      ['setUserId', 'user-1'],
      ['setCustomDimension', PUBLISHER_DIMENSION_ID, 'Open Book Publishers'],
      ['deleteCustomDimension', PUBLISHER_DIMENSION_ID],
      ['resetUserId'],
    ]);
  });
});

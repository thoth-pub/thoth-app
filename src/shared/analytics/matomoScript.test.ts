import { describe, expect, it } from 'vitest';

import { matomoScript } from './matomoScript';

describe('matomoScript', () => {
  it('is null without a host or a site id', () => {
    expect(matomoScript('', '13')).toBeNull();
    expect(matomoScript('analytics.thoth.pub', '')).toBeNull();
  });

  it('queues disableCookies first and sends no page view', () => {
    const script = matomoScript('analytics.thoth.pub', '13') ?? '';

    expect(script.indexOf("['disableCookies']")).toBeGreaterThan(-1);
    expect(script.indexOf("['disableCookies']")).toBeLessThan(script.indexOf('setTrackerUrl'));
    expect(script).not.toContain('trackPageView');
    expect(script).toContain('"//analytics.thoth.pub/"');
    expect(script).toContain('[\'setSiteId\', "13"]');
  });

  it('cannot be broken out of the script element', () => {
    const script = matomoScript('a</script><script>alert(1)', '13') ?? '';

    expect(script).not.toContain('</script>');
  });
});

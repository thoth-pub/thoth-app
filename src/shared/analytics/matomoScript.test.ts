import { describe, expect, it } from 'vitest';

import { matomoScript } from './matomoScript';

describe('matomoScript', () => {
  it('is null without a host', () => {
    expect(matomoScript('')).toBeNull();
  });

  it('only loads matomo.js: no configuration, no page view, no link tracking', () => {
    const script = matomoScript('analytics.thoth.pub') ?? '';

    expect(script).toContain('"//analytics.thoth.pub/"');
    expect(script).toContain("'matomo.js'");
    expect(script).not.toContain('trackPageView');
    expect(script).not.toContain('enableLinkTracking');
    expect(script).not.toContain('setSiteId');
  });

  it('cannot be broken out of the script element', () => {
    const script = matomoScript('a</script><script>alert(1)') ?? '';

    expect(script).not.toContain('</script>');
  });
});

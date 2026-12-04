/**
 * Route coverage for the real server component `app/(publisher)/metrics/page.tsx`
 * (APP-METRICS-HOLD-01, thoth-app#350). It mocks the auth infrastructure, the
 * widget and the Metrics switch, and observes what the real page does: the
 * signed-in gate that every workspace page has, then the switch.
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';

// Auth gate: authOptions is only forwarded to the mocked getServerSession, so a
// bare object spares us the real next-auth module graph.
vi.mock('@/src/shared/lib/auth/auth', () => ({ authOptions: {} }));

const getServerSession = vi.fn();
vi.mock('next-auth', () => ({ getServerSession: (...args: unknown[]) => getServerSession(...args) }));

// The real `redirect` never returns: it throws, and nothing after it runs. The
// stand-in does the same, so a test can show where the page stops.
const { RedirectSignal } = vi.hoisted(() => ({
  RedirectSignal: class extends Error {
    constructor(readonly url: string) {
      super(`redirect to ${url}`);
    }
  },
}));
vi.mock('next/navigation', () => ({
  redirect: (url: string) => {
    throw new RedirectSignal(url);
  },
}));

// Observation boundary: the widget the real page returns when it renders.
const { Metrics } = vi.hoisted(() => ({ Metrics: vi.fn(() => null) }));
vi.mock('@/src/widgets', () => ({ Metrics }));

// The switch is read through a getter, so each test sets its position and the
// tests do not depend on the value the real module holds today.
const featureSwitches = vi.hoisted(() => ({ isMetricsPageEnabled: false }));
vi.mock('@/src/shared/constants/featureSwitches', () => ({
  get IS_METRICS_PAGE_ENABLED() {
    return featureSwitches.isMetricsPageEnabled;
  },
}));

import MetricsPage from './page';

const SESSION = { user: { email: 'publisher@example.com' } };

// What a visit ends in: the element the page returns, or the address it
// redirects to instead of returning one.
const visit = async () => {
  try {
    return { element: await MetricsPage(), redirectedTo: null };
  } catch (error) {
    if (error instanceof RedirectSignal) return { element: null, redirectedTo: error.url };
    throw error;
  }
};

beforeEach(() => {
  vi.clearAllMocks();
  featureSwitches.isMetricsPageEnabled = false;
});

describe('MetricsPage (/metrics)', () => {
  it.each([[false], [true]])(
    'sends a visitor without a session to the sign-in page, like the other workspace pages (switched on: %s)',
    async (isOn) => {
      featureSwitches.isMetricsPageEnabled = isOn;
      getServerSession.mockResolvedValue(null);

      expect(await visit()).toEqual({ element: null, redirectedTo: '/auth/login' });
    },
  );

  it('sends a signed-in visitor on to the dashboard, and returns no page, while the Metrics page is switched off', async () => {
    getServerSession.mockResolvedValue(SESSION);

    expect(await visit()).toEqual({ element: null, redirectedTo: '/dashboard' });
  });

  it('returns the Metrics widget for a signed-in visitor, without a redirect, while the Metrics page is switched on', async () => {
    featureSwitches.isMetricsPageEnabled = true;
    getServerSession.mockResolvedValue(SESSION);

    const { element, redirectedTo } = await visit();

    expect(redirectedTo).toBeNull();
    expect(element?.type).toBe(Metrics);
  });
});

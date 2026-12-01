import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const state = vi.hoisted(() => ({
  status: 'authenticated' as 'authenticated' | 'unauthenticated' | 'loading',
  identitySettled: true,
  settledUser: { id: 'user-1' } as { id: string } | null,
  error: null as unknown,
  publisher: { name: 'Open Book Publishers' } as { name: string } | null,
  pathname: '/dashboard',
  enabled: true,
}));

const matomo = vi.hoisted(() => ({
  trackPageView: vi.fn(),
  setUserId: vi.fn(),
  resetUserId: vi.fn(),
  setPublisher: vi.fn(),
}));

/* eslint-disable @eslint-react/hooks-extra/no-unnecessary-use-prefix -- the mocks stand in for hooks */
vi.mock('next/navigation', () => ({ usePathname: () => state.pathname }));
vi.mock('next/script', () => ({ default: () => null }));
vi.mock('next-auth/react', () => ({ useSession: () => ({ status: state.status }) }));
vi.mock('@/src/entities/user', () => ({
  useUser: () => ({ settledUser: state.settledUser, identitySettled: state.identitySettled, error: state.error }),
}));
vi.mock('@/src/entities/publisher', () => ({
  usePublisherStateMachine: () => ({ activePublisher: state.publisher }),
}));
vi.mock('@/src/shared/analytics/matomo', () => ({
  ...matomo,
  matomoConfig: { url: 'analytics.thoth.pub', siteId: '13' },
  isMatomoEnabled: () => state.enabled,
}));
/* eslint-enable @eslint-react/hooks-extra/no-unnecessary-use-prefix */

import MatomoTracker from './MatomoTracker';

describe('MatomoTracker', () => {
  beforeEach(() => {
    Object.values(matomo).forEach((mock) => mock.mockClear());
    Object.assign(state, {
      status: 'authenticated',
      identitySettled: true,
      settledUser: { id: 'user-1' },
      error: null,
      publisher: { name: 'Open Book Publishers' },
      pathname: '/dashboard',
      enabled: true,
    });
  });

  it('identifies the user and publisher, then sends one page view', () => {
    render(<MatomoTracker />);

    expect(matomo.setUserId).toHaveBeenCalledWith('user-1');
    expect(matomo.setPublisher).toHaveBeenCalledWith('Open Book Publishers');
    expect(matomo.trackPageView).toHaveBeenCalledTimes(1);
  });

  it('waits while the identity is unsettled', () => {
    Object.assign(state, { identitySettled: false, settledUser: null });
    render(<MatomoTracker />);

    expect(matomo.trackPageView).not.toHaveBeenCalled();
  });

  it('sends a view for a signed-out visitor, and none while the session loads', () => {
    Object.assign(state, { status: 'unauthenticated', identitySettled: false, settledUser: null });
    const { unmount } = render(<MatomoTracker />);

    expect(matomo.trackPageView).toHaveBeenCalledTimes(1);
    unmount();
    matomo.trackPageView.mockClear();

    state.status = 'loading';
    render(<MatomoTracker />);

    expect(matomo.trackPageView).not.toHaveBeenCalled();
  });

  it('does not send a second view when the user query refetches (identity stays settled)', () => {
    const { rerender } = render(<MatomoTracker />);

    rerender(<MatomoTracker />);

    expect(matomo.trackPageView).toHaveBeenCalledTimes(1);
  });

  it('sends a view for each route change', () => {
    const { rerender } = render(<MatomoTracker />);

    state.pathname = '/works';
    rerender(<MatomoTracker />);

    expect(matomo.trackPageView).toHaveBeenCalledTimes(2);
  });

  it('does nothing when Matomo is not configured', () => {
    state.enabled = false;
    render(<MatomoTracker />);

    expect(matomo.trackPageView).not.toHaveBeenCalled();
    expect(matomo.setUserId).not.toHaveBeenCalled();
  });
});

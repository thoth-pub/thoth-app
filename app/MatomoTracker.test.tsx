import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const state = vi.hoisted(() => ({
  status: 'authenticated' as 'authenticated' | 'unauthenticated' | 'loading',
  identitySettled: true,
  settledUser: { id: 'user-1', isSuperuser: false } as { id: string; isSuperuser: boolean } | null,
  error: null as unknown,
  publisher: { name: 'Open Book Publishers', publisherAdmin: false } as {
    name: string;
    publisherAdmin: boolean;
  } | null,
  pathname: '/dashboard',
  enabled: true,
}));

const matomo = vi.hoisted(() => ({
  trackPageView: vi.fn(),
  setUserId: vi.fn(),
  resetUserId: vi.fn(),
  setPublisher: vi.fn(),
  setRole: vi.fn(),
  setRelease: vi.fn(),
  trackEvent: vi.fn(),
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
      settledUser: { id: 'user-1', isSuperuser: false },
      error: null,
      publisher: { name: 'Open Book Publishers', publisherAdmin: false },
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

  it('reports the role: editor, publisher admin or superuser', () => {
    const { unmount } = render(<MatomoTracker />);

    expect(matomo.setRole).toHaveBeenLastCalledWith('editor');
    unmount();

    state.publisher = { name: 'OBP', publisherAdmin: true };
    const second = render(<MatomoTracker />);

    expect(matomo.setRole).toHaveBeenLastCalledWith('publisher_admin');
    second.unmount();

    state.settledUser = { id: 'user-1', isSuperuser: true };
    render(<MatomoTracker />);

    expect(matomo.setRole).toHaveBeenLastCalledWith('superuser');
  });

  it('reports uncaught errors by class only, at most ten per page', () => {
    render(<MatomoTracker />);

    for (let i = 0; i < 15; i += 1) {
      window.dispatchEvent(Object.assign(new Event('error'), { error: new TypeError('secret text') }));
    }

    expect(matomo.trackEvent).toHaveBeenCalledTimes(10);
    expect(matomo.trackEvent).toHaveBeenCalledWith('Error', 'js_error', 'TypeError');
    expect(JSON.stringify(matomo.trackEvent.mock.calls)).not.toContain('secret');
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

import { act, cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { PublisherCapability } from '@/gql/graphql';
import { type OpenPackagePanel, registerPackagePanel } from '@/src/features/publisher/ui/PublisherPackage/packagePanel';

const configMock = vi.fn();
const urlMock = vi.fn();

vi.mock('@/src/entities/publisher', () => ({
  usePublisherStateMachine: vi.fn(() => ({ activePublisher: { id: 'publisher-1' } })),
}));
vi.mock('@/src/entities/publisher/api/hooks/usePublisherServiceConfiguration', () => ({
  default: () => configMock(),
}));
vi.mock('@/src/entities/publisher/api/hooks/usePublisherMetricsDashboardUrl', () => ({
  default: (...args: unknown[]) => urlMock(...args),
}));
vi.mock('@/src/shared/ui', () => ({
  ContentSection: ({ children }: { children: React.ReactNode }) => <section>{children}</section>,
  Skeleton: () => <div data-testid="skeleton" />,
  TranslatedContent: ({ content }: { content: string }) => <>{content}</>,
}));

import Metrics from './Metrics';

const config = (effectiveCapabilities: PublisherCapability[]) => ({
  serviceConfiguration: { effectiveCapabilities },
  isLoading: false,
  error: null,
});

// The package control of the menu, as far as this page knows it: the function
// that opens its panel. The real one is registered by the control itself.
const withdrawals: (() => void)[] = [];

const putPackageControlInMenu = () => {
  const openPackagePanel = vi.fn<OpenPackagePanel>();
  let withdraw = () => {};

  act(() => {
    withdraw = registerPackagePanel(openPackagePanel);
  });
  withdrawals.push(withdraw);

  return { openPackagePanel, leaveMenu: () => act(() => withdraw()) };
};

beforeEach(() => {
  vi.clearAllMocks();
  urlMock.mockReturnValue({ metricsDashboardUrl: null, isLoading: false, error: null });
});

afterEach(() => {
  cleanup();
  for (const withdraw of withdrawals.splice(0)) withdraw();
});

describe('Metrics', () => {
  it('shows the upsell, with pricing and contact, to a publisher without the dashboard capability', () => {
    configMock.mockReturnValue(config([PublisherCapability.MetricsCollect]));

    render(<Metrics />);

    expect(screen.getByText('upsellTitle')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'plans' })).toHaveAttribute('href', 'https://thoth.pub/pricing');
    expect(screen.getByRole('link', { name: 'info@thoth.pub' })).toHaveAttribute('href', 'mailto:info@thoth.pub');
    expect(screen.getByTestId('metrics-preview')).toHaveAttribute('aria-hidden', 'true');
  });

  // APP-PKG-MENU-02 (thoth-app#352): while the menu shows the publisher's
  // package, the upsell's button opens the package panel that belongs to it.
  describe('the plans button of the upsell', () => {
    beforeEach(() => {
      configMock.mockReturnValue(config([PublisherCapability.MetricsCollect]));
    });

    it('opens the package panel, with Sphinx to be shown open, while the menu shows the package', async () => {
      const user = userEvent.setup();
      const { openPackagePanel } = putPackageControlInMenu();

      render(<Metrics />);

      const button = screen.getByRole('button', { name: 'plans' });

      expect(button).toHaveAttribute('aria-haspopup', 'dialog');
      expect(button).not.toHaveAttribute('href');
      expect(screen.queryByRole('link', { name: 'plans' })).not.toBeInTheDocument();
      // Showing the upsell opens nothing: only the press does.
      expect(openPackagePanel).not.toHaveBeenCalled();

      await user.click(button);

      expect(openPackagePanel).toHaveBeenCalledTimes(1);
      expect(openPackagePanel).toHaveBeenCalledWith({ source: 'metrics', expandedPackage: 'sphinx' });
    });

    it('opens it from the keyboard', async () => {
      const user = userEvent.setup();
      const { openPackagePanel } = putPackageControlInMenu();

      render(<Metrics />);

      screen.getByRole('button', { name: 'plans' }).focus();
      await user.keyboard('{Enter}');

      expect(openPackagePanel).toHaveBeenCalledTimes(1);
      expect(openPackagePanel).toHaveBeenCalledWith({ source: 'metrics', expandedPackage: 'sphinx' });
    });

    it('keeps the contact address beside it', () => {
      putPackageControlInMenu();

      render(<Metrics />);

      expect(screen.getByRole('link', { name: 'info@thoth.pub' })).toHaveAttribute('href', 'mailto:info@thoth.pub');
    });

    it('becomes the button when the package comes to the menu after the page', () => {
      render(<Metrics />);

      expect(screen.getByRole('link', { name: 'plans' })).toHaveAttribute('href', 'https://thoth.pub/pricing');

      putPackageControlInMenu();

      expect(screen.getByRole('button', { name: 'plans' })).toHaveAttribute('aria-haspopup', 'dialog');
      expect(screen.queryByRole('link', { name: 'plans' })).not.toBeInTheDocument();
    });

    // The menu shows no package while it is not known, for example after a
    // failed read. There is then no panel to open.
    it('is the link to the pricing page, in a new tab, once the package has left the menu', () => {
      const { openPackagePanel, leaveMenu } = putPackageControlInMenu();

      render(<Metrics />);
      leaveMenu();

      const link = screen.getByRole('link', { name: 'plans' });

      expect(link).toHaveAttribute('href', 'https://thoth.pub/pricing');
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      expect(link).not.toHaveAttribute('aria-haspopup');
      expect(screen.queryByRole('button', { name: 'plans' })).not.toBeInTheDocument();
      expect(openPackagePanel).not.toHaveBeenCalled();
    });

    it('opens no panel for a publisher who has the dashboard, or whose configuration could not be read', () => {
      const { openPackagePanel } = putPackageControlInMenu();

      configMock.mockReturnValue(config([PublisherCapability.MetricsDashboard]));

      const { rerender } = render(<Metrics />);

      expect(screen.queryByRole('button', { name: 'plans' })).not.toBeInTheDocument();

      configMock.mockReturnValue({ serviceConfiguration: undefined, isLoading: false, error: new Error('boom') });
      rerender(<Metrics />);

      expect(screen.queryByRole('button', { name: 'plans' })).not.toBeInTheDocument();
      expect(openPackagePanel).not.toHaveBeenCalled();
    });
  });

  it('links to the dashboard in a new tab when the publisher has the capability and an https URL', () => {
    configMock.mockReturnValue(config([PublisherCapability.MetricsDashboard]));
    urlMock.mockReturnValue({ metricsDashboardUrl: 'https://dash.example.org/press', isLoading: false, error: null });

    render(<Metrics />);

    const link = screen.getByRole('link', { name: /^openDashboard/ });
    expect(link).toHaveAttribute('href', 'https://dash.example.org/press');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.queryByText('upsellTitle')).not.toBeInTheDocument();
  });

  it('ignores a non-https URL', () => {
    configMock.mockReturnValue(config([PublisherCapability.MetricsDashboard]));
    urlMock.mockReturnValue({ metricsDashboardUrl: 'javascript:alert(1)', isLoading: false, error: null });

    render(<Metrics />);

    expect(screen.queryByRole('link', { name: /^openDashboard/ })).not.toBeInTheDocument();
    expect(screen.getByText('unavailable')).toBeInTheDocument();
  });

  it('never requests the URL, and never shows it, for a publisher without the capability', () => {
    configMock.mockReturnValue(config([PublisherCapability.MetricsCollect]));
    urlMock.mockReturnValue({ metricsDashboardUrl: 'https://dash.example.org/press', isLoading: false, error: null });

    render(<Metrics />);

    expect(urlMock).toHaveBeenCalledWith('');
    expect(screen.queryByRole('link', { name: /^openDashboard/ })).not.toBeInTheDocument();
    expect(screen.getByText('upsellTitle')).toBeInTheDocument();
  });

  it('shows no upsell to a publisher with the dashboard capability', () => {
    configMock.mockReturnValue(config([PublisherCapability.MetricsDashboard]));

    render(<Metrics />);

    expect(screen.getByText('unavailable')).toBeInTheDocument();
    expect(screen.queryByText('upsellTitle')).not.toBeInTheDocument();
    expect(screen.queryByTestId('metrics-preview')).not.toBeInTheDocument();
  });

  it('shows no upsell when the configuration could not be read', () => {
    configMock.mockReturnValue({ serviceConfiguration: undefined, isLoading: false, error: new Error('boom') });

    render(<Metrics />);

    expect(screen.getByText('unavailable')).toBeInTheDocument();
    expect(screen.queryByText('upsellTitle')).not.toBeInTheDocument();
  });

  it('shows a skeleton while loading', () => {
    configMock.mockReturnValue({ serviceConfiguration: undefined, isLoading: true, error: null });

    render(<Metrics />);

    expect(screen.getByTestId('skeleton')).toBeInTheDocument();
  });
});

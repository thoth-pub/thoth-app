import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { PublisherCapability } from '@/gql/graphql';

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

beforeEach(() => {
  vi.clearAllMocks();
  urlMock.mockReturnValue({ metricsDashboardUrl: null, isLoading: false, error: null });
});

afterEach(() => {
  cleanup();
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

  it('links to the dashboard in a new tab when the publisher has the capability and an https URL', () => {
    configMock.mockReturnValue(config([PublisherCapability.MetricsDashboard]));
    urlMock.mockReturnValue({ metricsDashboardUrl: 'https://dash.example.org/press', isLoading: false, error: null });

    render(<Metrics />);

    const link = screen.getByRole('link', { name: 'openDashboard' });
    expect(link).toHaveAttribute('href', 'https://dash.example.org/press');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.queryByText('upsellTitle')).not.toBeInTheDocument();
  });

  it('ignores a non-https URL', () => {
    configMock.mockReturnValue(config([PublisherCapability.MetricsDashboard]));
    urlMock.mockReturnValue({ metricsDashboardUrl: 'javascript:alert(1)', isLoading: false, error: null });

    render(<Metrics />);

    expect(screen.queryByRole('link', { name: 'openDashboard' })).not.toBeInTheDocument();
    expect(screen.getByText('unavailable')).toBeInTheDocument();
  });

  it('never requests the URL, and never shows it, for a publisher without the capability', () => {
    configMock.mockReturnValue(config([PublisherCapability.MetricsCollect]));
    urlMock.mockReturnValue({ metricsDashboardUrl: 'https://dash.example.org/press', isLoading: false, error: null });

    render(<Metrics />);

    expect(urlMock).toHaveBeenCalledWith('');
    expect(screen.queryByRole('link', { name: 'openDashboard' })).not.toBeInTheDocument();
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

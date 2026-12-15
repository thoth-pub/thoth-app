import { ThemeProvider } from '@mui/material';
import { cleanup, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createInstance } from 'i18next';
import { I18nextProvider } from 'react-i18next';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { PublisherCapability, ThothPackage } from '@/gql/graphql';
import metricsEn from '@/src/shared/i18n/locales/en/metrics.json';
import packageEn from '@/src/shared/i18n/locales/en/package.json';
import { theme } from '@/src/shared/theme';

// APP-PKG-MENU-02 (thoth-app#352): the Metrics page and the package control of
// the menu together, as the app shows them: the real upsell, the real control,
// the real panel and the app's English texts. Only what would need the API, the
// tracker or the image optimiser is replaced.

const PUBLISHER = { id: 'publisher-1', name: 'Example University Press' };

const configMock = vi.fn();
const trackEventMock = vi.fn();

vi.mock('@/src/entities/publisher', () => ({
  usePublisherStateMachine: vi.fn(() => ({ activePublisher: PUBLISHER })),
}));
vi.mock('@/src/entities/publisher/store/hooks/usePublisherStateMachine', () => ({
  default: () => ({ activePublisher: PUBLISHER }),
}));
vi.mock('@/src/entities/publisher/api/hooks/usePublisherServiceConfiguration', () => ({
  default: () => configMock(),
}));
vi.mock('@/src/entities/publisher/api/hooks/usePublisherMetricsDashboardUrl', () => ({
  default: () => ({ metricsDashboardUrl: null, isLoading: false, error: null }),
}));
vi.mock('@/src/shared/analytics', () => ({
  trackEvent: (...args: unknown[]) => trackEventMock(...args),
}));
vi.mock('next/image', () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: (props: Record<string, unknown>) => <img {...(props as object)} />,
}));

import PublisherPackage from '@/src/features/publisher/ui/PublisherPackage/PublisherPackage';

import Metrics from './Metrics';

const i18n = createInstance();

beforeAll(() =>
  i18n.init({
    lng: 'en',
    fallbackLng: 'en',
    ns: ['metrics', 'package'],
    defaultNS: 'metrics',
    resources: { en: { metrics: metricsEn, package: packageEn } },
    interpolation: { escapeValue: false },
    initAsync: false,
  }),
);

// A publisher without a dashboard: the API grants it the collection of metrics
// and nothing more of them.
const configuration = (subscriptionPackage: unknown) => ({
  serviceConfiguration: { subscriptionPackage, effectiveCapabilities: [PublisherCapability.MetricsCollect] },
  isLoading: false,
  error: null,
});

/** The menu's package control and the Metrics page, side by side as in the app. */
const app = (props: { isCompact?: boolean } = {}) => (
  <I18nextProvider i18n={i18n}>
    <ThemeProvider theme={theme}>
      <aside>
        <PublisherPackage {...props} />
      </aside>
      <main>
        <Metrics />
      </main>
    </ThemeProvider>
  </I18nextProvider>
);

const PLANS = 'See Sphinx and Pyramid plans';
const OASIS_CONTROL = "Thoth Oasis, Metadata package. See what's included";

const getPlansButton = () => screen.getByRole('button', { name: PLANS });

/** Which of the higher packages the open panel shows open, by short name. */
const packagesShownOpen = (dialog: HTMLElement) =>
  within(dialog)
    .queryAllByRole('button', { name: /^Thoth / })
    .filter((disclosure) => disclosure.getAttribute('aria-expanded') === 'true')
    .map((disclosure) => /^Thoth ([A-Z][a-z]+)/.exec(disclosure.textContent ?? '')?.[1]);

const waitForPanelToClose = () => waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

beforeEach(() => {
  vi.clearAllMocks();
  configMock.mockReturnValue(configuration(ThothPackage.Oasis));
});

afterEach(() => {
  cleanup();
});

describe('the plans button of the Metrics page, with the package control of the menu', () => {
  it('opens the publisher’s package panel with Sphinx shown open', async () => {
    const user = userEvent.setup();

    render(app());

    const control = screen.getByRole('button', { name: OASIS_CONTROL });
    const plans = getPlansButton();

    expect(plans).toHaveAttribute('aria-haspopup', 'dialog');
    expect(screen.queryByRole('link', { name: PLANS })).not.toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(plans);

    const dialog = await screen.findByRole('dialog', { name: 'Your package: Thoth Oasis' });

    // Sphinx, the first package with Metrics, and not Obelisk, the next one up.
    expect(packagesShownOpen(dialog)).toEqual(['Sphinx']);
    // What Sphinx adds names the dashboard this page is about.
    expect(
      within(within(dialog).getByRole('region', { name: /^Thoth Sphinx/ })).getByText(
        'Publisher-branded dashboard for exploring usage against your metadata',
      ),
    ).toBeInTheDocument();
    // It is the menu control's own panel.
    expect(control).toHaveAttribute('aria-expanded', 'true');
    expect(control).toHaveAttribute('data-package-panel', 'open');
    expect(trackEventMock.mock.calls).toEqual([['Package', 'panel_open_metrics', 'oasis']]);
  });

  it('opens it from the keyboard, and gives focus back to the button when the panel closes', async () => {
    const user = userEvent.setup();

    render(app());

    const plans = getPlansButton();

    plans.focus();
    await user.keyboard('{Enter}');

    const dialog = await screen.findByRole('dialog');

    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));

    await user.keyboard('{Escape}');
    await waitForPanelToClose();

    await waitFor(() => expect(plans).toHaveFocus());
    expect(screen.getByRole('button', { name: OASIS_CONTROL })).toHaveAttribute('aria-expanded', 'false');
  });

  it('leaves the pricing page one press away, in the panel', async () => {
    const user = userEvent.setup();

    render(app());

    await user.click(getPlansButton());

    const pricing = within(await screen.findByRole('dialog')).getByRole('link', { name: /^See packages and pricing/ });

    expect(pricing).toHaveAttribute('href', 'https://thoth.pub/pricing');
    expect(pricing).toHaveAttribute('target', '_blank');
  });

  it('opens the panel a second time as it did the first', async () => {
    const user = userEvent.setup();

    render(app());

    await user.click(getPlansButton());
    await user.click(within(await screen.findByRole('dialog')).getByRole('button', { name: /^Thoth Pyramid/ }));
    await user.keyboard('{Escape}');
    await waitForPanelToClose();

    await user.click(getPlansButton());

    expect(packagesShownOpen(await screen.findByRole('dialog'))).toEqual(['Sphinx']);
  });

  it('opens the same panel beside the icon of the collapsed menu', async () => {
    const user = userEvent.setup();

    render(app({ isCompact: true }));

    const control = screen.getByRole('button', { name: OASIS_CONTROL });

    await user.click(getPlansButton());

    expect(packagesShownOpen(await screen.findByRole('dialog', { name: 'Your package: Thoth Oasis' }))).toEqual([
      'Sphinx',
    ]);
    expect(control).toHaveAttribute('aria-expanded', 'true');
  });

  it('shows Sphinx open to a publisher on Obelisk too', async () => {
    const user = userEvent.setup();

    configMock.mockReturnValue(configuration(ThothPackage.Obelisk));

    render(app());

    await user.click(getPlansButton());

    expect(packagesShownOpen(await screen.findByRole('dialog', { name: 'Your package: Thoth Obelisk' }))).toEqual([
      'Sphinx',
    ]);
    expect(trackEventMock.mock.calls).toEqual([['Package', 'panel_open_metrics', 'obelisk']]);
  });

  // The menu shows no package while it is not known. The page then has no
  // panel to open, and its button is what it was before: the pricing link.
  it.each([
    ['the API names a package this build does not know', configuration('PLATINUM')],
    ['the configuration names no package', configuration(null)],
  ])('is the link to the pricing page while %s', (_case, result) => {
    configMock.mockReturnValue(result);

    render(app());

    const link = screen.getByRole('link', { name: PLANS });

    expect(link).toHaveAttribute('href', 'https://thoth.pub/pricing');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('follows the package control when it leaves the menu and when it comes back, and opens nothing by itself', async () => {
    const user = userEvent.setup();
    const { rerender } = render(app());

    await user.click(getPlansButton());
    await screen.findByRole('dialog');

    // The package is no longer one this build knows: the control leaves the menu.
    configMock.mockReturnValue(configuration('PLATINUM'));
    rerender(app());

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: PLANS })).toHaveAttribute('href', 'https://thoth.pub/pricing');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();

    configMock.mockReturnValue(configuration(ThothPackage.Oasis));
    rerender(app());

    expect(getPlansButton()).toHaveAttribute('aria-haspopup', 'dialog');
    expect(screen.getByRole('button', { name: OASIS_CONTROL })).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    // The one press is all that was reported.
    expect(trackEventMock).toHaveBeenCalledTimes(1);
  });
});

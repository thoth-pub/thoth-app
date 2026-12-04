import { ThemeProvider } from '@mui/material';
import { cleanup, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createInstance } from 'i18next';
import { I18nextProvider } from 'react-i18next';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { ThothPackage } from '@/gql/graphql';
import packageEn from '@/src/shared/i18n/locales/en/package.json';
import { theme } from '@/src/shared/theme';

const activePublisherMock = vi.fn();
const configMock = vi.fn();
const trackEventMock = vi.fn();

vi.mock('@/src/entities/publisher/store/hooks/usePublisherStateMachine', () => ({
  default: () => ({ activePublisher: activePublisherMock() }),
}));
vi.mock('@/src/entities/publisher/api/hooks/usePublisherServiceConfiguration', () => ({
  default: (publisherId: string) => configMock(publisherId),
}));
vi.mock('@/src/shared/analytics', () => ({
  trackEvent: (...args: unknown[]) => trackEventMock(...args),
}));
vi.mock('next/image', () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: (props: Record<string, unknown>) => <img {...(props as object)} />,
}));

import PublisherPackage from './PublisherPackage';

/** The app's English copy, so what is asserted is what a publisher reads. */
const i18n = createInstance();

beforeAll(() =>
  i18n.init({
    lng: 'en',
    fallbackLng: 'en',
    ns: ['package'],
    defaultNS: 'package',
    resources: { en: { package: packageEn } },
    interpolation: { escapeValue: false },
    initAsync: false,
  }),
);

const PUBLISHER = { id: 'publisher-1', name: 'Example University Press' };

const loaded = (subscriptionPackage: unknown) => ({
  serviceConfiguration: { subscriptionPackage },
  isLoading: false,
  error: null,
});

const tree = (props: { isCompact?: boolean } = {}) => (
  <I18nextProvider i18n={i18n}>
    <ThemeProvider theme={theme}>
      <PublisherPackage {...props} />
    </ThemeProvider>
  </I18nextProvider>
);

const renderPackage = (props: { isCompact?: boolean } = {}) => render(tree(props));

const getControl = (name: string) => screen.getByRole('button', { name });

const waitForPanelToClose = () => waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

beforeEach(() => {
  vi.clearAllMocks();
  activePublisherMock.mockReturnValue(PUBLISHER);
  configMock.mockReturnValue(loaded(ThothPackage.Oasis));
});

afterEach(() => {
  cleanup();
});

describe('PublisherPackage', () => {
  describe('in the expanded menu', () => {
    it.each([
      [ThothPackage.Oasis, 'Thoth Oasis', 'Metadata package'],
      [ThothPackage.Obelisk, 'Thoth Obelisk', 'Distribution package'],
      [ThothPackage.Sphinx, 'Thoth Sphinx', 'Insights package'],
      [ThothPackage.Pyramid, 'Thoth Pyramid', 'All-in-one package'],
    ] as const)('shows %s as its name and what kind of package it is', (code, name, label) => {
      configMock.mockReturnValue(loaded(code));

      renderPackage();

      const control = getControl(`${name}, ${label}. See what's included`);

      expect(within(control).getByText(name)).toBeInTheDocument();
      expect(within(control).getByText(label)).toBeInTheDocument();
      expect(control).toHaveAttribute('aria-haspopup', 'dialog');
      expect(control).toHaveAttribute('aria-expanded', 'false');
      expect(control).toHaveAttribute('data-package-panel', 'closed');
      // The logo repeats the name beside it, so it is decorative here.
      expect(control.querySelector('img')).toHaveAttribute('alt', '');
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('reads the package of the active publisher, for a publisher user and for staff alike', () => {
      renderPackage();

      expect(configMock).toHaveBeenCalledWith(PUBLISHER.id);
    });

    it('holds its place with a placeholder while the configuration loads', () => {
      configMock.mockReturnValue({ serviceConfiguration: undefined, isLoading: true, error: null });

      const { container } = renderPackage();

      expect(container.querySelector('.MuiSkeleton-root')).toBeInTheDocument();
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });
  });

  // A failed read never shows a package: nothing is better than a wrong one.
  describe('when the package is not known', () => {
    it.each([
      ['the read failed', { serviceConfiguration: undefined, isLoading: false, error: new Error('boom') }],
      [
        'the read failed after an earlier answer',
        {
          serviceConfiguration: { subscriptionPackage: ThothPackage.Sphinx },
          isLoading: false,
          error: new Error('boom'),
        },
      ],
      ['there is no configuration', { serviceConfiguration: undefined, isLoading: false, error: null }],
      ['the configuration has no package', loaded(null)],
      ['the package is one this build does not know', loaded('PLATINUM')],
    ])('renders nothing when %s', (_case, result) => {
      configMock.mockReturnValue(result);

      const { container } = renderPackage();

      expect(container).toBeEmptyDOMElement();
    });

    it.each([[false], [true]])('renders nothing without an active publisher (compact: %s)', (isCompact) => {
      activePublisherMock.mockReturnValue(null);
      configMock.mockReturnValue({ serviceConfiguration: undefined, isLoading: false, error: null });

      const { container } = renderPackage({ isCompact });

      expect(container).toBeEmptyDOMElement();
      // An empty id keeps the configuration query switched off.
      expect(configMock).toHaveBeenCalledWith('');
    });
  });

  describe('opening the panel', () => {
    it('opens the package panel as a dialog and reports it', async () => {
      const user = userEvent.setup();

      renderPackage();

      const control = getControl("Thoth Oasis, Metadata package. See what's included");

      await user.click(control);

      const dialog = await screen.findByRole('dialog', { name: 'Your package: Thoth Oasis' });

      expect(dialog).toHaveAttribute('aria-modal', 'true');
      expect(control).toHaveAttribute('aria-expanded', 'true');
      expect(control).toHaveAttribute('data-package-panel', 'open');
      expect(trackEventMock).toHaveBeenCalledTimes(1);
      expect(trackEventMock).toHaveBeenCalledWith('Package', 'panel_open', 'oasis');
    });

    it('opens from the keyboard, moves focus into the panel, and gives it back on Escape', async () => {
      const user = userEvent.setup();

      renderPackage();

      const control = getControl("Thoth Oasis, Metadata package. See what's included");

      await user.tab();
      expect(control).toHaveFocus();

      await user.keyboard('{Enter}');

      const dialog = await screen.findByRole('dialog');

      await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));

      await user.keyboard('{Escape}');
      await waitForPanelToClose();

      expect(control).toHaveAttribute('aria-expanded', 'false');
      expect(control).toHaveAttribute('data-package-panel', 'closed');
      await waitFor(() => expect(control).toHaveFocus());
    });

    it('closes from its Close button', async () => {
      const user = userEvent.setup();

      renderPackage();

      await user.click(getControl("Thoth Oasis, Metadata package. See what's included"));
      await user.click(within(await screen.findByRole('dialog')).getByRole('button', { name: 'Close' }));
      await waitForPanelToClose();

      expect(getControl("Thoth Oasis, Metadata package. See what's included")).toHaveAttribute(
        'aria-expanded',
        'false',
      );
    });

    it('starts every opening from the next package up', async () => {
      const user = userEvent.setup();

      renderPackage();

      const control = getControl("Thoth Oasis, Metadata package. See what's included");

      await user.click(control);

      const firstOpening = within(await screen.findByRole('dialog'));

      await user.click(firstOpening.getByRole('button', { name: /^Thoth Sphinx/ }));
      expect(firstOpening.getByRole('button', { name: /^Thoth Sphinx/ })).toHaveAttribute('aria-expanded', 'true');
      expect(firstOpening.getByRole('button', { name: /^Thoth Obelisk/ })).toHaveAttribute('aria-expanded', 'false');

      await user.keyboard('{Escape}');
      await waitForPanelToClose();
      await user.click(control);

      const secondOpening = within(await screen.findByRole('dialog'));

      expect(secondOpening.getByRole('button', { name: /^Thoth Obelisk/ })).toHaveAttribute('aria-expanded', 'true');
      expect(secondOpening.getByRole('button', { name: /^Thoth Sphinx/ })).toHaveAttribute('aria-expanded', 'false');
    });
  });

  // The panel opens on a click and at no other time. The control leaves the
  // menu whenever the package is not known, for example when a refetch in the
  // background fails, and the panel must not come back with it.
  describe('while the panel is open', () => {
    it.each([
      [
        'a failed read',
        {
          serviceConfiguration: { subscriptionPackage: ThothPackage.Oasis },
          isLoading: false,
          error: new Error('boom'),
        },
      ],
      ['a package this build does not know', loaded('PLATINUM')],
      ['a configuration that loads again', { serviceConfiguration: undefined, isLoading: true, error: null }],
    ])('keeps the panel closed when the package is known again after %s', async (_case, interruption) => {
      const user = userEvent.setup();
      const { rerender } = renderPackage();

      await user.click(getControl("Thoth Oasis, Metadata package. See what's included"));
      await screen.findByRole('dialog');

      configMock.mockReturnValue(interruption);
      rerender(tree());

      expect(screen.queryByRole('button')).not.toBeInTheDocument();
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

      configMock.mockReturnValue(loaded(ThothPackage.Oasis));
      rerender(tree());

      const control = getControl("Thoth Oasis, Metadata package. See what's included");

      expect(control).toHaveAttribute('aria-expanded', 'false');
      expect(control).toHaveAttribute('data-package-panel', 'closed');
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      // The one click is all that was reported.
      expect(trackEventMock).toHaveBeenCalledTimes(1);
    });

    it('closes the panel when the active publisher changes', async () => {
      const user = userEvent.setup();
      const { rerender } = renderPackage();

      await user.click(getControl("Thoth Oasis, Metadata package. See what's included"));
      await screen.findByRole('dialog');

      // Another publisher on the same package.
      activePublisherMock.mockReturnValue({ id: 'publisher-2', name: 'Another Press' });
      rerender(tree());

      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(getControl("Thoth Oasis, Metadata package. See what's included")).toHaveAttribute(
        'aria-expanded',
        'false',
      );
      expect(configMock).toHaveBeenLastCalledWith('publisher-2');
    });

    it('closes the panel when the publisher moves to another package', async () => {
      const user = userEvent.setup();
      const { rerender } = renderPackage();

      await user.click(getControl("Thoth Oasis, Metadata package. See what's included"));
      await screen.findByRole('dialog', { name: 'Your package: Thoth Oasis' });

      configMock.mockReturnValue(loaded(ThothPackage.Sphinx));
      rerender(tree());

      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(getControl("Thoth Sphinx, Insights package. See what's included")).toHaveAttribute(
        'aria-expanded',
        'false',
      );
    });

    it('leaves an open panel alone when the same answer arrives again', async () => {
      const user = userEvent.setup();
      const { rerender } = renderPackage();

      await user.click(getControl("Thoth Oasis, Metadata package. See what's included"));

      const dialog = await screen.findByRole('dialog');

      // A refetch that returns the same package, as on every window focus.
      configMock.mockReturnValue(loaded(ThothPackage.Oasis));
      rerender(tree());

      expect(screen.getByRole('dialog')).toBe(dialog);
    });
  });

  describe('in the collapsed menu', () => {
    it('shows the package as its icon alone, under the same accessible name', () => {
      configMock.mockReturnValue(loaded(ThothPackage.Sphinx));

      renderPackage({ isCompact: true });

      const control = getControl("Thoth Sphinx, Insights package. See what's included");

      expect(control).toHaveTextContent('');
      expect(control.querySelector('img')).toHaveAttribute('src', '/package-logos/sphinx-mark.png');
      expect(control).toHaveAttribute('aria-haspopup', 'dialog');
      expect(control).toHaveAttribute('aria-expanded', 'false');
    });

    it('names the package in a tooltip', async () => {
      const user = userEvent.setup();

      configMock.mockReturnValue(loaded(ThothPackage.Sphinx));

      renderPackage({ isCompact: true });

      await user.hover(screen.getByRole('button'));

      const tooltip = await screen.findByRole('tooltip');

      expect(within(tooltip).getByText('Thoth Sphinx')).toBeInTheDocument();
      expect(within(tooltip).getByText('Insights package')).toBeInTheDocument();
      expect(within(tooltip).getByText("See what's included")).toBeInTheDocument();
    });

    it('opens the same panel', async () => {
      const user = userEvent.setup();

      configMock.mockReturnValue(loaded(ThothPackage.Sphinx));

      renderPackage({ isCompact: true });

      await user.click(screen.getByRole('button'));

      expect(await screen.findByRole('dialog', { name: 'Your package: Thoth Sphinx' })).toBeInTheDocument();
      expect(trackEventMock).toHaveBeenCalledWith('Package', 'panel_open', 'sphinx');
    });

    it('holds its place with a placeholder while the configuration loads', () => {
      configMock.mockReturnValue({ serviceConfiguration: undefined, isLoading: true, error: null });

      const { container } = renderPackage({ isCompact: true });

      expect(container.querySelector('.MuiSkeleton-root')).toBeInTheDocument();
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });
  });
});

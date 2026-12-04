import { ThemeProvider } from '@mui/material';
import { act, cleanup, render, renderHook, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createInstance } from 'i18next';
import type { ReactNode } from 'react';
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

import { useOpenPackagePanel } from './packagePanel';
import type { PackageKey } from './packages';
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

/** The package control as the menu shows it, and optionally something else of the app beside it. */
const tree = (props: { isCompact?: boolean } = {}, elsewhere: ReactNode = null) => (
  <I18nextProvider i18n={i18n}>
    <ThemeProvider theme={theme}>
      <PublisherPackage {...props} />
      {elsewhere}
    </ThemeProvider>
  </I18nextProvider>
);

// A control elsewhere in the app that asks for the package panel, as the button
// of the Metrics page does: a button while a package control is in the menu,
// and a plain sentence while there is none.
const Requester = ({ expandedPackage }: { expandedPackage?: PackageKey }) => {
  const openPackagePanel = useOpenPackagePanel();

  return openPackagePanel ? (
    <button type="button" onClick={() => openPackagePanel({ source: 'metrics', expandedPackage })}>
      Ask for the panel
    </button>
  ) : (
    <p>No package control</p>
  );
};

const renderPackage = (props: { isCompact?: boolean } = {}) => render(tree(props));

const getControl = (name: string) => screen.getByRole('button', { name });

const OASIS_CONTROL = "Thoth Oasis, Metadata package. See what's included";

const getRequester = () => screen.getByRole('button', { name: 'Ask for the panel' });

/** Which of the higher packages the open panel shows open, by short name. The highest package has none above it. */
const packagesShownOpen = (dialog: HTMLElement) =>
  within(dialog)
    .queryAllByRole('button', { name: /^Thoth / })
    .filter((disclosure) => disclosure.getAttribute('aria-expanded') === 'true')
    .map((disclosure) => /^Thoth ([A-Z][a-z]+)/.exec(disclosure.textContent ?? '')?.[1]);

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

  // APP-PKG-MENU-02 (thoth-app#352): a control elsewhere in the app, such as the
  // button of the Metrics page, opens the panel while the package control is in
  // the menu. The panel stays the menu control's own.
  describe('when a control elsewhere asks for the panel', () => {
    it('opens with the package asked for shown open, and reports where it was opened from', async () => {
      const user = userEvent.setup();

      render(tree({}, <Requester expandedPackage="sphinx" />));

      const control = getControl(OASIS_CONTROL);

      // Having a control that can ask opens nothing and reports nothing.
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(trackEventMock).not.toHaveBeenCalled();

      await user.click(getRequester());

      const dialog = await screen.findByRole('dialog', { name: 'Your package: Thoth Oasis' });

      expect(dialog).toHaveAttribute('aria-modal', 'true');
      // Sphinx, and not Obelisk, the next package up from Oasis.
      expect(packagesShownOpen(dialog)).toEqual(['Sphinx']);
      // The panel is the menu control's own, so the control shows it as open.
      expect(control).toHaveAttribute('aria-expanded', 'true');
      expect(control).toHaveAttribute('data-package-panel', 'open');
      expect(trackEventMock).toHaveBeenCalledTimes(1);
      expect(trackEventMock).toHaveBeenCalledWith('Package', 'panel_open_metrics', 'oasis');
    });

    it('moves focus into the panel, and gives it back to the control that asked', async () => {
      const user = userEvent.setup();

      render(tree({}, <Requester expandedPackage="sphinx" />));

      const control = getControl(OASIS_CONTROL);
      const requester = getRequester();

      await user.click(requester);

      const dialog = await screen.findByRole('dialog');

      await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));

      await user.keyboard('{Escape}');
      await waitForPanelToClose();

      expect(control).toHaveAttribute('aria-expanded', 'false');
      expect(control).toHaveAttribute('data-package-panel', 'closed');
      await waitFor(() => expect(requester).toHaveFocus());
    });

    it('starts the next opening from the menu from the next package up again', async () => {
      const user = userEvent.setup();

      render(tree({}, <Requester expandedPackage="sphinx" />));

      const control = getControl(OASIS_CONTROL);

      await user.click(getRequester());
      expect(packagesShownOpen(await screen.findByRole('dialog'))).toEqual(['Sphinx']);

      await user.keyboard('{Escape}');
      await waitForPanelToClose();
      await user.click(control);

      expect(packagesShownOpen(await screen.findByRole('dialog'))).toEqual(['Obelisk']);
      expect(trackEventMock.mock.calls).toEqual([
        ['Package', 'panel_open_metrics', 'oasis'],
        ['Package', 'panel_open', 'oasis'],
      ]);
    });

    it('opens with the package asked for again after an opening from the menu', async () => {
      const user = userEvent.setup();

      render(tree({}, <Requester expandedPackage="sphinx" />));

      await user.click(getControl(OASIS_CONTROL));
      expect(packagesShownOpen(await screen.findByRole('dialog'))).toEqual(['Obelisk']);

      await user.keyboard('{Escape}');
      await waitForPanelToClose();
      await user.click(getRequester());

      expect(packagesShownOpen(await screen.findByRole('dialog'))).toEqual(['Sphinx']);
    });

    it('opens with the next package up when no package is asked for', async () => {
      const user = userEvent.setup();

      render(tree({}, <Requester />));

      await user.click(getRequester());

      expect(packagesShownOpen(await screen.findByRole('dialog'))).toEqual(['Obelisk']);
      expect(trackEventMock).toHaveBeenCalledWith('Package', 'panel_open_metrics', 'oasis');
    });

    // The publisher's package is the panel's to know. A control that asks for a
    // package the publisher already has, or has passed, gets the panel as the
    // menu opens it.
    it.each([
      ['the publisher’s own package', ThothPackage.Sphinx, 'sphinx', ['Pyramid']],
      ['a package below the publisher’s own', ThothPackage.Sphinx, 'obelisk', ['Pyramid']],
      ['a package, of a publisher on the highest one', ThothPackage.Pyramid, 'sphinx', []],
    ] as const)('opens as it does from the menu when asked for %s', async (_case, code, asked, shownOpen) => {
      const user = userEvent.setup();

      configMock.mockReturnValue(loaded(code));

      render(tree({}, <Requester expandedPackage={asked} />));

      await user.click(getRequester());

      expect(packagesShownOpen(await screen.findByRole('dialog'))).toEqual(shownOpen);
    });

    it('is answered by the control of the collapsed menu too', async () => {
      const user = userEvent.setup();

      render(tree({ isCompact: true }, <Requester expandedPackage="sphinx" />));

      const control = getControl(OASIS_CONTROL);

      await user.click(getRequester());

      const dialog = await screen.findByRole('dialog', { name: 'Your package: Thoth Oasis' });

      expect(packagesShownOpen(dialog)).toEqual(['Sphinx']);
      expect(control).toHaveAttribute('aria-expanded', 'true');
      expect(trackEventMock).toHaveBeenCalledWith('Package', 'panel_open_metrics', 'oasis');
    });

    // No package control in the menu means there is no panel to ask for, and
    // the other control is told so.
    it.each([
      ['the read failed', { serviceConfiguration: undefined, isLoading: false, error: new Error('boom') }],
      [
        'the read failed after an earlier answer',
        {
          serviceConfiguration: { subscriptionPackage: ThothPackage.Oasis },
          isLoading: false,
          error: new Error('boom'),
        },
      ],
      ['the configuration has no package', loaded(null)],
      ['the package is one this build does not know', loaded('PLATINUM')],
      ['the configuration is still loading', { serviceConfiguration: undefined, isLoading: true, error: null }],
    ])('cannot be asked while %s', (_case, result) => {
      configMock.mockReturnValue(result);

      render(tree({}, <Requester expandedPackage="sphinx" />));

      expect(screen.getByText('No package control')).toBeInTheDocument();
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('cannot be asked without an active publisher', () => {
      activePublisherMock.mockReturnValue(null);
      configMock.mockReturnValue({ serviceConfiguration: undefined, isLoading: false, error: null });

      render(tree({}, <Requester expandedPackage="sphinx" />));

      expect(screen.getByText('No package control')).toBeInTheDocument();
    });

    // What a request opens is the menu control's own state, so it leaves the
    // menu with the control like an opening from the menu does.
    it('closes with the control, and opens nothing when the control comes back', async () => {
      const user = userEvent.setup();
      const elsewhere = <Requester expandedPackage="sphinx" />;
      const { rerender } = render(tree({}, elsewhere));

      await user.click(getRequester());
      await screen.findByRole('dialog');

      // A refetch in the background fails.
      configMock.mockReturnValue({
        serviceConfiguration: { subscriptionPackage: ThothPackage.Oasis },
        isLoading: false,
        error: new Error('boom'),
      });
      rerender(tree({}, elsewhere));

      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(screen.getByText('No package control')).toBeInTheDocument();
      expect(screen.queryByRole('button')).not.toBeInTheDocument();

      configMock.mockReturnValue(loaded(ThothPackage.Oasis));
      rerender(tree({}, elsewhere));

      expect(getControl(OASIS_CONTROL)).toHaveAttribute('aria-expanded', 'false');
      expect(getControl(OASIS_CONTROL)).toHaveAttribute('data-package-panel', 'closed');
      expect(getRequester()).toBeInTheDocument();
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      // The one request is all that was reported.
      expect(trackEventMock).toHaveBeenCalledTimes(1);
    });

    // Nothing is kept for later: a function that was given while the control
    // was in the menu does nothing once the control has left, then or when a
    // control is in the menu again.
    it('ignores a request made with a function from before the control left', () => {
      const { result } = renderHook(() => useOpenPackagePanel());
      const { rerender } = renderPackage();

      const openGivenEarlier = result.current;

      expect(openGivenEarlier).not.toBeNull();

      configMock.mockReturnValue(loaded('PLATINUM'));
      rerender(tree());

      expect(result.current).toBeNull();

      act(() => openGivenEarlier?.({ source: 'metrics', expandedPackage: 'sphinx' }));

      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(trackEventMock).not.toHaveBeenCalled();

      configMock.mockReturnValue(loaded(ThothPackage.Oasis));
      rerender(tree());

      expect(getControl(OASIS_CONTROL)).toHaveAttribute('aria-expanded', 'false');
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(result.current).not.toBeNull();
      expect(result.current).not.toBe(openGivenEarlier);
      expect(trackEventMock).not.toHaveBeenCalled();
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
